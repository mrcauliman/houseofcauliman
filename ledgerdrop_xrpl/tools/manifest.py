#!/usr/bin/env python3
"""Build a PRIVATE offline drops manifest. Never writes inside the repository.

Usage (from ledgerdrop_xrpl/):
  python3 tools/manifest.py --out /path/outside/repo/drops_manifest.json [--assets DIR]
  LEDGERDROP_PRIVATE_MANIFEST=/path/outside/repo/drops_manifest.json python3 tools/manifest.py

--assets defaults to ./assets and is only read. The output path must be outside
the repository; writing ledgerdrop_xrpl/drops_manifest.json (the public tree) is refused.
"""
import argparse, json, hashlib, os, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent

def sha256(p):
  h=hashlib.sha256()
  with p.open("rb") as f:
    for b in iter(lambda:f.read(1024*1024),b""): h.update(b)
  return h.hexdigest()
def pad3(n): return f"{n:03d}"

def main():
  ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
  ap.add_argument("--out", default=os.environ.get("LEDGERDROP_PRIVATE_MANIFEST") or None,
                  help="private output path outside the repository (default: $LEDGERDROP_PRIVATE_MANIFEST)")
  ap.add_argument("--assets", default="assets", help="directory of drop_NNN_mobile/pc.png to read (default: assets)")
  a = ap.parse_args()
  if not a.out:
    raise SystemExit("refused: give --out or LEDGERDROP_PRIVATE_MANIFEST pointing outside the repository")
  out = Path(a.out).expanduser().resolve()
  try:
    out.relative_to(REPO)
    raise SystemExit(f"refused: {out} is inside the repository; the manifest must stay private and offline")
  except ValueError:
    pass
  assets=Path(a.assets)
  drops=[]
  for n in range(1,590):
    d=pad3(n)
    m=assets/f"drop_{d}_mobile.png"
    p=assets/f"drop_{d}_pc.png"
    row={"n":n,"mobile":{"path":str(m),"exists":m.exists()},"pc":{"path":str(p),"exists":p.exists()}}
    if m.exists(): row["mobile"]["sha256"]=sha256(m)
    if p.exists(): row["pc"]["sha256"]=sha256(p)
    drops.append(row)
  out.parent.mkdir(parents=True, exist_ok=True)
  out.write_text(json.dumps({"count":589,"drops":drops},indent=2),encoding="utf-8")
  print("wrote private manifest", out)

if __name__ == "__main__":
  main()
