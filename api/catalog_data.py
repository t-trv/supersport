"""Danh mục, khuyến mãi, bộ size, nội dung chi tiết theo nhóm và bài viết mẫu (dùng cho seed.py và real_products.py).
Sản phẩm nằm ở real_products.py; sản phẩm mới thêm qua trang /admin hoặc bổ sung vào đó.
"""
CATEGORIES = {  # slug -> tên (cột "Loại sản phẩm" trong bộ lọc)
    "ao-dau-clb": "Áo đấu CLB",
    "ao-doi-tuyen": "Áo đội tuyển",
    "ao-futsal": "Áo futsal",
    "ao-tap": "Áo tập luyện",
    "ao-thun": "Áo thun",
    "ao-polo": "Áo polo",
    "ao-khoac": "Áo khoác",
    "ao-hoodie": "Áo hoodie",
    "quan-ngan": "Quần ngắn",
    "quan-dai": "Quần dài",
    "quan-bo": "Quần bó thể thao",
    "ao-thu-mon": "Áo thủ môn",
    "quan-thu-mon": "Quần thủ môn",
    "gang-tay": "Găng tay thủ môn",
    "tat": "Tất / vớ",
    "ong-dong": "Bảo vệ ống đồng",
    "tui": "Túi & balo",
    "mu-bang-do": "Mũ / nón & băng đô",
}

PROMOS = {  # key -> (tên chương trình, % giảm)
    "endseason": ("Sale cuối mùa giảm 30%", 30),
    "early": ("Mua sớm mùa giải mới giảm 15%", 15),
    "combo": ("Ưu đãi đồ tập giảm 20%", 20),
    "flash": ("Flash sale giảm 40%", 40),
}

ADULT = ["S", "M", "L", "XL", "XXL"]
KID = ["116", "128", "140", "152"]
SOCK = ["S", "M", "L"]

DETAIL_GROUP = {
    "jersey": dict(tags=["Hàng chính hãng"], fit="Regular fit – form suông thoải mái",
                   features=["Công nghệ thấm hút mồ hôi, nhanh khô", "Vải nhẹ, thoáng khí ở lưng và nách", "Huy hiệu và logo ép nhiệt, bền màu", "Cổ viền mềm, không cọ da"],
                   care="Giặt máy ở 30°C, lộn trái áo. Không dùng chất tẩy, không sấy khô, không ủi lên phần logo."),
    "bottom": dict(tags=["Đồ thể thao"], fit="Lưng thun co giãn, có dây rút",
                   features=["Cạp thun co giãn kèm dây rút", "Vải nhẹ, thoáng và nhanh khô", "Ống thoải mái cho mọi chuyển động"],
                   care="Giặt máy ở 30°C. Không dùng chất tẩy, không sấy khô."),
    "outer": dict(tags=["Đồ tập luyện"], fit="Regular fit",
                  features=["Khoá kéo suốt thân hoặc cổ tròn tuỳ mẫu", "Chất vải mềm, giữ ấm nhẹ", "Thấm hút mồ hôi tốt"],
                  care="Giặt máy ở 30°C, lộn trái. Không dùng chất tẩy, phơi chỗ thoáng mát."),
    "gk": dict(tags=["Thủ môn"], fit="Regular fit",
               features=["Đệm bảo vệ ở khuỷu tay / hông / lòng bàn tay", "Co giãn bốn chiều, dễ cử động", "Thấm hút mồ hôi nhanh khô"],
               care="Giặt tay hoặc giặt máy chế độ nhẹ ở 30°C. Không sấy khô."),
    "acc": dict(tags=["Phụ kiện"], fit="Ôm vừa vặn, co giãn",
                features=["Chất liệu bền, nhẹ", "Thấm hút mồ hôi, giảm trơn trượt", "Thiết kế gọn, dễ phối đồ"],
                care="Giặt tay hoặc giặt máy ở 30°C. Không dùng chất tẩy."),
}
GROUP_OF = {"ao-dau-clb": "jersey", "ao-doi-tuyen": "jersey", "ao-futsal": "jersey", "ao-tap": "jersey", "ao-thun": "jersey", "ao-polo": "jersey",
            "quan-ngan": "bottom", "quan-dai": "bottom", "quan-bo": "bottom", "ao-khoac": "outer", "ao-hoodie": "outer",
            "ao-thu-mon": "gk", "quan-thu-mon": "gk", "gang-tay": "gk", "tat": "acc", "ong-dong": "acc", "tui": "acc", "mu-bang-do": "acc"}

