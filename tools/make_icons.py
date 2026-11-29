#!/usr/bin/env python3
"""별서리 앱 아이콘(PNG) 생성기.

    python3 tools/make_icons.py

128x128 좌표계로 그린 뒤 4배 슈퍼샘플링해서 줄입니다.
icons/icon.svg 와 같은 모양(파란 ㅂ 캐릭터)을 유지합니다.
"""
from PIL import Image, ImageDraw, ImageOps, ImageFilter

SS = 4                      # supersampling
BASE = 128.0                # design coordinate space
OUT = "icons"

LIGHT = (234, 243, 255)
MID = (201, 221, 255)
BODY_TOP = (140, 192, 255)
BODY_BOTTOM = (32, 89, 218)
EYE_WHITE = (247, 251, 255)
PUPIL = (17, 43, 96)
CHEEK = (253, 164, 175)
MOUTH = (247, 251, 255)
STAR = (251, 191, 36)


def vertical_gradient(size, top, bottom):
    grad = Image.linear_gradient("L").resize((size, size), Image.BICUBIC)
    return ImageOps.colorize(grad, black=top, white=bottom).convert("RGBA")


def rounded_mask(size, boxes, radius, scale):
    mask = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(mask)
    for box in boxes:
        d.rounded_rectangle([v * scale for v in box], radius=radius * scale, fill=255)
    return mask


def star(draw, cx, cy, r, scale, fill):
    pts = []
    import math
    for i in range(8):
        ang = math.pi / 4 * i - math.pi / 2
        rad = r if i % 2 == 0 else r * 0.34
        pts.append(((cx + math.cos(ang) * rad) * scale, (cy + math.sin(ang) * rad) * scale))
    draw.polygon(pts, fill=fill)


def bezier(p0, p1, p2, steps=40):
    out = []
    for i in range(steps + 1):
        t = i / steps
        x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0]
        y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1]
        out.append((x, y))
    return out


def build(size, maskable=False):
    S = size * SS
    scale = S / BASE
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))

    # 배경
    bg = vertical_gradient(S, LIGHT, MID)
    if maskable:
        img.paste(bg, (0, 0))
    else:
        shape = Image.new("L", (S, S), 0)
        ImageDraw.Draw(shape).rounded_rectangle(
            [0, 0, S - 1, S - 1], radius=30 * scale, fill=255
        )
        img.paste(bg, (0, 0), shape)

    # 마스커블은 안전 영역(가운데 80%) 안에 캐릭터를 줄여 넣음
    if maskable:
        shrink = 0.80
        off = (BASE * (1 - shrink) / 2) * scale

        def cx(v):
            return v * shrink * scale + off
    else:
        shrink = 1.0
        off = 0.0

        def cx(v):
            return v * scale

    body_boxes = [(26, 24, 56, 100), (72, 24, 102, 100), (26, 70, 102, 100)]
    mask = Image.new("L", (S, S), 0)
    d = ImageDraw.Draw(mask)
    for box in body_boxes:
        d.rounded_rectangle(
            [box[0] * shrink * scale + off, box[1] * shrink * scale + off,
             box[2] * shrink * scale + off, box[3] * shrink * scale + off],
            radius=15 * shrink * scale, fill=255,
        )

    body = vertical_gradient(S, BODY_TOP, BODY_BOTTOM)
    img.paste(body, (0, 0), mask)

    d = ImageDraw.Draw(img)

    # 눈
    for ex in (41, 87):
        d.ellipse([cx(ex - 7), cx(44), cx(ex + 7), cx(60)], fill=EYE_WHITE + (255,))
    for px, gx in ((42.4, 43.6), (85.6, 86.8)):
        d.ellipse([cx(px - 4), cx(49), cx(px + 4), cx(57)], fill=PUPIL + (255,))
        d.ellipse([cx(gx - 1.6), cx(48.4), cx(gx + 1.6), cx(51.6)], fill=(255, 255, 255, 235))

    # 볼
    for bx in (33, 95):
        d.ellipse([cx(bx - 5.4), cx(81.4), cx(bx + 5.4), cx(87.4)], fill=CHEEK + (150,))

    # 입 (둥근 선)
    pts = bezier((57, 82.6), (64, 89.2), (71, 82.6))
    r = 1.9
    for (x, y) in pts:
        d.ellipse([cx(x) - r * scale * shrink, cx(y) - r * scale * shrink,
                   cx(x) + r * scale * shrink, cx(y) + r * scale * shrink], fill=MOUTH + (255,))

    # 반짝 별
    star(d, 108, 20, 8.4, shrink * scale, STAR + (255,))

    if not maskable:
        pass

    img = img.resize((size, size), Image.LANCZOS)
    return img


def main():
    sizes = [(192, False, "icon-192.png"), (512, False, "icon-512.png"),
             (512, True, "icon-maskable-512.png"), (180, False, "apple-touch-180.png")]
    for size, maskable, name in sizes:
        im = build(size, maskable)
        im.save(f"{OUT}/{name}")
        print(f"{OUT}/{name}  {size}x{size}")


if __name__ == "__main__":
    main()
