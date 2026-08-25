"""Chroma-key the green-screen hero model."""

from pathlib import Path

from PIL import Image

SRC = Path(r"C:\Users\Gerald Luciano\.cursor\projects\c-Users-Gerald-Luciano-DevStudio\assets\hero-model-green.png")
OUT = Path(__file__).resolve().parents[1] / "public" / "images" / "hero-model.png"


def main() -> None:
    img = Image.open(SRC).convert("RGBA")
    width, height = img.size
    pixels = img.load()
    samples = [
        pixels[8, 8],
        pixels[width - 9, 8],
        pixels[8, height - 9],
        pixels[width - 9, height - 9],
        pixels[width // 2, 8],
    ]
    bg = tuple(sum(c[i] for c in samples) // len(samples) for i in range(3))
    print("sampled bg", bg)

    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            dist = abs(r - bg[0]) + abs(g - bg[1]) + abs(b - bg[2])
            green_dominant = g > r + 25 and g > b + 15
            if dist < 70 or (green_dominant and g > 90):
                pixels[x, y] = (r, g, b, 0)
            elif dist < 110 or (green_dominant and g > 70):
                pixels[x, y] = (r, g, b, 40)

    img.save(OUT, "PNG")
    debug = Image.new("RGBA", img.size, (255, 0, 0, 255))
    Image.alpha_composite(debug, img).resize((512, 768)).save(
        Path(__file__).resolve().parents[1] / "public" / "images" / "hero-model-debug.png"
    )
    print(f"chroma saved {OUT} {width}x{height}")


if __name__ == "__main__":
    main()
