"""Crop banner margins, resize and rename assets into asset/img/."""
import sys
from pathlib import Path
from PIL import Image, ImageChops

root = Path(sys.argv[1])
src, out = root / "asset", root / "asset" / "img"
out.mkdir(exist_ok=True)

def tight(img):
    bg = Image.new("RGB", img.size, img.getpixel((2, 2)))
    diff = ImageChops.difference(img, bg).convert("L").point(lambda p: 255 if p > 22 else 0)
    return img.crop(diff.getbbox())

b = "banners/Gemini_Generated_Image_98f15feb36adb68d"
p = "products/Gemini_Generated_Image_5d86a9374ab4bc86"
q = "products/Gemini_Generated_Image_6c251039b89f5f5b"
jobs = {
    "hero.jpg": ("hero section image.jpeg", 1800, False),
    "banner-seasonal.jpg": (f"{b}.jpeg", 1300, True),
    "banner-fruits.jpg": (f"{b} (1).jpeg", 1300, True),
    "banner-vegetables.jpg": (f"{b} (2).jpeg", 1300, True),
    "banner-healthy.jpg": (f"{b} (3).jpeg", 1000, False),
    "milk.jpg": (f"{p}.jpeg", 500, False),
    "chicken.jpg": (f"{p} (1).jpeg", 500, False),
    "rice.jpg": (f"{p} (2).jpeg", 500, False),
    "apples.jpg": (f"{p} (3).jpeg", 500, False),
    "yogurt.jpg": (f"{p} (4).jpeg", 500, False),
    "bread.jpg": (f"{p} (5).jpeg", 500, False),
    "olive-oil.jpg": (f"{p} (6).jpeg", 500, False),
    "nuts.jpg": (f"{p} (7).jpeg", 500, False),
    "bananas.jpg": (f"{q} (1).jpeg", 500, False),
    "tomatoes.jpg": (f"{q} (2).jpeg", 500, False),
    "eggs.jpg": (f"{q} (3).jpeg", 500, False),
}
for name, (rel, width, crop) in jobs.items():
    img = Image.open(src / rel).convert("RGB")
    if crop:
        img = tight(img)
    if img.width > width:
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    img.save(out / name, quality=84, optimize=True, progressive=True)
    print(name, img.size)
