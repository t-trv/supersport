import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { BRANDS, slugify } from "../catalog";
import { MENU, SPORT_TILES, collectionPath } from "../collections";

// Menu desktop: rê chuột (hoặc Enter/Space khi dùng bàn phím) để mở panel đầy chiều ngang dưới header.
export function DesktopMenu() {
  const [open, setOpen] = useState(null);
  const { pathname, search } = useLocation();
  const timer = useRef();
  useEffect(() => setOpen(null), [pathname, search]);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
  const enter = (i) => {
    clearTimeout(timer.current);
    setOpen(i);
  };
  const leave = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(null), 120);
  };
  const item = MENU[open];

  return (
    <nav aria-label="Danh mục chính" className="hidden xl:flex h-full" onMouseLeave={leave}>
      <ul className="flex h-full items-stretch gap-1 text-[13px] font-bold uppercase">
        {MENU.map((m, i) => {
          const cls = `h-full px-4 flex items-center gap-1 hover:text-clay ${open === i ? "text-clay" : ""} ${m.sale ? "text-[#ff6b6b]" : ""}`;
          return (
            <li key={m.label} className="h-full" onMouseEnter={() => enter(i)}>
              {m.to ? (
                <Link to={m.to} className={cls} aria-haspopup="true" aria-expanded={open === i}>{m.label}<ChevronDown size={12} /></Link>
              ) : (
                <button className={cls} aria-haspopup="true" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>{m.label}<ChevronDown size={12} /></button>
              )}
            </li>
          );
        })}
      </ul>
      {item && (
        <div className="absolute left-0 right-0 top-full bg-white text-ink shadow-xl border-t-2 border-clay" onMouseEnter={() => enter(open)}>
          <div className="max-w-[1400px] mx-auto px-6 py-6 normal-case font-normal">
            {item.sports ? (
              <div>
                <ul className="grid grid-cols-10 gap-3">
                  {SPORT_TILES.map(([key, name, to]) => (
                    <li key={key}>
                      <Link to={to} className="group block overflow-hidden rounded bg-sand aspect-[352/502]">
                        <img src={`/images/sports/${key}.webp`} alt={name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm flex flex-wrap items-center gap-x-5 gap-y-1">
                  <span className="font-extrabold uppercase">Bóng đá</span>
                  {item.quick.map(([label, to]) => <Link key={to} to={to} className="hover:text-clay-dark hover:underline">{label}</Link>)}
                </p>
              </div>
            ) : item.brands ? (
              <div>
                <p className="font-extrabold uppercase mb-3"><Link to={item.to} className="hover:text-clay-dark">Tất cả thương hiệu</Link></p>
                <ul className="grid grid-cols-5 gap-x-6 gap-y-2 text-sm">
                  {BRANDS.map((b) => <li key={b}><Link to={collectionPath(slugify(b))} className="hover:text-clay-dark hover:underline">{b}</Link></li>)}
                </ul>
              </div>
            ) : (
              <div className="grid gap-8" style={{ gridTemplateColumns: `repeat(${item.cols.length}, minmax(0, 1fr))` }}>
                {item.cols.map((c) => (
                  <div key={c.title}>
                    <p className="font-extrabold uppercase mb-3">{c.to ? <Link to={c.to} className="hover:text-clay-dark">{c.title}</Link> : c.title}</p>
                    <ul className="space-y-2 text-sm">
                      {c.links.map(([label, to]) => <li key={to + label}><Link to={to} className="hover:text-clay-dark hover:underline">{label}</Link></li>)}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

// Menu điện thoại: mỗi mục là một accordion
export function MobileMenu({ onNavigate }) {
  const [open, setOpen] = useState(null);
  return (
    <ul className="xl:hidden divide-y divide-white/10 text-base font-bold uppercase">
      {MENU.map((m, i) => (
        <li key={m.label}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className={`w-full flex items-center justify-between py-3 ${m.sale ? "text-[#ff6b6b]" : ""}`}>
            {m.label}<ChevronDown size={16} className={`transition ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && (
            <div className="pb-3 pl-2 normal-case font-normal text-sm text-white/85 space-y-3">
              {m.to && <Link to={m.to} onClick={onNavigate} className="block font-bold text-clay">Xem tất cả {m.label.toLowerCase()}</Link>}
              {m.brands && <ul className="grid grid-cols-2 gap-2">{BRANDS.map((b) => <li key={b}><Link to={collectionPath(slugify(b))} onClick={onNavigate}>{b}</Link></li>)}</ul>}
              {m.sports && (
                <ul className="grid grid-cols-5 gap-2">
                  {SPORT_TILES.map(([key, name, to]) => (
                    <li key={key}>
                      <Link to={to} onClick={onNavigate} className="block overflow-hidden rounded aspect-[352/502]"><img src={`/images/sports/${key}.webp`} alt={name} loading="lazy" className="w-full h-full object-cover" /></Link>
                    </li>
                  ))}
                </ul>
              )}
              {m.quick && (
                <div>
                  <p className="font-bold uppercase text-white/60 text-xs mb-1">Bóng đá</p>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1">{m.quick.map(([label, to]) => <li key={to}><Link to={to} onClick={onNavigate}>{label}</Link></li>)}</ul>
                </div>
              )}
              {m.cols?.map((c) => (
                <div key={c.title}>
                  <p className="font-bold uppercase text-white/60 text-xs mb-1">{c.title}</p>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1">{c.links.map(([label, to]) => <li key={to + label}><Link to={to} onClick={onNavigate}>{label}</Link></li>)}</ul>
                </div>
              ))}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
