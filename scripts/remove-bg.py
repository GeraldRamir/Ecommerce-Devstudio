"""Remove light studio background from promo model image."""
from __future__ import annotations

from pathlib import Path

from PIL import Image


def remove_light_background(
    src: Path,
    dest: Path,
    *,
    threshold: int = 28,
    soften: int = 12,
) -> None:
    img = Image.open(src).convert("RGBA")
    px = img.load()
    w, h = img.size

    # Sample background from corners
    samples = [
        px[0, 0][:3],
        px[w - 1, 0][:3],
        px[0, h - 1][:3],
        px[w - 1, h - 1][:3],
    ]
    bg = tuple(sum(c[i] for c in samples) // len(samples) for i in range(3))

    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            dist = abs(r - bg[0]) + abs(g - bg[1]) + abs(b - bg[2])
            if dist <= threshold:
                px[x, y] = (r, g, b, 0)
            elif dist <= threshold + soften:
                fade = int(255 * (dist - threshold) / soften)
                px[x, y] = (r, g, b, fade)

    dest.parent.mkdir(parents=True, exist_ok=True)
    img.save(dest, "PNG")


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[1]
    remove_light_background(
        root / "public/images/promo-model-source.png",
        root / "public/images/promo-model-cutout.png",
    )
    print("Saved promo-model-cutout.png")
