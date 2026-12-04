import { Link } from "react-router-dom";
import { useFetch } from "../hooks";
import { BRANDS, slugify } from "../catalog";
import { collectionPath } from "../collections";

export default function Brands() {
  const { data: products } = useFetch("/products");
  const count = (b) => (products || []).filter((p) => p.brand === b).length;
  const list = [...BRANDS].sort((a, b) => a.localeCompare(b));
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 pb-6">
      <nav className="py-4 text-sm text-ink/60"><Link to="/" className="hover:text-clay-dark">Trang chủ</Link> <span className="mx-1">›</span> <span className="text-ink">Thương hiệu</span></nav>
      <h1 className="text-2xl md:text-3xl font-extrabold uppercase text-ink mb-6">Tất cả thương hiệu</h1>
      <ul className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {list.map((b) => (
          <li key={b}>
            <Link to={collectionPath(slugify(b))} className="group block bg-sand rounded h-36 grid place-items-center text-center hover:bg-ink transition">
              <span>
                <span className="block text-xl font-extrabold uppercase group-hover:text-white">{b}</span>
                <span className="block text-sm text-ink/50 group-hover:text-white/70">{products ? `${count(b)} sản phẩm` : ""}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
