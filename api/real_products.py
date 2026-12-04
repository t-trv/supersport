"""Sản phẩm thật (ảnh thật từ thư mục .assets của chủ shop). Thêm vào DB theo slug, chạy lại không tạo trùng.
Ảnh nguồn: SKU -> api/seed_images/products/<slug>.jpg (+ <slug>-2.jpg ... ảnh phụ), tạo bởi import_real_images.py.
Giá, tên mẫu và thông số là dữ liệu tạm: sửa trong /admin hoặc ở đây rồi seed lại trên DB trống."""
from catalog_data import ADULT, KID, SOCK

CATEGORIES_EXTRA = {
    "giay-san-co-nhan-tao": "Giày sân cỏ nhân tạo (TF)",
    "giay-san-co-tu-nhien": "Giày sân cỏ tự nhiên (FG)",
    "bong": "Bóng",
    "khung-thanh": "Khung thành & dụng cụ",
}

SHOE = ["39", "40", "41", "42", "43", "44"]
SHOE_KID = ["34", "35", "36", "37", "38"]

DETAIL_EXTRA = {
    "shoe": dict(tags=["Giày đá bóng", "Hàng chính hãng"], fit="Ôm chân, nên chọn đúng size thường mang",
                 features=["Đế đinh thấp phù hợp mặt sân cụ thể (TF: cỏ nhân tạo, FG: cỏ tự nhiên)", "Thân giày nhẹ, ôm chân cho cảm giác bóng tốt", "Đế chống trượt, bám sân tốt khi xoay trở"],
                 care="Vệ sinh bằng khăn ẩm, để khô tự nhiên nơi thoáng mát. Không giặt máy, không phơi nắng gắt."),
    "ball": dict(tags=["Bóng", "Hàng chính hãng"], fit="",
                 features=["Vỏ bền, giữ form sau nhiều trận", "Độ nảy ổn định, dễ kiểm soát"],
                 care="Bơm vừa áp suất khuyến nghị, lau sạch sau khi dùng, tránh để nơi nóng."),
    "gear": dict(tags=["Dụng cụ tập luyện"], fit="",
                 features=["Khung nhẹ, gấp gọn dễ mang theo", "Lưới bền, dùng được trong nhà và ngoài sân"],
                 care="Lau khô sau khi dùng, gấp gọn cất nơi khô ráo."),
}
GROUP_OF_EXTRA = {"giay-san-co-nhan-tao": "shoe", "giay-san-co-tu-nhien": "shoe", "bong": "ball", "khung-thanh": "gear"}


def P(sku, slug, name, category, brand, gender, color, price, sizes, material, sport="bong-da", team="", season="2025/26", promo=None, n_extra=2):
    return dict(sku=sku, slug=slug, name=name, category=category, brand=brand, gender=gender, color=color, price=price, sizes=sizes,
                material=material, sport=sport, team=team, season=season, promo=promo, n_extra=n_extra)


