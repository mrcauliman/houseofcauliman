#!/usr/bin/env python3
"""Build share routes without exposing original wallpaper assets."""
from html import escape
from pathlib import Path
import json

P = "/ledgerdrop_xrpl/"
HOST = "https://houseofcauliman.com"

def page(n, available):
    dd = f"{n:03d}"
    here = f"{HOST}{P}drop/{dd}/"
    art = P + ("entrance/drop-001-preview.webp" if n == 1 and available else "ledger-drop-wordmark.png")
    desc = "Free 4K wallpapers. Sign in with Xaman to access the gallery." if available else "This drop is not available. Visit the Ledger Drop entrance."
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Ledger Drop {dd}</title><link rel="canonical" href="{here}"><link rel="stylesheet" href="{P}entrance/entrance.css">
<meta property="og:type" content="website"><meta property="og:title" content="Ledger Drop {dd}">
<meta property="og:description" content="{escape(desc)}"><meta property="og:url" content="{here}"><meta property="og:image" content="{HOST}{art}">
<meta name="twitter:card" content="summary_large_image"></head>
<body><header class="topbar"><a class="home" href="{P}">Ledger Drop</a><span class="kicker">Share / {dd}</span></header>
<main><section class="hero"><div class="intro"><p class="kicker">4K wallpaper archive</p><h1>Drop {dd}</h1><p class="lede">{escape(desc)}</p></div>
<section class="gate"><a class="action" href="{P}?drop={dd}">Open Ledger Drop <span aria-hidden="true">→</span></a><p class="security">No payment or ledger transaction.</p></section>
<figure class="art"><div class="art-frame"><img src="{art}" alt="Ledger Drop preview"></div><figcaption>Public preview</figcaption></figure></section></main>
<footer><a href="/">House of Cauliman</a></footer></body></html>
"""

def render(root):
    rows = json.loads((root/"drops_manifest.json").read_text(encoding="utf-8-sig"))["drops"]
    ids = [x["n"] for x in rows]
    if len(ids) != 589 or any(type(n) is not int for n in ids) or sorted(ids) != list(range(1,590)):
        raise ValueError("expected exactly 589 unique numbered drops")
    return {f"drop/{r['n']:03d}/index.html": page(r["n"],any(r[mode].get("exists") is True for mode in ("pc","mobile"))) for r in rows}

if __name__=="__main__":
    for name, content in render(Path.cwd()).items():
        target=Path(name)
        target.parent.mkdir(parents=True,exist_ok=True)
        target.write_text(content,encoding="utf-8")
    print("generated 589 share pages")
