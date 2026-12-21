"""Turn a lit greyscale object on black into the club's dot illustration.

    python dots.py input.png output.webp [--grid 150] [--size 1200] [--gain 1.0]

Needs numpy and Pillow. Brighter areas get more dots. Every dot has the same
size and sits on the same grid, so all illustrations match each other.
Use it on objects and drawings, never on photos of people.
"""
import argparse
import numpy as np
from PIL import Image, ImageDraw

CANVAS, INK = (3, 0, 11), (255, 255, 255)  # --tbc-canvas, --tbc-ink


def diffuse(light):
    """Floyd-Steinberg error diffusion, alternating direction per row."""
    a = light.copy()
    h, w = a.shape
    on = np.zeros_like(a, dtype=bool)
    for y in range(h):
        d = 1 if y % 2 == 0 else -1
        for x in range(w)[::d]:
            on[y, x] = a[y, x] > 0.5
            err = a[y, x] - on[y, x]
            for dx, dy, k in ((d, 0, 7), (-d, 1, 3), (0, 1, 5), (d, 1, 1)):
                if 0 <= x + dx < w and y + dy < h:
                    a[y + dy, x + dx] += err * k / 16
    return on


def main():
    p = argparse.ArgumentParser()
    p.add_argument("source")
    p.add_argument("target")
    p.add_argument("--grid", type=int, default=150, help="dots across the width")
    p.add_argument("--size", type=int, default=1200, help="output width in px")
    p.add_argument("--gain", type=float, default=1.0, help="more or fewer dots")
    o = p.parse_args()

    img = Image.open(o.source).convert("L")
    rows = round(o.grid * img.height / img.width)
    light = np.asarray(img.resize((o.grid, rows), Image.LANCZOS), float) / 255
    # Drop near-black noise and cap the brightest areas so dots never merge.
    light = np.clip((light - 0.04) * o.gain, 0, 0.85)

    s = 8
    out = Image.new("RGB", (o.grid * s, rows * s), CANVAS)
    g = ImageDraw.Draw(out)
    for y, x in zip(*np.nonzero(diffuse(light))):
        g.ellipse([x * s + 1.3, y * s + 1.3, (x + 1) * s - 1.3, (y + 1) * s - 1.3], fill=INK)
    out.resize((o.size, round(o.size * rows / o.grid)), Image.LANCZOS).save(o.target, quality=90)


if __name__ == "__main__":
    main()
