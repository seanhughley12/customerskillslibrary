#!/usr/bin/env python3
"""Resize editorial images to responsive widths (webp + jpg fallback).

Usage: optimize-images.py <src.png> <dest_dir> <name>
Prints a JSON object describing the written variants. Requires Pillow.
"""
import json
import os
import sys

from PIL import Image

WIDTHS = [640, 1280, 1920]


def main() -> None:
    src, dest, name = sys.argv[1], sys.argv[2], sys.argv[3]
    os.makedirs(dest, exist_ok=True)
    im = Image.open(src).convert("RGB")
    w, h = im.size
    out = {"name": name, "width": w, "height": h, "variants": []}
    for target in WIDTHS:
        if target > w:
            continue
        size = (target, round(h * target / w))
        resized = im.resize(size, Image.LANCZOS)
        for fmt, ext, kwargs in (
            ("WEBP", "webp", {"quality": 78, "method": 6}),
            ("JPEG", "jpg", {"quality": 80, "optimize": True, "progressive": True}),
        ):
            fname = f"{name}-{target}.{ext}"
            resized.save(os.path.join(dest, fname), fmt, **kwargs)
            out["variants"].append(
                {"file": fname, "width": size[0], "height": size[1], "format": ext,
                 "bytes": os.path.getsize(os.path.join(dest, fname))}
            )
    # Tiny blurred placeholder, inlined as a data URI by the app while the image loads.
    tiny = im.resize((24, round(h * 24 / w)), Image.LANCZOS)
    tpath = os.path.join(dest, f"{name}-placeholder.jpg")
    tiny.save(tpath, "JPEG", quality=50)
    out["placeholder"] = f"{name}-placeholder.jpg"
    print(json.dumps(out))


if __name__ == "__main__":
    main()
