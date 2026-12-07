"""Create optimized hero portrait + OG image from public/images/gabi.png.

Run: python tools/make_images.py   (requires Pillow)
Outputs:
  public/images/hero-gabriel.jpg  (~800px wide, cropped portrait)
  public/images/og.png            (1200x630 social share image)
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "images" / "gabi.png"
HERO_OUT = ROOT / "public" / "images" / "hero-gabriel.jpg"
OG_OUT = ROOT / "public" / "images" / "og.png"

img = Image.open(SRC).convert("RGB")  # 896x1195
w, h = img.size

# --- Hero crop: focus face + blazer (upper-center portrait) ---
# Crop a 3:4-ish rectangle around the subject, biased to the top.
crop_w = int(w * 0.82)
crop_h = int(crop_w * 1.33)
x0 = (w - crop_w) // 2
y0 = max(0, int(h * 0.02))
hero = img.crop((x0, y0, x0 + crop_w, y0 + crop_h))
hero = hero.resize((800, int(800 * hero.height / hero.width)), Image.LANCZOS)
hero.save(HERO_OUT, quality=84, optimize=True)
print(f"hero: {HERO_OUT} {hero.size} {HERO_OUT.stat().st_size} bytes")

# --- OG image 1200x630 ---
og = Image.new("RGB", (1200, 630), (11, 17, 32))
draw = ImageDraw.Draw(og, "RGBA")
# subtle vertical gradient bands
for yy in range(630):
    t = yy / 630
    r = int(11 + 10 * t)
    g = int(17 + 18 * t)
    b = int(32 + 38 * t)
    draw.line([(0, yy), (1200, yy)], fill=(r, g, b))
# portrait on the right with soft left fade
side = img.crop((int(w * 0.18), 0, w, int(h * 0.88)))
side = side.resize((470, 630), Image.LANCZOS)
# horizontal alpha fade on the left edge of the portrait
alpha = Image.new("L", side.size, 255)
ad = ImageDraw.Draw(alpha)
for xx in range(170):
    a = int(255 * (xx / 170))
    ad.line([(xx, 0), (xx, 630)], fill=a)
side_rgba = side.convert("RGBA")
side_rgba.putalpha(alpha)
og.paste(side_rgba, (1200 - 470, 0), side_rgba)
# accent bar
draw.rectangle([90, 116, 210, 124], fill=(59, 130, 246))

def font(size, bold=True):
    paths = [
        r"C:\Windows\Fonts\arialbd.ttf" if bold else r"C:\Windows\Fonts\arial.ttf",
        r"C:\Windows\Fonts\segoeuib.ttf" if bold else r"C:\Windows\Fonts\segoeui.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for p in paths:
        try:
            return ImageFont.truetype(p, size)
        except Exception:
            continue
    return ImageFont.load_default()

draw.text((90, 150), "NCHUNG GABRIEL", font=font(64), fill=(255, 255, 255))
draw.text((90, 230), "Full Stack Software Engineer", font=font(34, bold=False), fill=(147, 197, 253))
draw.text((90, 275), "Automation Engineer  ·  Business Strategist", font=font(34, bold=False), fill=(203, 213, 225))
draw.text((90, 330), "Enow Obi Nchung Egbe Gabriel", font=font(24, bold=False), fill=(148, 163, 184))
draw.text((90, 364), "Yaounde, Cameroon  ·  Remote-first, worldwide", font=font(20, bold=False), fill=(100, 116, 139))
draw.text((90, 540), "SignedChange  ·  North Loop Coffee  ·  Bayangi AI", font=font(22, bold=False), fill=(100, 116, 139))

og.save(OG_OUT, optimize=True)
print(f"og: {OG_OUT} {og.size} {OG_OUT.stat().st_size} bytes")
