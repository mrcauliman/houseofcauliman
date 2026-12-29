#!/usr/bin/env python3
"""Build Ledger Drop share routes without exposing original wallpaper assets.

Manifest source (private, offline, outside this repository):
  --manifest PATH            or   LEDGERDROP_PRIVATE_MANIFEST=PATH
  e.g. the PRIVATE-BACKUP copy of drops_manifest.json.
The manifest is validated (589 unique numbered drops) but the rendered pages do
not depend on it: drops 006-589 use the availability-neutral copy, drops 001-005
keep their existing copy, drop 001 keeps its small committed preview and every
other drop uses the wordmark. Without a manifest the same pages are produced
(neutral fallback), so output is identical in both modes.

Guards:
  * the manifest is only read, never written or copied;
  * a manifest inside this repository is refused;
  * output is written only to drop/NNN/index.html under the output directory;
  * --out inside the repository is refused (use it for offline checks);
  * nothing named drops_manifest.json and no drop_NNN_*.png is ever written.
"""
from html import escape
from pathlib import Path
import argparse
import json
import os
import sys

P = "/ledgerdrop_xrpl/"
HOST = "https://houseofcauliman.com"
LIVE = "https://api.houseofcauliman.com/ledgerdrop/"
NEUTRAL = "View this drop in the live Ledger Drop gallery."
# Drops 001-005 keep their existing copy, byte-identical to main, so their OG
# description is unchanged. It makes no availability, price or status claim
# about the individual drop and its button hands off to the live gallery.
LEGACY_AVAILABLE_COPY = "Free wallpapers. Sign in with Xaman to access the gallery."
LEGACY_COPY_DROPS = {1, 2, 3, 4, 5}
WORDMARK = P + "ledger-drop-wordmark.png"
DROP_001_PREVIEW = P + "entrance/drop-001-preview.webp"
REPO = Path(__file__).resolve().parent.parent.parent  # repository root
PUBLIC = Path(__file__).resolve().parent.parent       # ledgerdrop_xrpl/


def inside(path, parent):
    try:
        path.relative_to(parent)
        return True
    except ValueError:
        return False


def page(n):
    dd = f"{n:03d}"
    here = f"{HOST}{P}drop/{dd}/"
    # Drop 001 preview is the committed small preview entrance/drop-001-preview.webp
# (not a full-size asset). It is kept in both modes so preview metadata stays
# byte-identical; every other drop uses the wordmark.
    art = DROP_001_PREVIEW if n == 1 else WORDMARK
    desc = LEGACY_AVAILABLE_COPY if n in LEGACY_COPY_DROPS else NEUTRAL
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ledger Drop {dd}</title><link rel="canonical" href="{here}"><link rel="stylesheet" href="{P}entrance/entrance.css">
<meta property="og:type" content="website"><meta property="og:title" content="Ledger Drop {dd}">
<meta property="og:description" content="{escape(desc)}"><meta property="og:url" content="{here}"><meta property="og:image" content="{HOST}{art}">
<meta name="twitter:card" content="summary_large_image"></head>
<body><header class="topbar"><a class="home" href="{LIVE}">Ledger Drop</a><span class="kicker">Share / {dd}</span></header>
<main><section class="hero"><div class="intro"><p class="kicker">Wallpaper archive</p><h1>Drop {dd}</h1><p class="lede">{escape(desc)}</p></div>
<section class="gate"><a class="action" href="{LIVE}?drop={dd}">Open Ledger Drop <span aria-hidden="true">→</span></a><p class="security">No payment or ledger transaction.</p></section>
<figure class="art"><div class="art-frame"><img src="{art}" alt="Ledger Drop preview"></div><figcaption>Public preview</figcaption></figure></section></main>
<footer><a href="/">House of Cauliman</a></footer></body></html>
"""


def load_manifest(path):
    mp = Path(path).expanduser().resolve()
    if inside(mp, REPO):
        raise SystemExit(f"refused: manifest {mp} is inside the repository; use a private copy outside it")
    if not mp.is_file():
        raise SystemExit(f"manifest not found: {mp}")
    rows = json.loads(mp.read_text(encoding="utf-8-sig"))["drops"]
    ids = [x["n"] for x in rows]
    if len(ids) != 589 or any(type(n) is not int for n in ids) or sorted(ids) != list(range(1, 590)):
        raise ValueError("expected exactly 589 unique numbered drops")
    return {r["n"]: any(r[m].get("exists") is True for m in ("pc", "mobile")) for r in rows}


def render(manifest):
    out = {}
    for n in range(1, 590):
        out[f"drop/{n:03d}/index.html"] = page(n)
    return out


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--manifest", default=os.environ.get("LEDGERDROP_PRIVATE_MANIFEST") or None,
                    help="private manifest outside the repository (default: $LEDGERDROP_PRIVATE_MANIFEST)")
    ap.add_argument("--out", default=None,
                    help="write pages here instead of ledgerdrop_xrpl/ (must be outside the repository)")
    ap.add_argument("--check", action="store_true", help="compare generated pages with the files on disk; write nothing")
    a = ap.parse_args(argv)

    manifest = load_manifest(a.manifest) if a.manifest else None
    mode = "private manifest" if manifest is not None else "neutral fallback (no manifest)"

    if a.out:
        out_root = Path(a.out).expanduser().resolve()
        if inside(out_root, REPO):
            raise SystemExit(f"refused: --out {out_root} is inside the repository")
    else:
        out_root = PUBLIC

    pages = render(manifest)
    if a.check:
        base = out_root if a.out else PUBLIC
        diff = [n for n, c in pages.items() if not (base / n).is_file() or (base / n).read_text(encoding="utf-8") != c]
        print(f"check ({mode}): {len(pages) - len(diff)}/{len(pages)} identical, {len(diff)} different")
        for n in diff[:20]:
            print("DIFF", n)
        return 1 if diff else 0

    for name, content in pages.items():
        target = (out_root / name).resolve()
        if not (target.name == "index.html" and target.parent.parent.name == "drop"):
            raise SystemExit(f"refused: unexpected output path {target}")
        if target.name == "drops_manifest.json" or target.suffix.lower() == ".png":
            raise SystemExit(f"refused: will not write {target}")
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(content, encoding="utf-8")
    print(f"generated {len(pages)} share pages ({mode}) in {out_root}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
