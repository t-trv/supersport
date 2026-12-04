// Bộ sưu tập (trang /bo-suu-tap/:slug) + cấu trúc mega menu, theo cách Supersports tổ chức: Môn thể thao / Thương hiệu / Nam / Nữ / Ưu đãi / Xu hướng.
// preset: bộ lọc cố định của trang (gender, category, brand, sport, team, season: mảng; price: "min-max"; promo: bool; minDiscount: %; newest: số SP mới nhất).
import { BRANDS, CLUB_TEAMS, LEAGUES, NATIONS, SPORTS, slugify } from "./catalog";

const AO = ["ao-dau-clb", "ao-doi-tuyen", "ao-futsal", "ao-tap", "ao-thun", "ao-polo", "ao-khoac", "ao-hoodie", "ao-thu-mon"];
const QUAN = ["quan-ngan", "quan-dai", "quan-bo", "quan-thu-mon"];
const THU_MON = ["ao-thu-mon", "quan-thu-mon", "gang-tay"];
const PHU_KIEN = ["gang-tay", "tat", "ong-dong", "tui", "mu-bang-do", "bong", "khung-thanh"];
const GIAY = ["giay-san-co-nhan-tao", "giay-san-co-tu-nhien"];
const GENDERS = { nam: ["nam", "unisex"], nu: ["nu", "unisex"], "tre-em": ["tre-em"] };
const GENDER_LABEL = { nam: "Nam", nu: "Nữ", "tre-em": "Trẻ em" };

export const collectionPath = (slug) => `/bo-suu-tap/${slug}`;

const C = {};
const def = (slug, title, preset, extra = {}) => (C[slug] = { slug, title, preset, ...extra });