TF, FG = "giay-san-co-nhan-tao", "giay-san-co-tu-nhien"
REAL = [
    P("HQ2325-100", "giay-nike-phantom-tf-trang-hq2325", "Giày Nike Phantom TF - Trắng (HQ2325-100)", TF, "Nike", "unisex", "trang", 1_390_000, SHOE, "Da tổng hợp / lưới"),
    P("IB4484-102", "giay-nike-phantom-tf-trang-ib4484", "Giày Nike Phantom TF - Trắng Xanh (IB4484-102)", TF, "Nike", "unisex", "trang", 1_290_000, SHOE, "Da tổng hợp / lưới", promo="endseason"),
    P("IO5002-102", "giay-nike-phantom-tf-trang-io5002", "Giày Nike Phantom Academy TF - Trắng (IO5002-102)", TF, "Nike", "unisex", "trang", 1_190_000, SHOE, "Da tổng hợp / lưới"),
    P("HQ2326-603", "giay-nike-phantom-tf-do-hq2326", "Giày Nike Phantom TF - Đỏ Xanh Lá (HQ2326-603)", TF, "Nike", "unisex", "do", 1_590_000, SHOE, "Da tổng hợp / lưới", promo="flash"),
    P("IR0787-701", "giay-nike-mercurial-superfly-tf-vang", "Giày Nike Mercurial Superfly TF cổ cao - Vàng (IR0787-701)", TF, "Nike", "unisex", "vang", 1_690_000, SHOE, "Da tổng hợp / lưới", n_extra=3),
    P("HQ2038-001", "giay-nike-jr-phantom-tf-den", "Giày Nike Jr. Phantom TF trẻ em - Đen (HQ2038-001)", TF, "Nike", "tre-em", "den", 1_090_000, SHOE_KID, "Da tổng hợp / lưới", n_extra=1),
    P("IH1799-901", "giay-nike-jr-phantom-tf-hong", "Giày Nike Jr. Phantom TF trẻ em - Hồng (IH1799-901)", TF, "Nike", "tre-em", "hong", 990_000, SHOE_KID, "Da tổng hợp / lưới", n_extra=1),
    P("IH4567", "giay-adidas-f50-tf-hong-ih4567", "Giày adidas F50 TF - Hồng (IH4567)", TF, "Adidas", "unisex", "hong", 1_890_000, SHOE, "Lưới Fiberskin"),
    P("KJ6092", "giay-adidas-f50-tf-hong-kj6092", "Giày adidas F50 TF - Hồng Xanh (KJ6092)", TF, "Adidas", "unisex", "hong", 1_590_000, SHOE, "Lưới Fiberskin", promo="endseason", n_extra=1),
    P("JQ0954", "giay-adidas-f50-fg-xanh-jq0954", "Giày adidas F50 FG sân cỏ tự nhiên - Xanh Ngọc (JQ0954)", FG, "Adidas", "unisex", "xanh-duong", 2_290_000, SHOE, "Lưới Fiberskin", n_extra=1),
    P("FB2978-103", "bong-nike-pitch-23-24", "Bóng đá Nike Pitch 23/24 - Trắng Hồng", "bong", "Nike", "unisex", "trang", 450_000, ["5"], "TPU / cao su", season="2023/24", n_extra=1),
    P("IX4034", "bong-mini-adidas-arsenal", "Bóng mini adidas Arsenal", "bong", "Adidas", "unisex", "xanh-duong", 350_000, ["Mini"], "TPU / cao su", team="Arsenal", n_extra=1),
    P("3295", "khung-thanh-mini-sklz", "Khung thành mini SKLZ gấp gọn", "khung-thanh", "SKLZ", "unisex", "trang", 1_290_000, [], "Khung nhựa / lưới", sport="tap-luyen", season="", n_extra=1),
    P("HJ3792-493", "ao-tap-nike-dri-fit-academy-navy", "Áo tập Nike Dri-FIT Academy - Xanh Navy (HJ3792-493)", "ao-tap", "Nike", "nam", "navy", 790_000, ADULT, "Polyester Dri-FIT", sport="tap-luyen", n_extra=1),
    P("6009881-100", "ao-tap-under-armour-retro-trang", "Áo bóng đá Under Armour Retro - Trắng (6009881-100)", "ao-tap", "Under Armour", "nam", "trang", 1_090_000, ADULT, "Polyester", n_extra=1),
    P("78034101", "ao-dau-man-city-san-nha-tre-em-puma", "Áo đấu Manchester City sân nhà trẻ em Puma", "ao-dau-clb", "Puma", "tre-em", "xanh-duong", 1_290_000, KID, "Polyester tái chế", team="Manchester City", n_extra=1),
    P("KD6416", "ao-thun-adidas-messi-xanh-mint", "Áo thun adidas Messi - Xanh Mint (KD6416)", "ao-thun", "Adidas", "nam", "xanh-la", 790_000, ADULT, "Cotton", sport="thoi-trang", n_extra=1),
    P("JN3057", "quan-dai-adidas-originals-xanh-duong", "Quần dài adidas Originals - Xanh Dương (JN3057)", "quan-dai", "Adidas", "nam", "xanh-duong", 1_500_000, ADULT, "Polyester tái chế", sport="thoi-trang", n_extra=1),
    P("JW5463", "quan-dai-adidas-originals-xanh-la", "Quần dài adidas Originals - Xanh Ngọc (JW5463)", "quan-dai", "Adidas", "nam", "xanh-la", 1_500_000, ADULT, "Polyester tái chế", sport="thoi-trang", n_extra=1),
    P("SX4120-001", "tat-nike-academy-den", "Tất bóng đá Nike Academy cổ cao - Đen (SX4120-001)", "tat", "Nike", "unisex", "den", 290_000, SOCK, "Polyester / Spandex", n_extra=1),
]
