"""Generate BC Helper PWA icons from a five-petal polar rose curve.

Run: python3 tools/gen_icon.py
Output: web/icons/*.png  (192 / 512 / apple-touch 180 / favicon 32 / maskable 512)

The icon is a rose curve r = cos(5θ) — a standard polar-graph exercise —
drawn over a deep-blue gradient so it stays readable at favicon sizes.
"""
import pathlib

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "web" / "icons"
OUT.mkdir(parents=True, exist_ok=True)

TOP = np.array([26, 58, 104], dtype=float)     # #1a3a68
BOTTOM = np.array([9, 18, 34], dtype=float)    # #091222
PETAL = (122, 190, 255)                        # soft blue
PETAL_BRIGHT = (235, 246, 255)                 # near-white
ACCENT = (255, 180, 84)                        # warm gold


def background(size, radius_ratio=0.22):
    """Rounded-square diagonal gradient with a soft glow behind the flower."""
    yy, xx = np.mgrid[0:size, 0:size]
    t = (xx + yy) / (2 * (size - 1))
    rgb = TOP[None, None, :] * (1 - t[..., None]) + BOTTOM[None, None, :] * t[..., None]
    # Radial glow centred on the rose.
    r = np.sqrt((xx - size / 2) ** 2 + (yy - size / 2) ** 2) / (size / 2)
    glow = np.clip(1 - r, 0, 1) ** 2
    rgb += glow[..., None] * np.array([12, 34, 62], dtype=float)
    base = Image.fromarray(np.clip(rgb, 0, 255).astype("uint8"), "RGB").convert("RGBA")
    mask = Image.new("L", (size, size), 0)
    pad = int(size * 0.012)
    radius = int(size * radius_ratio)
    ImageDraw.Draw(mask).rounded_rectangle(
        [pad, pad, size - 1 - pad, size - 1 - pad], radius=radius, fill=255
    )
    base.putalpha(mask)
    return base


def rose_points(size, scale, samples=6000):
    theta = np.linspace(0, np.pi, samples)
    radius = np.cos(5 * theta)
    x = size / 2 + radius * np.cos(theta) * size * scale
    y = size / 2 - radius * np.sin(theta) * size * scale
    return np.stack([x, y], axis=-1)


def draw_rose(img, scale, stroke=0.0075):
    size = img.width
    pts = rose_points(size, scale)
    # Outer glow: a few thick translucent strokes under the crisp line.
    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    g = ImageDraw.Draw(glow)
    for width, alpha in ((0.040, 26), (0.024, 40), (0.014, 55)):
        g.line([tuple(p) for p in pts], fill=PETAL + (alpha,),
               width=max(2, int(size * width)), joint="curve")
    glow = glow.filter(ImageFilter.GaussianBlur(max(1, size * 0.006)))
    img = Image.alpha_composite(img, glow)
    d = ImageDraw.Draw(img)
    d.line([tuple(p) for p in pts], fill=PETAL + (230,),
           width=max(2, int(size * stroke)), joint="curve")
    # Thin bright core makes the petals pop on small favicons.
    d.line([tuple(p) for p in pts], fill=PETAL_BRIGHT + (245,),
           width=max(1, int(size * stroke * 0.38)), joint="curve")
    c = size * 0.012
    d.ellipse([size / 2 - c, size / 2 - c, size / 2 + c, size / 2 + c],
              fill=ACCENT + (255,))
    return img


def make(size, name, scale=0.36, rounded=True, stroke=0.0075):
    img = background(size, 0.22 if rounded else 0.0)
    if not rounded:
        # Maskable icons must be full-bleed; keep the rose inside the safe zone.
        alpha = Image.new("L", (size, size), 0)
        pad = int(size * 0.015)
        ImageDraw.Draw(alpha).rounded_rectangle(
            [pad, pad, size - 1 - pad, size - 1 - pad], radius=int(size * 0.02), fill=255
        )
        flat = Image.new("RGBA", (size, size), tuple(int(v) for v in TOP) + (255,))
        img = Image.composite(img, flat, alpha)
    img = draw_rose(img, scale, stroke)
    img.save(OUT / name, optimize=True)
    print(name, img.size)


make(1024, "icon-512.png", scale=0.36)
make(384, "icon-192.png", scale=0.36)
make(360, "apple-touch-icon.png", scale=0.34, rounded=False)
make(128, "favicon-32.png", scale=0.36, stroke=0.035)
make(1024, "icon-maskable-512.png", scale=0.29, rounded=False)

# Downsample the large canvas to the declared sizes for crisp anti-aliased icons.
for size, name in ((512, "icon-512.png"), (192, "icon-192.png"),
                   (180, "apple-touch-icon.png"), (32, "favicon-32.png"),
                   (512, "icon-maskable-512.png")):
    path = OUT / name
    with Image.open(path) as im:
        im.resize((size, size), Image.LANCZOS).save(path, optimize=True)
