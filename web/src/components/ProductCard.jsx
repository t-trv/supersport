import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { vnd } from "../api";
import { COLORS, discountOf } from "../catalog";

export default function ProductCard({ p, i = 0 }) {
  const off = discountOf(p);
  const color = COLORS[p.color];
  return (
    <Reveal i={i} className="group flex flex-col bg-white">
      <Link to={`/san-pham/${p.slug}`} className="block bg-sand aspect-square overflow-hidden relative">
        {p.image_url && <img src={p.image_url} alt={p.name} loading="lazy" className="w-full h-full object-cover mix-blend-multiply group-hover:scale-105 transition duration-500" />}
        {off > 0 && <span className="absolute top-2 left-2 bg-sale text-white text-xs font-bold px-2 py-1 rounded-sm">-{off}%</span>}
      </Link>
      <div className="h-6 mt-3 flex items-center gap-1.5">
        {color && <span title={color.name} className="w-4 h-4 rounded-full border border-ink/25" style={{ background: color.hex }} />}
        {p.sizes.length > 1 && <span className="text-xs text-ink/50">{p.sizes.length} size</span>}
      </div>
      {/* Tên luôn chiếm đúng 2 dòng (dài thì cắt "…") để các thẻ trong lưới đều nhau */}
      <Link to={`/san-pham/${p.slug}`} title={p.name} className="text-sm font-semibold leading-snug h-[2.6rem] line-clamp-2 hover:text-clay-dark">{p.name}</Link>
      <div className="mt-1 text-xs uppercase text-ink/50">{p.brand}</div>
      <div className="mt-1 text-[15px] whitespace-nowrap">
        <span className="font-bold text-price">{vnd(p.sale_price)}</span>
        {off > 0 && <span className="ml-2 text-sm line-through text-ink/40">{vnd(p.price)}</span>}
      </div>
    </Reveal>
  );
}
