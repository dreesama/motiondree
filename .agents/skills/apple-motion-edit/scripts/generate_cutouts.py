"""Generate transparent PNG subject cutouts for the iOS 18 Lock Screen Depth Effect.

Usage:
    python generate_cutouts.py path/to/portrait1.jpg path/to/portrait2.jpg
"""
import os
import sys
from PIL import Image
from rembg import new_session, remove


def main():
    if len(sys.argv) < 2:
        print("Usage: python generate_cutouts.py <image1> [image2 ...]")
        sys.exit(1)

    session = new_session("u2netp")
    for inp in sys.argv[1:]:
        base, _ = os.path.splitext(inp)
        out = f"{base}_cutout.png"
        im = Image.open(inp)
        res = remove(im, session=session)
        res.save(out)
        print(f"Saved cutout: {out} ({res.size[0]}x{res.size[1]})")


if __name__ == "__main__":
    main()
