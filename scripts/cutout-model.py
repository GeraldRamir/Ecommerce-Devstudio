"""Flood-fill the studio backdrop so the model composites over the hero wall."""

from collections import deque
from pathlib import Path

from PIL import Image

SRC = Path(__file__).resolve().parents[1] / "public" / "images" / "hero-model-raw.png"
OUT = Path(__file__).resolve().parents[1] / "public" / "images" / "hero-model.png"
THRESHOLD = 48


def color_dist(a: tuple[int, int, int, int], b: tuple[int, int, int]) -> int:
    return abs(a[0] - b[0]) + abs(a[1] - b[1]) + abs(a[2] - b[2])


def main() -> None:
    img = Image.open(SRC).convert("RGBA")
    width, height = img.size
    pixels = img.load()
    samples = [
        pixels[4, 4],
        pixels[width - 5, 4],
        pixels[4, height - 5],
        pixels[width - 5, height - 5],
        pixels[width // 2, 6],
    ]
    bg = tuple(sum(c[i] for c in samples) // len(samples) for i in range(3))

    visited = bytearray(width * height)
    queue: deque[tuple[int, int]] = deque()

    def enqueue(x: int, y: int) -> None:
        index = y * width + x
        if visited[index]:
            return
        if color_dist(pixels[x, y], bg) > THRESHOLD:
            return
        visited[index] = 1
        queue.append((x, y))

    for x in range(width):
        enqueue(x, 0)
        enqueue(x, height - 1)
    for y in range(height):
        enqueue(0, y)
        enqueue(width - 1, y)

    while queue:
        x, y = queue.popleft()
        pixels[x, y] = (pixels[x, y][0], pixels[x, y][1], pixels[x, y][2], 0)
        if x > 0:
            enqueue(x - 1, y)
        if x + 1 < width:
            enqueue(x + 1, y)
        if y > 0:
            enqueue(x, y - 1)
        if y + 1 < height:
            enqueue(x, y + 1)

    # Soften the remaining halo around the silhouette.
    rgba = img.copy()
    source = rgba.load()
    for y in range(1, height - 1):
        for x in range(1, width - 1):
            if source[x, y][3] == 0:
                continue
            neighbors = (
                source[x - 1, y][3],
                source[x + 1, y][3],
                source[x, y - 1][3],
                source[x, y + 1][3],
            )
            if min(neighbors) == 0 and color_dist(source[x, y], bg) < THRESHOLD + 18:
                r, g, b, _ = source[x, y]
                pixels[x, y] = (r, g, b, 70)

    img.save(OUT, "PNG")
    print(f"cutout saved {OUT} ({width}x{height})")


if __name__ == "__main__":
    main()
