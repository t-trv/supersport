"""Chép ảnh thật từ thư mục .assets (ảnh theo SKU, nhiều kích thước) vào seed_images/products.
Chạy một lần khi có ảnh mới: python import_real_images.py  (cần Pillow)"""
import re
from pathlib import Path

from PIL import Image

from real_products import REAL

ASSETS = Path(__file__).parent.parent / ".assets"
OUT = Path(__file__).parent / "seed_images" / "products"


def best(sku: str, n: int):
    files = [f for f in ASSETS.glob(f"{sku}-{n}[._]*") if f.suffix == ".jpg"]
    width = lambda f: int(m.group(1)) if (m := re.search(r"_(\d+)x\.", f.name)) else 1000
    return max(files, key=width) if files else None


for p in REAL:
    picks = [best(p["sku"], n) for n in range(1, p["n_extra"] + 2)]
    for i, src in enumerate([s for s in picks if s]):
        img = Image.open(src).convert("RGB")
        img.thumbnail((1000, 1000))
        img.save(OUT / f"{p['slug']}{'' if i == 0 else f'-{i + 1}'}.jpg", quality=85, optimize=True)
    print(p["slug"], sum(1 for s in picks if s), "ảnh")
