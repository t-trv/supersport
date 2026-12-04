"""Seed dữ liệu mẫu (chạy lại an toàn): python seed.py
Ảnh ở seed_images/{products,posts}/<slug>.<jpg|png|webp|svg> được upload lên MinIO, DB lưu URL MinIO.
Ảnh SVG minh hoạ bài viết tạo bằng gen_placeholders.py; đặt ảnh thật cùng tên (jpg/png/webp) để thay thế.
"""
import mimetypes
import zlib
from datetime import datetime, timedelta, timezone
from pathlib import Path

from sqlalchemy import select

from app.db import SessionLocal
from app.models import Category, Post, Product, Promotion
from app.storage import ensure_bucket, upload_bytes
from catalog_data import CATEGORIES, DETAIL_GROUP, GROUP_OF, POSTS, PROMOS
from real_products import CATEGORIES_EXTRA, DETAIL_EXTRA, GROUP_OF_EXTRA, REAL

IMAGES = Path(__file__).parent / "seed_images"
EXTS = (".jpg", ".png", ".webp", ".svg")  # thứ tự ưu tiên: ảnh thật trước, SVG minh hoạ sau


def upload_seed_image(folder: str, slug: str) -> str:
    for ext in EXTS:
        f = IMAGES / folder / f"{slug}{ext}"
        if f.exists():
            return upload_bytes(f.read_bytes(), f"{folder}/{slug}{ext}", mimetypes.guess_type(f.name)[0])
    return ""


def build_details(p: dict) -> dict:
    group = GROUP_OF_EXTRA.get(p["category"]) or GROUP_OF[p["category"]]
    d = dict(DETAIL_EXTRA.get(group) or DETAIL_GROUP[group])
    d["story"] = f"{p['name']} dành cho cả thi đấu lẫn mặc hằng ngày. Thiết kế gọn, chất vải kỹ thuật nhẹ và nhanh khô giúp bạn thoải mái suốt trận đấu."
    d["material"] = p["material"]
    d["season"] = p["season"]
    d["origin"] = "Việt Nam"
    return d


def main():
    now = datetime.now(timezone.utc)
    with SessionLocal() as db:
        ensure_bucket()
        seed_real(db, now)
        if not db.scalar(select(Post.id).limit(1)):
            seed_posts(db, now)
        db.commit()
    print("Seed xong.")


def seed_real(db, now):
    """Danh mục, khuyến mãi và sản phẩm ảnh thật: thêm theo slug / tên (bỏ qua cái đã có)."""
    cats = {c.slug: c for c in db.scalars(select(Category))}
    for slug, name in {**CATEGORIES, **CATEGORIES_EXTRA}.items():
        if slug not in cats:
            cats[slug] = Category(name=name, slug=slug)
            db.add(cats[slug])
    promos = {p.name: p for p in db.scalars(select(Promotion))}
    for key, (name, pct) in PROMOS.items():
        if name not in promos:
            promos[name] = Promotion(name=name, discount_percent=pct, start_at=now - timedelta(days=1), end_at=now + timedelta(days=60))
            db.add(promos[name])
    db.flush()
    have = set(db.scalars(select(Product.slug)))
    added = 0
    for p in REAL:
        if p["slug"] in have:
            continue
        gallery = [u for n in range(2, p["n_extra"] + 2) if (u := upload_seed_image("products", f"{p['slug']}-{n}"))]
        db.add(Product(
            slug=p["slug"], name=p["name"], category_id=cats[p["category"]].id, brand=p["brand"], gender=p["gender"], color=p["color"],
            sport=p["sport"], team=p["team"], season=p["season"], material=p["material"], sizes=p["sizes"], price=p["price"],
            description=f"{p['name']} chính hãng {p['brand']}.",
            sold_count=20 + zlib.crc32(p["slug"].encode()) % 980,
            image_url=upload_seed_image("products", p["slug"]), images=gallery, details=build_details(p),
            promotion_id=promos[PROMOS[p["promo"]][0]].id if p["promo"] else None))
        added += 1
    print(f"Thêm {added} sản phẩm ảnh thật.")


def seed_posts(db, now):
    for i, (slug, title, summary, content) in enumerate(POSTS):  # bài đầu tiên là mới nhất
        db.add(Post(slug=slug, title=title, summary=summary, content=content,
                    image_url=upload_seed_image("posts", slug), created_at=now - timedelta(days=i * 3)))


if __name__ == "__main__":
    main()