// ---- môn thể thao
def("bong-da", "Bóng đá", { sport: ["bong-da"] }, { parent: "mon-the-thao", desc: "Áo đấu CLB, đội tuyển, quần, đồ thủ môn và phụ kiện bóng đá.", children: ["giay-da-bong", "ao-da-bong", "quan-da-bong", "do-thu-mon", "phu-kien-bong-da", "ao-doi-tuyen"] });
def("futsal", "Futsal", { sport: ["futsal"] }, { parent: "mon-the-thao", desc: "Trang phục thi đấu futsal nhẹ, thoáng và bền." });
def("tap-luyen", "Tập luyện", { sport: ["tap-luyen"] }, { parent: "mon-the-thao", desc: "Đồ tập luyện cho nam và nữ: áo tập, quần, áo khoác, balo.", children: ["ao-tap", "quan-dai", "quan-bo", "tui"] });
def("thoi-trang", "Thời trang bóng đá", { sport: ["thoi-trang"] }, { parent: "mon-the-thao", desc: "Áo thun, hoodie, polo mang phong cách bóng đá hằng ngày.", children: ["ao-thun", "ao-hoodie", "ao-polo"] });
["chay-bo", "ngoai-troi", "tennis", "boi-loi", "bong-ro", "golf", "yoga"].forEach((k) => def(k, SPORTS[k], { sport: [k] }, { parent: "mon-the-thao", desc: `Sản phẩm ${SPORTS[k].toLowerCase()}.` }));
// ---- loại sản phẩm (slug trùng slug danh mục trong DB)
const CATS = { "ao-dau-clb": "Áo đấu CLB", "ao-doi-tuyen": "Áo đội tuyển", "ao-futsal": "Áo futsal", "ao-tap": "Áo tập luyện", "ao-thun": "Áo thun", "ao-polo": "Áo polo", "ao-khoac": "Áo khoác", "ao-hoodie": "Áo hoodie", "quan-ngan": "Quần ngắn", "quan-dai": "Quần dài", "quan-bo": "Quần bó thể thao", "ao-thu-mon": "Áo thủ môn", "quan-thu-mon": "Quần thủ môn", "gang-tay": "Găng tay thủ môn", tat: "Tất / vớ", "ong-dong": "Bảo vệ ống đồng", tui: "Túi & balo", "mu-bang-do": "Mũ / nón & băng đô", "giay-san-co-nhan-tao": "Giày sân cỏ nhân tạo (TF)", "giay-san-co-tu-nhien": "Giày sân cỏ tự nhiên (FG)", bong: "Bóng", "khung-thanh": "Khung thành & dụng cụ" };
Object.entries(CATS).forEach(([k, v]) => def(k, v, { category: [k] }));
def("giay-da-bong", "Giày đá bóng", { category: GIAY }, { parent: "bong-da", desc: "Giày đá bóng sân cỏ nhân tạo (TF) và sân cỏ tự nhiên (FG).", children: GIAY });
def("ao-da-bong", "Áo bóng đá", { category: ["ao-dau-clb", "ao-doi-tuyen", "ao-futsal"] }, { parent: "bong-da", children: ["ao-dau-clb", "ao-doi-tuyen", "ao-futsal"] });
def("quan-da-bong", "Quần bóng đá", { category: ["quan-ngan", "quan-thu-mon"], sport: ["bong-da", "futsal"] }, { parent: "bong-da" });
def("do-thu-mon", "Đồ thủ môn", { category: THU_MON }, { parent: "bong-da", children: THU_MON });
def("phu-kien-bong-da", "Phụ kiện bóng đá", { category: PHU_KIEN }, { parent: "bong-da", children: PHU_KIEN });
def("ao", "Áo", { category: AO });
def("quan", "Quần", { category: QUAN });
// ---- giới tính + loại, giống cây menu Nam / Nữ
Object.entries(GENDERS).forEach(([g, vals]) => {
  const L = GENDER_LABEL[g];
  def(g, L, { gender: vals }, { desc: `Toàn bộ trang phục và phụ kiện bóng đá dành cho ${L.toLowerCase()}.`, children: [`giay-${g}`, `ao-${g}`, `quan-${g}`, `do-thu-mon-${g}`, `phu-kien-${g}`, `uu-dai-${g}`] });
  def(`giay-${g}`, `Giày ${L}`, { gender: vals, category: GIAY }, { parent: g, children: GIAY.map((c) => `${c}-${g}`) });
  def(`ao-${g}`, `Áo ${L}`, { gender: vals, category: AO }, { parent: g, children: ["ao-dau-clb", "ao-thun", "ao-polo", "ao-khoac", "ao-hoodie", "ao-tap"].map((c) => `${c}-${g}`) });
  def(`quan-${g}`, `Quần ${L}`, { gender: vals, category: QUAN }, { parent: g, children: ["quan-ngan", "quan-dai", "quan-bo"].map((c) => `${c}-${g}`) });
  def(`do-thu-mon-${g}`, `Đồ thủ môn ${L}`, { gender: vals, category: THU_MON }, { parent: g });
  def(`phu-kien-${g}`, `Phụ kiện ${L}`, { gender: vals, category: PHU_KIEN }, { parent: g });
  def(`uu-dai-${g}`, `Ưu đãi ${L}`, { gender: vals, promo: true }, { parent: g });
  def(`hang-moi-${g}`, `Hàng mới ${L}`, { gender: vals, newest: 40 }, { parent: g });
  Object.entries(CATS).forEach(([c, name]) => def(`${c}-${g}`, `${name} ${L}`, { gender: vals, category: [c] }, { parent: GIAY.includes(c) ? `giay-${g}` : `ao-${g}` in C && AO.includes(c) ? `ao-${g}` : `quan-${g}` in C && QUAN.includes(c) ? `quan-${g}` : g }));
  BRANDS.forEach((b) => def(`${slugify(b)}-${g}`, `${b} ${L}`, { gender: vals, brand: [b] }, { parent: g }));
});
// ---- thương hiệu
BRANDS.forEach((b) => def(slugify(b), b, { brand: [b] }, { parent: "thuong-hieu", desc: `Sản phẩm bóng đá chính hãng ${b}.`, children: ["nam", "nu"].map((g) => `${slugify(b)}-${g}`) }));
// ---- ưu đãi
def("uu-dai", "Ưu đãi", { promo: true }, { desc: "Tất cả sản phẩm đang giảm giá.", children: ["last-size", "flash-sale", "hang-moi", "uu-dai-nam", "uu-dai-nu"] });
def("last-size", "Last size – giảm đến 40%", { minDiscount: 30 }, { parent: "uu-dai", desc: "Những mẫu đang giảm sâu từ 30%." });
def("flash-sale", "Flash sale giảm 40%", { minDiscount: 40 }, { parent: "uu-dai" });
def("sale-cuoi-mua", "Sale cuối mùa 2025/26", { season: ["2025/26"], promo: true }, { parent: "uu-dai" });
def("hang-moi", "Hàng mới", { newest: 40 }, { desc: "Những mẫu vừa lên kệ.", parent: "uu-dai" });
// ---- xu hướng
def("mua-giai-2026-27", "Mùa giải 2026/27", { season: ["2026/27"], sport: ["bong-da"] }, { parent: "xu-huong", desc: "Bộ sưu tập áo đấu mùa giải mới." });
def("doi-tuyen-quoc-gia", "Đội tuyển quốc gia", { team: NATIONS }, { parent: "xu-huong" });
def("duoi-500k", "Đồ thể thao dưới 500K", { price: "0-500000" }, { parent: "xu-huong" });
def("duoi-1-trieu", "Đồ thể thao dưới 1 triệu", { price: "0-1000000" }, { parent: "xu-huong" });
def("mua-dong", "Quần áo mùa đông", { category: ["ao-khoac", "ao-hoodie", "quan-dai"] }, { parent: "xu-huong" });
def("ao-thu-mon-xu-huong", "Đồ thủ môn mới", { category: THU_MON, season: ["2026/27"] }, { parent: "xu-huong" });
Object.entries(LEAGUES).forEach(([l, teams]) => def(`giai-${slugify(l)}`, `Áo đấu ${l}`, { team: teams, category: ["ao-dau-clb"] }, { parent: "xu-huong" }));
[...CLUB_TEAMS, ...NATIONS].forEach((t) => def(`doi-${slugify(t)}`, t, { team: [t] }, { parent: "xu-huong", desc: `Áo đấu và sản phẩm ${t}.` }));

