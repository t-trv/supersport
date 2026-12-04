import { Link } from "react-router-dom";
import { useFetch } from "../hooks";
import { CLUBS, CLUB_TEAM, slugify } from "../catalog";
import { collectionPath, teamPath } from "../collections";
import ProductCard from "../components/ProductCard";
import PostCard from "../components/PostCard";
import BannerCarousel from "../components/BannerCarousel";

const SLIDES = [
  { key: "bong-da", to: collectionPath("bong-da"), alt: "Bóng đá – giày, áo đấu, phụ kiện" },
  { key: "tap-luyen", to: collectionPath("tap-luyen"), alt: "Tập luyện – đồ tập nam nữ" },
  { key: "thoi-trang", to: collectionPath("thoi-trang"), alt: "Thời trang thể thao" },
];

function Clubs() {
  return (
    <section className="max-w-[1400px] mx-auto px-4 md:px-6 py-10">
      <h2 className="section-title text-center mb-6">Chọn &amp; mua áo đấu đội bóng yêu thích</h2>
      <ul className="flex gap-6 overflow-x-auto pb-3 md:flex-wrap md:justify-center md:overflow-visible">
        {CLUBS.map(([name, abbr, c1, c2, logo]) => (
          <li key={name} className="shrink-0 w-24">
            <Link to={teamPath(CLUB_TEAM[name] || name)} className="group flex flex-col items-center gap-2 text-center">
              {logo ? (
                <img src={`/images/clubs/${logo}.jpg`} alt="" loading="lazy" className="w-[72px] h-[72px] object-contain group-hover:scale-110 transition" />
              ) : (
                <span className="w-[72px] h-[72px] rounded-full grid place-items-center font-extrabold text-sm border-4 shadow group-hover:scale-110 transition"
                  style={{ background: c1, color: c2, borderColor: c2 }}>{abbr}</span>
              )}
              <span className="text-[11px] font-bold uppercase leading-tight">{name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const CATE_TILES = [
  ["shoes", "Giày đá bóng", "giay-da-bong"],
  ["top", "Áo đấu", "ao-dau-clb"],
  ["bottom", "Quần", "quan-ngan"],
  ["gloves", "Găng tay", "gang-tay"],
  ["socks", "Tất / vớ", "tat"],
  ["balls", "Bóng", "bong"],
  ["others", "Dụng cụ", "khung-thanh"],
];

function CategoryTiles() {
  return (
    <section className="max-w-[1400px] mx-auto px-4 md:px-6 pb-12">
      <h2 className="section-title text-center mb-6">Mua theo loại</h2>
      <ul className="grid grid-cols-4 md:grid-cols-7 gap-3 md:gap-6">
        {CATE_TILES.map(([img, label, slug]) => (
          <li key={slug}>
            <Link to={collectionPath(slug)} className="group flex flex-col items-center gap-2 text-center">
              <img src={`/images/cates/${img}.webp`} alt="" loading="lazy" className="w-full max-w-[160px] aspect-square object-contain group-hover:scale-105 transition duration-500" />
              <span className="text-xs md:text-sm font-bold uppercase leading-tight">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

const CLUB_CARDS = [["manchester-united", "Manchester United"], ["arsenal", "Arsenal"], ["liverpool", "Liverpool"], ["manchester-city", "Manchester City"], ["real-madrid", "Real Madrid"]];

function ClubCards() {
  return (
    <section className="max-w-[1400px] mx-auto px-4 md:px-6 pb-12">
      <Link to={collectionPath("ao-dau-clb")} className="block overflow-hidden rounded mb-4">
        <picture>
          <source media="(min-width: 768px)" srcSet="/images/promo/ao-dau-clb-lg.jpg" />
          <img src="/images/promo/ao-dau-clb-sm.jpg" alt="Bộ sưu tập áo đấu theo câu lạc bộ" loading="lazy" className="w-full aspect-[828/1000] md:aspect-[1545/500] object-cover hover:scale-[1.01] transition duration-500" />
        </picture>
      </Link>
      <div className="flex gap-3 overflow-x-auto md:grid md:grid-cols-5 md:gap-4 md:overflow-visible">
        {CLUB_CARDS.map(([key, team]) => (
          <Link key={key} to={teamPath(team)} aria-label={`Áo đấu ${team}`} className="shrink-0 w-[60%] sm:w-[34%] md:w-auto overflow-hidden rounded group">
            <img src={`/images/promo/club-${key}.jpg`} alt={`Áo đấu ${team}`} loading="lazy" className="w-full aspect-[900/1173] object-cover group-hover:scale-105 transition duration-500" />
          </Link>
        ))}
      </div>
    </section>
  );
}

function ShoeBanners() {
  return (
    <section className="max-w-[1400px] mx-auto px-4 md:px-6 pb-12 grid md:grid-cols-2 gap-4">
      {[["san-co-nhan-tao", "giay-san-co-nhan-tao", "Giày sân cỏ nhân tạo"], ["san-co-tu-nhien", "giay-san-co-tu-nhien", "Giày sân cỏ tự nhiên"]].map(([img, slug, alt]) => (
        <Link key={slug} to={collectionPath(slug)} className="block overflow-hidden rounded">
          <picture>
            <source media="(min-width: 768px)" srcSet={`/images/promo/${img}-lg.jpg`} />
            <img src={`/images/promo/${img}-sm.jpg`} alt={alt} loading="lazy" className="w-full aspect-[1980/791] object-cover hover:scale-[1.02] transition duration-500" />
          </picture>
        </Link>
      ))}
    </section>
  );
}

function Row({ title, to, items }) {
  if (!items.length) return null;
  return (
    <section className="max-w-[1400px] mx-auto px-4 md:px-6 pb-12">
      <div className="flex items-end justify-between mb-6">
        <h2 className="section-title">{title}</h2>
        <Link to={to} className="text-sm underline hover:text-clay-dark">Xem thêm</Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
        {items.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
      </div>
    </section>
  );
}

const BRANDS = [
  ["Nike", "from-[#111] to-[#333]"],
  ["Adidas", "from-[#0b1f4b] to-[#1c5fc4]"],
  ["Puma", "from-[#c8102e] to-[#7a0a1c]"],
];

export default function Home() {
  const { data: products } = useFetch("/products");
  const { data: posts } = useFetch("/posts");
  const all = products || [];
  const sale = all.filter((p) => p.sale_price < p.price);
  const best = [...all].sort((a, b) => b.sold_count - a.sold_count);

  return (
    <>
      <h1 className="sr-only">KICKOFF – Đồ bóng đá chính hãng</h1>
      <BannerCarousel slides={SLIDES} />
      <Clubs />
      <ClubCards />
      <CategoryTiles />
      <ShoeBanners />
      <Row title="Hàng mới về" to={collectionPath("hang-moi")} items={all.slice(0, 5)} />
      <section className="max-w-[1400px] mx-auto px-4 md:px-6 pb-12">
        <Link to={collectionPath("uu-dai")} className="block rounded bg-gradient-to-r from-sale to-[#ff7a45] text-white px-6 md:px-12 py-8 md:py-12 text-center hover:brightness-110 transition">
          <p className="text-sm font-bold uppercase tracking-widest">Sale cuối mùa</p>
          <p className="mt-1 text-3xl md:text-5xl font-extrabold uppercase">Giảm đến 30%</p>
          <p className="mt-3 inline-block bg-white text-sale text-sm font-bold uppercase px-6 py-2 rounded">Mua ngay</p>
        </Link>
      </section>
      <section className="max-w-[1400px] mx-auto px-4 md:px-6 pb-12">
        <Link to={collectionPath("mizuno")} className="block overflow-hidden rounded">
          <img src="/images/banners/mizuno.jpg" alt="Mizuno Football – Mizuno Alpha III" loading="lazy" className="w-full aspect-[1545/500] object-cover hover:scale-[1.02] transition duration-500" />
        </Link>
      </section>
      <Row title="Đang giảm giá" to={collectionPath("uu-dai")} items={sale.slice(0, 5)} />
      <section className="max-w-[1400px] mx-auto px-4 md:px-6 pb-12">
        <h2 className="section-title mb-6">Thương hiệu</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {BRANDS.map(([b, g]) => (
            <Link key={b} to={collectionPath(slugify(b))} className={`rounded bg-gradient-to-br ${g} text-white h-40 grid place-items-center text-3xl font-extrabold uppercase tracking-wider hover:brightness-125 transition`}>{b}</Link>
          ))}
        </div>
      </section>
      <Row title="Bán chạy" to="/san-pham?sort=sold" items={best.slice(0, 5)} />
      {posts?.length > 0 && (
        <section className="max-w-[1400px] mx-auto px-4 md:px-6 pb-12">
          <h2 className="section-title mb-6">Tin bóng đá &amp; hướng dẫn</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {posts.slice(0, 3).map((p, i) => <PostCard key={p.id} p={p} i={i} />)}
          </div>
        </section>
      )}
    </>
  );
}
