import { Link } from "react-router-dom";
import { useFetch } from "../hooks";
import { SPORT_TILES } from "../collections";

export default function Sports() {
  const { data: products } = useFetch("/products");
  const stocked = new Set((products || []).map((p) => p.sport));
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 pb-10">
      <nav className="py-4 text-sm text-ink/60"><Link to="/" className="hover:text-clay-dark">Trang chủ</Link> <span className="mx-1">›</span> <span className="text-ink">Môn thể thao</span></nav>
      <h1 className="text-2xl md:text-3xl font-extrabold uppercase text-ink mb-6">Thể thao dành cho bạn</h1>
      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
        {SPORT_TILES.map(([key, name, to]) => (
          <li key={key}>
            <Link to={to} className="group relative block overflow-hidden rounded bg-sand aspect-[352/502]">
              <img src={`/images/sports/${key}.webp`} alt={name} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              {products && !stocked.has(key) && <span className="absolute top-3 left-3 bg-white/90 text-ink text-[11px] font-bold uppercase px-2 py-1 rounded">Sắp ra mắt</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
