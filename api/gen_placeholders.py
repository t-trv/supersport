"""Vẽ ảnh SVG minh hoạ tạm cho bài viết -> seed_images/posts. Chạy: python gen_placeholders.py
Muốn dùng ảnh thật: đặt <slug>.jpg|png|webp vào cùng thư mục (seed ưu tiên ảnh thật), hoặc upload qua /admin.
"""
from pathlib import Path

from catalog_data import POSTS

OUT = Path(__file__).parent / "seed_images"

def post_svg(title):
    words, lines, cur = title.split(), [], ""
    for w in words:
        if len(cur) + len(w) > 22:
            lines.append(cur)
            cur = w
        else:
            cur = f"{cur} {w}".strip()
    lines.append(cur)
    text = "".join(f'<text x="60" y="{210 + i * 62}" font-family="Arial,sans-serif" font-weight="800" font-size="52" fill="#fff">{l}</text>' for i, l in enumerate(lines[:3]))
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">'
            '<stop offset="0" stop-color="#14275a"/><stop offset="1" stop-color="#2f7d32"/></linearGradient></defs>'
            '<rect width="960" height="540" fill="url(#g)"/><circle cx="800" cy="270" r="120" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="6"/>'
            '<path d="M800 150 V390" stroke="#fff" stroke-opacity=".25" stroke-width="6"/>' + text + "</svg>")


if __name__ == "__main__":
    (OUT / "posts").mkdir(parents=True, exist_ok=True)
    for slug, title, *_ in POSTS:
        (OUT / "posts" / f"{slug}.svg").write_text(post_svg(title), encoding="utf-8")
    print("OK", len(POSTS), "bài viết")
