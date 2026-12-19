#!/usr/bin/env python3
"""Generate Pathlight brand exports from the local ComfyUI source artwork.

Run from anywhere:
    python3 scripts/generate-brand-assets.py

Inputs:
    assets/brand/generated/hero-landscape-source.png
    assets/brand/generated/hero-square-source.png
    assets/brand/generated/hero-portrait-source.png

Outputs:
    assets/brand/exports/*.png

The source artwork is abstract, text-free AI output from the installed local
FLUX.2 Klein 4B / ComfyUI stack. All lettering is rendered with Pillow and Lato
so the final assets have crisp, reviewable copy.
"""

from __future__ import annotations

from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
GEN = ROOT / "assets" / "brand" / "generated"
EXP = ROOT / "assets" / "brand" / "exports"

NAVY = (11, 27, 42, 255)
NAVY_2 = (18, 40, 61, 255)
TEAL = (45, 212, 191, 255)
BLUE = (59, 130, 246, 255)
AMBER = (245, 180, 91, 255)
WHITE = (248, 250, 252, 255)
MUTED = (148, 163, 184, 255)
SOFT = (203, 213, 225, 255)

FONT_BLACK = "/usr/share/fonts/truetype/lato/Lato-Black.ttf"
FONT_BOLD = "/usr/share/fonts/truetype/lato/Lato-Bold.ttf"
FONT_SEMIBOLD = "/usr/share/fonts/truetype/lato/Lato-Semibold.ttf"
FONT_MEDIUM = "/usr/share/fonts/truetype/lato/Lato-Medium.ttf"
FONT_REGULAR = "/usr/share/fonts/truetype/lato/Lato-Regular.ttf"


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(path, size)


def background(size: tuple[int, int]) -> Image.Image:
    w, h = size
    base = Image.new("RGBA", (w, h), NAVY)
    glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(glow)
    d.ellipse((int(w * 0.18), int(h * 0.04), int(w * 0.98), int(h * 0.96)), fill=(30, 64, 99, 85))
    base = Image.alpha_composite(base, glow)
    glow2 = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d2 = ImageDraw.Draw(glow2)
    d2.ellipse((int(w * 0.42), int(h * 0.28), int(w * 0.86), int(h * 0.88)), fill=(45, 212, 191, 34))
    base = Image.alpha_composite(base, glow2)
    return base


def bezier(p0: tuple[float, float], p1: tuple[float, float], p2: tuple[float, float], p3: tuple[float, float], n: int = 72) -> list[tuple[float, float]]:
    points: list[tuple[float, float]] = []
    for i in range(n + 1):
        t = i / n
        mt = 1 - t
        x = mt**3 * p0[0] + 3 * mt**2 * t * p1[0] + 3 * mt * t**2 * p2[0] + t**3 * p3[0]
        y = mt**3 * p0[1] + 3 * mt**2 * t * p1[1] + 3 * mt * t**2 * p2[1] + t**3 * p3[1]
        points.append((x, y))
    return points


def mark_layer(size: int, simple: bool = False, scale: float = 1.0) -> Image.Image:
    layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    w = h = size

    if simple:
        pts = [
            (w * 0.24, h * 0.74),
            (w * 0.42, h * 0.56),
            (w * 0.62, h * 0.38),
            (w * 0.76, h * 0.26),
        ]
        pts = [((w / 2) + (x - w / 2) * scale, (h / 2) + (y - h / 2) * scale) for x, y in pts]
        d.line(pts, fill=TEAL, width=max(2, int(w * 0.075)), joint="curve")
        for p in (pts[1], pts[2]):
            r = max(3, int(w * 0.055))
            d.ellipse((p[0] - r, p[1] - r, p[0] + r, p[1] + r), fill=WHITE)
        final_r = max(5, int(w * 0.085))
        d.ellipse(
            (pts[-1][0] - final_r, pts[-1][1] - final_r, pts[-1][0] + final_r, pts[-1][1] + final_r),
            fill=AMBER,
        )
        return layer

    pts = [
        (w * 0.24, h * 0.78),
        (w * 0.36, h * 0.64),
        (w * 0.48, h * 0.52),
        (w * 0.64, h * 0.36),
        (w * 0.76, h * 0.26),
    ]
    pts = [((w / 2) + (x - w / 2) * scale, (h / 2) + (y - h / 2) * scale) for x, y in pts]
    # The points above are already a readable multi-segment path; keep them inside
    # the central 80% safe zone for maskable icons.
    width = max(8, int(w * 0.024))
    d.line(pts, fill=TEAL, width=width, joint="curve")

    radii = [int(w * 0.022), int(w * 0.030), int(w * 0.038), int(w * 0.048), int(w * 0.070)]
    fills = [WHITE, TEAL, WHITE, TEAL, AMBER]
    for p, r, fill in zip(pts, radii, fills):
        d.ellipse((p[0] - r, p[1] - r, p[0] + r, p[1] + r), fill=fill)

    # Soft glow behind the final node.
    glow = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    r = int(w * 0.14)
    p = pts[-1]
    for offset, alpha in ((r, 28), (r * 0.72, 44), (r * 0.45, 70)):
        gd.ellipse((p[0] - offset, p[1] - offset, p[0] + offset, p[1] + offset), fill=(245, 180, 91, alpha))
    return Image.alpha_composite(layer, glow)


