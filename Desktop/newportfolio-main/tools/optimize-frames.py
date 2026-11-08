"""Builds web-optimised WebP derivatives of frames/ into public/sequence/.
Originals in frames/ are never modified. Usage: python tools/optimize-frames.py"""
import re, sys
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
src, dst = root / "frames", root / "public" / "sequence"
dst.mkdir(parents=True, exist_ok=True)
pat = re.compile(r"ezgif-frame-(\d+)\.(png|jpe?g|webp)$", re.I)
files = sorted((int(m.group(1)), p) for p in src.iterdir() if (m := pat.match(p.name)))
for n, p in files:
    Image.open(p).convert("RGB").save(dst / f"frame-{n:03d}.webp", "WEBP", quality=80, method=6)
print(f"{len(files)} frames -> {dst}")