export const teamPath = (team) => collectionPath(`doi-${slugify(team)}`);
export const getCollection = (slug) => C[slug];

// Chuỗi breadcrumb: [{label, to}] từ gốc tới trang hiện tại
const ROOTS = { "mon-the-thao": ["Môn thể thao", "/mon-the-thao"], "thuong-hieu": ["Thương hiệu", "/thuong-hieu"], "xu-huong": ["Xu hướng", null] };
export function crumbs(slug) {
  const out = [];
  for (let c = C[slug]; c; c = C[c.parent] || null) {
    out.unshift([c.title, collectionPath(c.slug)]);
    if (c.parent && ROOTS[c.parent]) {
      out.unshift(ROOTS[c.parent]);
      break;
    }
  }
  return out;
}

const link = (slug, label) => [label || C[slug].title, collectionPath(slug)];

// ---- mega menu
// Thứ tự ô ở trang /mon-the-thao (ảnh /images/sports/<khoá>.webp)
export const SPORT_TILES = ["chay-bo", "thoi-trang", "tap-luyen", "ngoai-troi", "bong-da", "tennis", "boi-loi", "bong-ro", "golf", "yoga"].map((k) => [k, k === "thoi-trang" ? "Thời trang thể thao" : SPORTS[k], collectionPath(k)]);

export const MENU = [
  {
    label: "Môn thể thao", to: "/mon-the-thao",
    sports: true,
    quick: [link("giay-da-bong"), link("ao-da-bong"), link("quan-da-bong"), link("do-thu-mon"), link("phu-kien-bong-da")],
  },
  { label: "Thương hiệu", to: "/thuong-hieu", brands: true },
  ...["nam", "nu"].map((g) => ({
    label: GENDER_LABEL[g], to: collectionPath(g),
    cols: [
      { title: "Giày", to: collectionPath(`giay-${g}`), links: [link(`giay-san-co-nhan-tao-${g}`, "Sân cỏ nhân tạo (TF)"), link(`giay-san-co-tu-nhien-${g}`, "Sân cỏ tự nhiên (FG)")] },
      { title: "Áo", to: collectionPath(`ao-${g}`), links: [link(`hang-moi-${g}`, "Hàng mới"), link(`ao-dau-clb-${g}`, "Áo đấu CLB"), link(`ao-thun-${g}`, "Áo thun"), link(`ao-polo-${g}`, "Áo polo"), link(`ao-khoac-${g}`, "Áo khoác"), link(`ao-hoodie-${g}`, "Áo hoodie"), link(`ao-tap-${g}`, "Áo tập luyện")] },
      { title: "Quần", to: collectionPath(`quan-${g}`), links: [link(`quan-ngan-${g}`, "Quần ngắn"), link(`quan-dai-${g}`, "Quần dài"), link(`quan-bo-${g}`, "Quần bó thể thao"), link(`uu-dai-${g}`, "Ưu đãi")] },
      { title: "Đồ thủ môn", to: collectionPath(`do-thu-mon-${g}`), links: [link(`ao-thu-mon-${g}`, "Áo thủ môn"), link(`quan-thu-mon-${g}`, "Quần thủ môn"), link(`gang-tay-${g}`, "Găng tay")] },
      { title: "Phụ kiện", to: collectionPath(`phu-kien-${g}`), links: [link(`tat-${g}`, "Tất / vớ"), link(`ong-dong-${g}`, "Ống đồng"), link(`tui-${g}`, "Túi & balo"), link(`mu-bang-do-${g}`, "Mũ & băng đô"), link(`bong-${g}`, "Bóng"), link(`khung-thanh-${g}`, "Khung thành")] },
      { title: "Thương hiệu", links: ["Nike", "Adidas", "Puma", "Under Armour"].map((b) => link(`${slugify(b)}-${g}`, b)) },
    ],
  })),
  {
    label: "Ưu đãi", to: collectionPath("uu-dai"),
    cols: [{ title: "Chương trình", links: [link("uu-dai", "Tất cả ưu đãi"), link("last-size"), link("flash-sale"), link("sale-cuoi-mua"), link("hang-moi")] },
      { title: "Theo giới tính", links: [link("uu-dai-nam", "Ưu đãi nam"), link("uu-dai-nu", "Ưu đãi nữ")] },
      { title: "Theo ngân sách", links: [link("duoi-500k"), link("duoi-1-trieu")] }],
    sale: true,
  },
  {
    label: "Xu hướng", to: null,
    cols: [{ title: "Nổi bật", links: [link("mua-giai-2026-27"), link("hang-moi"), link("doi-tuyen-quoc-gia"), link("mua-dong"), link("ao-thu-mon-xu-huong")] },
      { title: "Theo giải đấu", links: Object.keys(LEAGUES).map((l) => link(`giai-${slugify(l)}`)) },
      { title: "Theo ngân sách", links: [link("duoi-500k"), link("duoi-1-trieu")] }],
  },
];