def make_icon(size: int, path: Path, simple: bool = False, scale: float = 1.0) -> None:
    img = background((size, size))
    mark = mark_layer(size, simple=simple, scale=scale)
    img = Image.alpha_composite(img, mark)
    img.convert("RGB").save(path, optimize=True)


def make_logo_horizontal(path: Path) -> None:
    w, h = 1600, 400
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    mark = mark_layer(240, simple=False, scale=1.0)
    img.paste(mark, (80, 80), mark)
    d = ImageDraw.Draw(img)
    f = font(FONT_BLACK, 150)
    d.text((360, h / 2), "Pathlight", font=f, fill=WHITE, anchor="lm")
    d.rectangle((362, h / 2 + 92, 362 + 420, h / 2 + 98), fill=TEAL)
    img.save(path, optimize=True)


def make_logo_stacked(path: Path) -> None:
    w, h = 1000, 1000
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    mark = mark_layer(360, simple=False, scale=1.0)
    img.paste(mark, ((w - 360) // 2, 120), mark)
    d = ImageDraw.Draw(img)
    f = font(FONT_BLACK, 132)
    d.text((w / 2, 560), "Pathlight", font=f, fill=WHITE, anchor="mm")
    d.rectangle((w / 2 - 120, 650, w / 2 + 120, 658), fill=TEAL)
    sub = font(FONT_REGULAR, 34)
    d.text((w / 2, 760), "Support for the next few minutes", font=sub, fill=SOFT, anchor="mm")
    img.save(path, optimize=True)


def text_lines(
    draw: ImageDraw.ImageDraw,
    text: str,
    fnt: ImageFont.FreeTypeFont,
    max_width: int,
    fill: tuple[int, int, int, int],
    x: int,
    y: int,
    line_height: int,
) -> int:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        test = f"{current} {word}".strip()
        if draw.textlength(test, font=fnt) <= max_width:
            current = test
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    for i, line in enumerate(lines):
        draw.text((x, y + i * line_height), line, font=fnt, fill=fill, anchor="la")
    return len(lines) * line_height


def scrim(img: Image.Image, width: int, height: int) -> Image.Image:
    img = Image.alpha_composite(img, Image.new("RGBA", (width, height), (11, 27, 42, 145)))

    left = Image.new("L", (width, height), 0)
    ld = ImageDraw.Draw(left)
    for x in range(width):
        a = int(165 * (1 - x / width) ** 1.35)
        ld.line((x, 0, x, height), fill=a)
    left_layer = Image.new("RGBA", (width, height), (11, 27, 42, 0))
    left_layer.putalpha(left)
    img = Image.alpha_composite(img, left_layer)

    bottom = Image.new("L", (width, height), 0)
    bd = ImageDraw.Draw(bottom)
    for y in range(height):
        if y > height * 0.58:
            bd.line((0, y, width, y), fill=int(190 * (y - height * 0.58) / (height * 0.42)))
    bottom_layer = Image.new("RGBA", (width, height), (11, 27, 42, 0))
    bottom_layer.putalpha(bottom)
    img = Image.alpha_composite(img, bottom_layer)
    return img


def fit_source(source: Path, size: tuple[int, int]) -> Image.Image:
    img = Image.open(source).convert("RGBA")
    return ImageOps.fit(img, size, method=Image.Resampling.LANCZOS, centering=(0.5, 0.5))


def make_og(source: Path, out: Path, headline: str, subhead: str, footer: str) -> None:
    w, h = 1200, 630
    img = fit_source(source, (w, h))
    img = scrim(img, w, h)
    d = ImageDraw.Draw(img)

    label_font = font(FONT_SEMIBOLD, 24)
    label = "PATHlight"
    label_w = d.textlength(label, font=label_font)
    d.rounded_rectangle((80, 62, 80 + label_w + 42, 114), radius=26, fill=TEAL)
    d.text((100, 88), label, font=label_font, fill=NAVY, anchor="lm")

    head_font = font(FONT_BLACK, 72)
    text_lines(d, headline, head_font, 1040, WHITE, 80, 158, 82)

    d.rectangle((80, 390, 160, 398), fill=AMBER)

    sub_font = font(FONT_REGULAR, 32)
    text_lines(d, subhead, sub_font, 1000, SOFT, 80, 430, 42)

    foot_font = font(FONT_MEDIUM, 20)
    d.text((80, 578), footer, font=foot_font, fill=MUTED, anchor="la")
    d.text((1120, 578), "PCMedicalist", font=foot_font, fill=MUTED, anchor="ra")

    img.convert("RGB").save(out, optimize=True)


def make_social_square(source: Path, out: Path) -> None:
    w = h = 1200
    img = fit_source(source, (w, h))
    img = scrim(img, w, h)
    d = ImageDraw.Draw(img)

    label_font = font(FONT_SEMIBOLD, 26)
    label = "PATHlight"
    label_w = d.textlength(label, font=label_font)
    d.rounded_rectangle((80, 78, 80 + label_w + 44, 140), radius=31, fill=TEAL)
    d.text((102, 109), label, font=label_font, fill=NAVY, anchor="lm")

    head_font = font(FONT_BLACK, 84)
    text_lines(d, "Support for the next few minutes.", head_font, 1040, WHITE, 80, 330, 102)

    d.rectangle((80, 760, 180, 770), fill=AMBER)

    sub_font = font(FONT_REGULAR, 38)
    text_lines(d, "Coping. De-escalation. Local help.", sub_font, 1000, SOFT, 80, 820, 48)

    foot_font = font(FONT_MEDIUM, 24)
    d.text((80, 1100), "PCMedicalist", font=foot_font, fill=MUTED, anchor="la")
    d.text((1120, 1100), "Private support", font=foot_font, fill=MUTED, anchor="ra")

    img.convert("RGB").save(out, optimize=True)


def make_social_portrait(source: Path, out: Path) -> None:
    w, h = 1080, 1920
    img = fit_source(source, (w, h))
    img = scrim(img, w, h)
    d = ImageDraw.Draw(img)

    label_font = font(FONT_SEMIBOLD, 28)
    label = "PATHlight"
    label_w = d.textlength(label, font=label_font)
    d.rounded_rectangle((110, 300, 110 + label_w + 48, 378), radius=39, fill=TEAL)
    d.text((134, 339), label, font=label_font, fill=NAVY, anchor="lm")

    head_font = font(FONT_BLACK, 92)
    text_lines(d, "Support for the next few minutes.", head_font, 860, WHITE, 110, 760, 116)

    d.rectangle((110, 1160, 220, 1172), fill=AMBER)

    sub_font = font(FONT_REGULAR, 44)
    text_lines(d, "Coping. De-escalation. Local help.", sub_font, 840, SOFT, 110, 1240, 58)

    foot_font = font(FONT_MEDIUM, 26)
    d.text((110, 1740), "PCMedicalist", font=foot_font, fill=MUTED, anchor="la")
    d.text((970, 1740), "Not a substitute for professional care.", font=font(FONT_REGULAR, 22), fill=MUTED, anchor="ra")

    img.convert("RGB").save(out, optimize=True)


def main() -> None:
    EXP.mkdir(parents=True, exist_ok=True)

    # Icons: full-bleed marks, with a simplified version for tiny sizes.
    make_icon(512, EXP / "icon-512.png")
    make_icon(192, EXP / "icon-192.png")
    make_icon(180, EXP / "icon-180.png")
    make_icon(1024, EXP / "app-icon-1024.png")
    make_icon(512, EXP / "icon-maskable-512.png", scale=0.88)
    make_icon(48, EXP / "icon-48.png", simple=True)
    make_icon(32, EXP / "icon-32.png", simple=True)
    make_icon(16, EXP / "icon-16.png", simple=True)

    # Adaptive Android icons: foreground mark on transparency, solid background.
    fg = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    fg = Image.alpha_composite(fg, mark_layer(1024, simple=False, scale=0.82))
    fg.save(EXP / "adaptive-icon-foreground-1024.png", optimize=True)
    Image.new("RGBA", (1024, 1024), NAVY).save(EXP / "adaptive-icon-background-1024.png", optimize=True)

    # Multi-size favicon.
    fav = Image.open(EXP / "icon-48.png").convert("RGBA")
    fav.save(EXP / "favicon.ico", format="ICO", sizes=[(48, 48), (32, 32), (16, 16)])

    # Logo lockups.
    make_logo_horizontal(EXP / "logo-horizontal.png")
    make_logo_stacked(EXP / "logo-stacked.png")

    # Social/link previews.
    make_og(
        GEN / "hero-landscape-source.png",
        EXP / "og-default.png",
        "Support for the next few minutes.",
        "Private, local-first coping and de-escalation guidance.",
        "No accounts · No server-side chat storage · Local resources",
    )
    make_og(
        GEN / "hero-landscape-source.png",
        EXP / "og-coping.png",
        "Coping for the next few minutes.",
        "Grounding, breathing, urge surfing, and practical next steps.",
        "General coping skills · Not a substitute for care",
    )
    make_og(
        GEN / "hero-landscape-source.png",
        EXP / "og-resources.png",
        "Local support, close to home.",
        "Crisis lines, treatment, housing, and local help.",
        "Verify contact details before relying on them",
    )
    make_og(
        GEN / "hero-landscape-source.png",
        EXP / "og-safety-plan.png",
        "A plan for hard moments.",
        "Warning signs, coping steps, people, and emergency steps.",
        "Private, browser-encrypted safety plan",
    )
    make_social_square(GEN / "hero-square-source.png", EXP / "social-square-1200.png")
    make_social_portrait(GEN / "hero-portrait-source.png", EXP / "social-portrait-1080x1920.png")

    print(f"Wrote brand exports to {EXP}")


if __name__ == "__main__":
    main()