POSTS = [
    ("cach-chon-size-ao-dau-dung-chuan", "Cách chọn size áo đấu đúng chuẩn",
     "Đo nhanh ngực và chiều dài thân để chọn size áo đá bóng vừa vặn, thoải mái khi thi đấu.",
     """Một chiếc áo đấu vừa vặn giúp bạn thoải mái cử động và trông gọn gàng hơn. Hãy dành một phút để đo trước khi đặt hàng.

## Đo ba số đo cơ bản

1. **Vòng ngực**: đo vòng quanh phần rộng nhất của ngực, thước nằm ngang.
2. **Chiều dài thân**: đo từ đỉnh vai xuống tới vị trí bạn muốn gấu áo kết thúc.
3. **Chiều cao và cân nặng**: dùng để đối chiếu khi số đo ở giữa hai size.

## Gợi ý chọn size

- **Thi đấu, cần thoải mái**: chọn đúng size thường mặc.
- **Mặc đi chơi, thích form rộng**: tăng một size.
- **Áo Authentic ôm hơn Replica**: nếu giữa hai size, hãy chọn size lớn hơn.

> Mẹo: nếu bạn thường xuyên vận động mạnh, đừng chọn áo quá bó vì sẽ hạn chế cử động vai.

Xem ngay [áo đấu CLB](/bo-suu-tap/ao-dau-clb)."""),
    ("phan-biet-ao-authentic-va-replica", "Phân biệt áo đấu Authentic và Replica",
     "Hai phiên bản áo đấu khác nhau ở form dáng, chất liệu và giá. Chọn bản nào phù hợp với bạn?",
     """Các hãng thường bán áo đấu theo hai phiên bản. Hiểu sự khác biệt giúp bạn chọn đúng nhu cầu và ngân sách.

## Authentic (phiên bản cầu thủ)

- Form ôm sát cơ thể, giống áo cầu thủ mặc trên sân.
- Vải nhẹ hơn, nhiều vùng lưới thoáng khí.
- Logo và huy hiệu thường ép nhiệt để giảm trọng lượng.
- Giá cao hơn.

## Replica (phiên bản người hâm mộ)

- Form suông thoải mái, dễ mặc hằng ngày.
- Chất vải bền, giặt nhiều vẫn giữ form.
- Huy hiệu có thể thêu, chắc chắn hơn.
- Giá dễ tiếp cận hơn.

## Nên chọn bản nào?

1. Chơi bóng thường xuyên, thích cảm giác nhẹ: **Authentic**.
2. Mặc cổ vũ, đi chơi, sưu tầm: **Replica**.

Xem thêm [bài hướng dẫn chọn size](/bai-viet/cach-chon-size-ao-dau-dung-chuan) trước khi đặt hàng."""),
    ("huong-dan-giat-bao-quan-ao-da-bong", "Hướng dẫn giặt và bảo quản áo đá bóng",
     "Vài thói quen đơn giản giúp logo không bong tróc và màu áo bền đẹp sau nhiều mùa giải.",
     """Áo đấu có logo ép nhiệt và vải kỹ thuật nên cần được chăm sóc đúng cách để bền màu.

## Khi giặt

1. Lộn trái áo trước khi giặt để bảo vệ logo và huy hiệu.
2. Giặt nước mát, tối đa 30°C, chế độ nhẹ.
3. Không dùng chất tẩy và nước xả vải vì làm giảm khả năng thấm hút.
4. Giặt riêng với quần áo khác màu trong những lần đầu.

## Khi phơi

- Phơi nơi thoáng mát, tránh nắng gắt kéo dài.
- Không sấy khô bằng máy nhiệt độ cao.
- Không vắt xoắn mạnh.

> Giặt ngay sau khi thi đấu sẽ giúp mồ hôi không ngấm lâu vào sợi vải.

Xem thêm [đồ tập luyện](/bo-suu-tap/tap-luyen) cho buổi tập tiếp theo."""),
    ("phoi-do-bong-da-di-choi", "Phối đồ bóng đá đi chơi cho ngày cuối tuần",
     "Mặc áo đấu đi chơi vẫn gọn gàng nếu bạn biết chọn quần và giày phù hợp.",
     """Áo bóng đá không chỉ để thi đấu. Chỉ cần phối đúng, bạn có thể mặc áo đấu yêu thích đi cà phê hay xem trận cùng bạn bè.

## Nguyên tắc đơn giản

- **Một món nổi bật**: nếu áo đã có màu mạnh, hãy chọn quần trung tính như đen, xám hoặc be.
- **Chọn form vừa phải**: áo suông hoặc rộng nhẹ trông thoải mái hơn áo bó.
- **Giày sneaker trắng** hợp với hầu hết màu áo.

## Một vài gợi ý

1. Áo đấu + quần jeans tối màu + sneaker trắng.
2. Áo thun lifestyle + quần short kaki.
3. Áo khoác tập luyện bên ngoài áo thun cho buổi tối se lạnh.

Bạn có thể xem [thời trang bóng đá](/bo-suu-tap/thoi-trang) để chọn món phù hợp."""),
]
