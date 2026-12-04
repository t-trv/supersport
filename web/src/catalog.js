// Danh mục dùng chung cho bộ lọc, ô chọn màu, trang chủ. Màu sản phẩm lưu theo khoá (cột products.color).
export const BRAND = "KICKOFF";
export const HOTLINE = { label: "1900 1234", tel: "19001234" };
export const EMAIL = "cskh@kickoff.vn";

export const COLORS = {
  den: { name: "Đen", hex: "#111111" },
  trang: { name: "Trắng", hex: "#ffffff" },
  do: { name: "Đỏ", hex: "#e11d2e" },
  "xanh-duong": { name: "Xanh dương", hex: "#1c5fc4" },
  navy: { name: "Xanh navy", hex: "#14275a" },
  "xanh-la": { name: "Xanh lá", hex: "#2e9e4f" },
  vang: { name: "Vàng", hex: "#fedd00" },
  cam: { name: "Cam", hex: "#f26b1d" },
  tim: { name: "Tím", hex: "#5b3a8c" },
  xam: { name: "Xám", hex: "#8a8f98" },
  hong: { name: "Hồng", hex: "#f4a6c0" },
};

export const GENDERS = { nam: "Nam", nu: "Nữ", "tre-em": "Trẻ em", unisex: "Unisex" };

export const SORTS = {
  new: "Mới nhất",
  "price-asc": "Giá tăng dần",
  "price-desc": "Giá giảm dần",
  sold: "Bán chạy",
  sale: "Giảm giá nhiều",
};

// Hàng logo ở trang chủ: [tên đội, viết tắt, màu 1, màu 2, file logo trong /images/clubs]. Thiếu file thì vẽ huy hiệu bằng màu đội
export const CLUBS = [
  ["Manchester United", "MU", "#d71920", "#f7d117", "manchester-united"],
  ["Arsenal", "AFC", "#e11d27", "#ffffff", "arsenal"],
  ["Liverpool", "LFC", "#c8102e", "#ffffff", "liverpool"],
  ["Manchester City", "MCI", "#6cabdd", "#ffffff", "manchester-city"],
  ["Chelsea", "CFC", "#034694", "#ffffff", "chelsea"],
  ["Tottenham", "THFC", "#132257", "#ffffff", "tottenham"],
  ["Real Madrid", "RM", "#f4f4f4", "#1b1b1b", "real-madrid"],
  ["Barcelona", "FCB", "#a50044", "#edbb00", "barcelona"],
  ["Bayern Munich", "BAY", "#dc052d", "#ffffff", "bayern-munich"],
  ["Juventus", "JUV", "#111111", "#ffffff", "juventus"],
  ["Paris Saint-Germain", "PSG", "#0b1f4b", "#ffffff", "paris-saint-germain"],
  ["Inter Milan", "INT", "#0b1f4b", "#ffffff"],
  ["Đức", "GER", "#111111", "#ffffff", "duc"],
  ["Nhật Bản", "JPN", "#0b1f4b", "#ffffff", "nhat-ban"],
  ["Tây Ban Nha", "ESP", "#c60b1e", "#f1bf00", "tay-ban-nha"],
  ["Việt Nam", "VN", "#d4202a", "#f7d117"],
];
// Tên CLUB trong hàng logo -> tên đội trong dữ liệu sản phẩm
export const CLUB_TEAM = { "Paris Saint-Germain": "Paris Saint-Germain", Tottenham: "Tottenham Hotspur" };

export const discountOf = (p) => (p.sale_price < p.price ? Math.round(p.promotion.discount_percent) : 0);

export const SPORTS = {
  "bong-da": "Bóng đá",
  futsal: "Futsal",
  "tap-luyen": "Tập luyện",
  "thoi-trang": "Thời trang bóng đá",
  "chay-bo": "Chạy bộ",
  "ngoai-troi": "Thể thao ngoài trời",
  tennis: "Tennis và Pickleball",
  "boi-loi": "Bơi lội",
  "bong-ro": "Bóng rổ",
  golf: "Golf",
  yoga: "Yoga",
};

export const slugify = (s) =>
  s.replace(/đ/g, "d").replace(/Đ/g, "D").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const BRANDS = ["Nike", "Adidas", "Puma", "Under Armour", "Mizuno", "Umbro", "Kelme", "Joma", "Grand Sport", "Select", "SKLZ"];

export const LEAGUES = {
  "Ngoại hạng Anh": ["Manchester United", "Arsenal", "Liverpool", "Manchester City", "Chelsea", "Tottenham Hotspur"],
  "La Liga": ["Real Madrid", "Barcelona", "Atletico Madrid"],
  "Serie A": ["Juventus", "Inter Milan", "AC Milan", "Napoli"],
  Bundesliga: ["Bayern Munich", "Borussia Dortmund"],
  "Ligue 1": ["Paris Saint-Germain"],
};
export const NATIONS = ["Việt Nam", "Argentina", "Brazil", "Pháp", "Đức", "Nhật Bản", "Tây Ban Nha", "Anh", "Bồ Đào Nha", "Hà Lan", "Hàn Quốc"];
export const CLUB_TEAMS = Object.values(LEAGUES).flat();
