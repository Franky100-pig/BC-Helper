"""Generate BC Helper PWA icons from a five-petal polar rose curve.

Run: python3 tools/gen_icon.py
Output: web/icons/*.png          (deep-blue palette)
        web/icons/pink/*.png    (pink palette, for comparison)

The icon is a rose curve r = cos(5θ) — a standard polar-graph exercise —
drawn over a gradient so it stays readable at favicon sizes.
"""
import pathlib

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "web" / "icons"

BLUE = {
    "top": np.array([26, 58, 104], dtype=float),      # #1a3a68
    "bottom": np.array([9, 18, 34], dtype=float),     # #091222
    "glow": np.array([12, 34, 62], dtype=float),
    "petal": (122, 190, 255),                         # soft blue
    "petal_bright": (235, 246, 255),
    "accent": (255, 180, 84),                         # warm gold
}
PINK = {
    "top": np.array([255, 158, 196], dtype=float),    # #ff9ec4
    "bottom": np.array([109, 27, 78], dtype=float),   # #6d1b4e
    "glow": np.array([150, 40, 100], dtype=float),
    "petal": (255, 205, 230),                         # soft pink
    "petal_bright": (255, 248, 252),
    "accent": (255, 214, 110),                        # warm cream gold
}


def background(size, palette, radius_ratio=0.22):
    """Rounded-square diagonal gradient with a soft glow behind the flower."""
    yy, xx = np.mgrid[0:size, 0:size]
    t = (xx + yy) / (2 * (size - 1))
    top, bottom = palette["top"], palette["bottom"]
    rgb = top[None, None, :] * (1 - t[..., None]) + bottom[None, None, :] * t[..., None]
    # Radial glow centred on the rose.
    r = np.sqrt((xx - size / 2) ** 2 + (yy - size / 2) ** 2) / (size / 2)
    glow = np.clip(1 - r, 0, 1) ** 2
    rgb += glow[..., None] * palette["glow"]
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


def draw_rose(img, palette, scale, stroke=0.0075):
    size = img.width
    pts = rose_points(size, scale)
    petal, bright = palette["petal"], palette["petal_bright"]
    # Outer glow: a few thick translucent strokes under the crisp line.
    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    g = ImageDraw.Draw(glow)
    for width, alpha in ((0.040, 26), (0.024, 40), (0.014, 55)):
        g.line([tuple(p) for p in pts], fill=petal + (alpha,),
               width=max(2, int(size * width)), joint="curve")
    glow = glow.filter(ImageFilter.GaussianBlur(max(1, size * 0.006)))
    img = Image.alpha_composite(img, glow)
    d = ImageDraw.Draw(img)
    d.line([tuple(p) for p in pts], fill=petal + (230,),
           width=max(2, int(size * stroke)), joint="curve")
    # Thin bright core makes the petals pop on small favicons.
    d.line([tuple(p) for p in pts], fill=bright + (245,),
           width=max(1, int(size * stroke * 0.38)), joint="curve")
    c = size * 0.012
    d.ellipse([size / 2 - c, size / 2 - c, size / 2 + c, size / 2 + c],
              fill=palette["accent"] + (255,))
    return img


def make(size, name, palette, outdir, scale=0.36, rounded=True, stroke=0.0075):
    outdir.mkdir(parents=True, exist_ok=True)
    img = background(size, palette, 0.22 if rounded else 0.0)
    if not rounded:
        # Maskable icons must be full-bleed; keep the rose inside the safe zone.
        alpha = Image.new("L", (size, size), 0)
        pad = int(size * 0.015)
        ImageDraw.Draw(alpha).rounded_rectangle(
            [pad, pad, size - 1 - pad, size - 1 - pad], radius=int(size * 0.02), fill=255
        )
        flat = Image.new("RGBA", (size, size), tuple(int(v) for v in palette["top"]) + (255,))
        img = Image.composite(img, flat, alpha)
    img = draw_rose(img, palette, scale, stroke)
    img.save(outdir / name, optimize=True)
    print(outdir.relative_to(OUT), name, img.size)


def generate(palette, outdir):
    make(1024, "icon-512.png", palette, outdir, scale=0.36)
    make(384, "icon-192.png", palette, outdir, scale=0.36)
    make(360, "apple-touch-icon.png", palette, outdir, scale=0.34, rounded=False)
    make(128, "favicon-32.png", palette, outdir, scale=0.36, stroke=0.035)
    make(1024, "icon-maskable-512.png", palette, outdir, scale=0.29, rounded=False)

    # Downsample the large canvas to the declared sizes for crisp anti-aliased icons.
    for size, name in ((512, "icon-512.png"), (192, "icon-192.png"),
                       (180, "apple-touch-icon.png"), (32, "favicon-32.png"),
                       (512, "icon-maskable-512.png")):
        path = outdir / name
        with Image.open(path) as im:
            im.resize((size, size), Image.LANCZOS).save(path, optimize=True)


if __name__ == "__main__":
    generate(BLUE, OUT)
    generate(PINK, OUT / "pink")
