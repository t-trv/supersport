import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useSearchParams } from "react-router-dom";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import { useFetch } from "../hooks";
import { COLORS, GENDERS, SORTS, SPORTS, discountOf } from "../catalog";
import ProductCard from "../components/ProductCard";

const PAGE_SIZE = 12;
const SIZE_ORDER = ["XS", "S", "M", "L", "XL", "XXL", "116", "128", "140", "152", "Free size"];
const PRICES = [
  ["0-500000", "Dưới 500.000đ"],
  ["500000-1000000", "500.000đ – 1.000.000đ"],
  ["1000000-2000000", "1.000.000đ – 2.000.000đ"],
  ["2000000-", "Trên 2.000.000đ"],
];

// Mỗi nhóm lọc: khoá URL, tiêu đề, hàm lấy (các) giá trị của sản phẩm
const DEALS = { sale: "Đang giảm giá", 30: "Giảm từ 30%", 40: "Giảm từ 40%" };
const GROUPS = [
  { key: "gender", title: "Giới tính", get: (p) => [p.gender], label: (v) => GENDERS[v] || v, open: true },
  { key: "brand", title: "Thương hiệu", get: (p) => [p.brand], label: (v) => v, open: true, search: true },
  { key: "category", title: "Loại sản phẩm", get: (p) => [p.category?.slug], label: (v, cats) => cats.find((c) => c.slug === v)?.name || v, open: true, search: true },
  { key: "size", title: "Kích thước", get: (p) => p.sizes, grid: true },
  { key: "color", title: "Màu sắc", get: (p) => [p.color], label: (v) => COLORS[v]?.name || v, swatch: true, open: true },
  { key: "sport", title: "Môn thể thao", get: (p) => [p.sport], label: (v) => SPORTS[v] || v },
  { key: "team", title: "Đội bóng", get: (p) => [p.team], label: (v) => v, search: true },
  { key: "season", title: "Mùa giải", get: (p) => [p.season], label: (v) => v },
  { key: "material", title: "Chất liệu", get: (p) => [p.material], label: (v) => v, search: true },
  { key: "price", title: "Khoảng giá", get: (p) => [PRICES.find(([r]) => inRange(p.sale_price, r))?.[0]], label: (v) => PRICES.find(([r]) => r === v)?.[1] },
  { key: "deal", title: "Ưu đãi", get: (p) => (discountOf(p) ? ["sale", ...(discountOf(p) >= 30 ? ["30"] : []), ...(discountOf(p) >= 40 ? ["40"] : [])] : []), label: (v) => DEALS[v], plain: true },
];
const VISIBLE = 8; // số mục hiển thị trước khi bấm "Xem thêm"

// Bộ lọc cố định của trang bộ sưu tập (preset), xem collections.js
function applyPreset(products, preset = {}) {
  let out = products.filter((p) => {
    if (preset.gender && !preset.gender.includes(p.gender)) return false;
    if (preset.category && !preset.category.includes(p.category?.slug)) return false;
    if (preset.brand && !preset.brand.includes(p.brand)) return false;
    if (preset.sport && !preset.sport.includes(p.sport)) return false;
    if (preset.team && !preset.team.includes(p.team)) return false;
    if (preset.season && !preset.season.includes(p.season)) return false;
    if (preset.price && !inRange(p.sale_price, preset.price)) return false;
    if (preset.promo && !discountOf(p)) return false;
    if (preset.minDiscount && discountOf(p) < preset.minDiscount) return false;
    return true;
  });
  if (preset.newest) out = [...out].sort((a, b) => b.id - a.id).slice(0, preset.newest);
  return out;
}

function inRange(price, range) {
  const [lo, hi] = range.split("-");
  return price >= Number(lo || 0) && (hi === "" || price < Number(hi));
}

const parse = (sp, key) => (sp.get(key) ? sp.get(key).split(",") : []);

function applyFilters(products, sp, skip) {
  const q = (sp.get("q") || "").toLowerCase().trim();
  return products.filter((p) => {
    if (q && !`${p.name} ${p.brand}`.toLowerCase().includes(q)) return false;
    return GROUPS.every((g) => {
      const sel = parse(sp, g.key);
      return g.key === skip || !sel.length || g.get(p).some((v) => sel.includes(v));
    });
  });
}

function Group({ g, products, sp, toggle, cats }) {
  const [open, setOpen] = useState(!!g.open);
  const [find, setFind] = useState("");
  const [more, setMore] = useState(false);
  const sel = parse(sp, g.key);
  // đếm theo các bộ lọc còn lại (không tính nhóm đang xét) để người dùng thấy số kết quả nếu chọn thêm
  const counts = useMemo(() => {
    const c = {};
    applyFilters(products, sp, g.key).forEach((p) => new Set(g.get(p)).forEach((v) => v && (c[v] = (c[v] || 0) + 1)));
    return c;
  }, [products, sp, g]);
  let values = Object.keys(counts);
  if (g.key === "size") values.sort((a, b) => SIZE_ORDER.indexOf(a) - SIZE_ORDER.indexOf(b));
  else if (g.key === "price") values = PRICES.map(([r]) => r).filter((r) => counts[r]);
  else if (g.key === "deal") values = ["sale", "30", "40"].filter((v) => counts[v]);
  else if (g.key === "season") values.sort().reverse();
  else values.sort((a, b) => counts[b] - counts[a]);
  sel.forEach((v) => !values.includes(v) && values.push(v));
  if (!values.length) return null;
  const label = (v) => (g.label ? g.label(v, cats) : v);
  const matches = values.filter((v) => !find || label(v).toLowerCase().includes(find.toLowerCase()));
  const listed = more || find || g.grid ? matches : matches.slice(0, VISIBLE);

  return (
    <div className="mb-3">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="w-full flex items-center justify-between bg-sand px-4 py-3 rounded text-sm font-extrabold uppercase">
        {g.title}<ChevronDown size={16} className={`transition ${open ? "" : "-rotate-90"}`} />
      </button>
      {open && (
        <div className="px-2 pt-3">
        {g.search && values.length > VISIBLE && (
          <input value={find} onChange={(e) => setFind(e.target.value)} aria-label={`Tìm ${g.title.toLowerCase()}`} placeholder="Tuỳ chọn tìm kiếm..."
            className="w-full mb-3 border border-ink/25 rounded-full px-4 py-2 text-sm outline-none focus:border-ink" />
        )}
        <div className={g.grid ? "flex flex-wrap gap-2" : "space-y-2 max-h-72 overflow-y-auto pr-1"}>
          {listed.map((v) =>
            g.grid ? (
              <button key={v} onClick={() => toggle(g.key, v)} aria-pressed={sel.includes(v)}
                className={`min-w-11 px-3 py-2 text-sm border rounded ${sel.includes(v) ? "bg-ink text-white border-ink" : "border-ink/25 hover:border-ink"} ${counts[v] ? "" : "opacity-40"}`}>{v}</button>
            ) : (
              <label key={v} className="flex items-center gap-2 text-sm cursor-pointer uppercase">
                <input type="checkbox" className="accent-ink w-4 h-4" checked={sel.includes(v)} onChange={() => toggle(g.key, v)} />
                {g.swatch && <span className="w-4 h-4 rounded-full border border-ink/25" style={{ background: COLORS[v]?.hex }} />}
                <span className="flex-1">{label(v)}</span>
                <span className="text-ink/40">({counts[v] || 0})</span>
              </label>
            ),
          )}
          {!matches.length && <p className="text-sm text-ink/50">Không có kết quả.</p>}
        </div>
        {!find && !g.grid && matches.length > VISIBLE && (
          <button onClick={() => setMore(!more)} className="mt-2 text-sm underline">{more ? "Thu gọn" : `Xem thêm (${matches.length - VISIBLE})`}</button>
        )}
        </div>
      )}
    </div>
  );
}

function FilterDrawer({ open, onClose, children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  // Portal ra body vì <main> có transform (hiệu ứng chuyển trang) sẽ làm lệch `position: fixed`.
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label="Bộ lọc" aria-hidden={!open} onClick={onClose}
      className={`fixed inset-0 z-50 lg:hidden bg-ink/50 transition-[opacity,visibility] duration-300 ${open ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}>
      <div onClick={(e) => e.stopPropagation()}
        className={`absolute bottom-0 inset-x-0 bg-white rounded-t-2xl px-5 pt-5 pb-6 max-h-[85vh] overflow-y-auto transition-transform duration-300 ease-out ${open ? "translate-y-0" : "translate-y-full"}`}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-extrabold uppercase">Bộ lọc</h2>
          <button onClick={onClose} aria-label="Đóng" className="p-2 -mr-2"><X size={22} /></button>
        </div>
        {children}
        <button onClick={onClose} className="btn w-full mt-4">Xem kết quả</button>
      </div>
    </div>,
    document.body,
  );
}

function pagesToShow(page, total) {
  const set = new Set([1, total, page - 1, page, page + 1]);
  const list = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  return list.flatMap((n, i) => (i && n - list[i - 1] > 1 ? ["…", n] : [n]));
}

// preset: bộ lọc cố định (bộ sưu tập). hide: các nhóm lọc không cần hiện vì đã cố định trong preset.
export default function Products({ preset, title: forcedTitle, header, crumbs = [] }) {
  const [sp, setSp] = useSearchParams();
  const [drawer, setDrawer] = useState(false);
  const { data: all, loading } = useFetch("/products");
  const { data: categories } = useFetch("/categories");
  const cats = categories ?? [];
  const sort = SORTS[sp.get("sort")] ? sp.get("sort") : "new";
  const page = Math.max(1, Number(sp.get("page")) || 1);

  const base = useMemo(() => applyPreset(all ?? [], preset), [all, preset]);
  const list = useMemo(() => {
    const out = applyFilters(base, sp);
    const by = {
      new: (a, b) => b.id - a.id,
      "price-asc": (a, b) => a.sale_price - b.sale_price,
      "price-desc": (a, b) => b.sale_price - a.sale_price,
      sold: (a, b) => b.sold_count - a.sold_count,
      sale: (a, b) => discountOf(b) - discountOf(a),
    }[sort];
    return out.sort(by);
  }, [base, sp, sort]);

  const pages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const cur = Math.min(page, pages);
  const shown = list.slice((cur - 1) * PAGE_SIZE, cur * PAGE_SIZE);

  const update = (fn) => {
    const next = new URLSearchParams(sp);
    fn(next);
    next.delete("page");
    setSp(next, { replace: true });
  };
  const toggle = (key, v) =>
    update((n) => {
      const sel = parse(sp, key);
      const out = sel.includes(v) ? sel.filter((x) => x !== v) : [...sel, v];
      out.length ? n.set(key, out.join(",")) : n.delete(key);
    });
  const goPage = (n) => {
    const next = new URLSearchParams(sp);
    n > 1 ? next.set("page", n) : next.delete("page");
    setSp(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const chips = GROUPS.flatMap((g) => parse(sp, g.key).map((v) => [g, v]));
  const q = sp.get("q");
  const title = forcedTitle ? forcedTitle : q ? `Kết quả cho “${q}”` : parse(sp, "category").length === 1 ? cats.find((c) => c.slug === sp.get("category"))?.name || "Sản phẩm" : "Tất cả sản phẩm";

  const filters = GROUPS.filter((g) => !preset?.[g.key] && !(g.key === "price" && preset?.price) && !(g.key === "deal" && (preset?.promo || preset?.minDiscount))).map((g) => <Group key={g.key} g={g} products={base} sp={sp} toggle={toggle} cats={cats} />);

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 pb-6">
      <nav aria-label="Breadcrumb" className="py-4 text-sm text-ink/60">
        <Link to="/" className="hover:text-clay-dark">Trang chủ</Link>
        {crumbs.slice(0, -1).map(([label, to]) => <span key={label}><span className="mx-1">›</span>{to ? <Link to={to} className="hover:text-clay-dark">{label}</Link> : label}</span>)}
        <span className="mx-1">›</span> <span className="text-ink">{title}</span>
      </nav>
      {header}
      <h1 className="text-2xl md:text-3xl font-extrabold uppercase text-ink mb-6">{title}</h1>

      <div className="grid lg:grid-cols-[250px_1fr] gap-8">
        <aside className="hidden lg:block">{filters}</aside>
        <div>
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <button onClick={() => setDrawer(true)} className="lg:hidden relative flex items-center gap-2 border border-ink/25 px-4 py-2 rounded text-sm font-bold">
              <SlidersHorizontal size={16} /> Lọc{chips.length > 0 && <span className="bg-ink text-white rounded-full text-xs w-5 h-5 grid place-items-center">{chips.length}</span>}
            </button>
            <p className="text-sm"><b>{list.length}</b> sản phẩm</p>
            <label className="ml-auto flex items-center gap-2 text-sm">
              <span className="text-ink/60 hidden sm:inline">Sắp xếp</span>
              <select value={sort} onChange={(e) => update((n) => (e.target.value === "new" ? n.delete("sort") : n.set("sort", e.target.value)))}
                className="border border-ink/25 rounded px-3 py-2 bg-white">
                {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </label>
          </div>

          {(chips.length > 0 || q) && (
            <div className="flex flex-wrap gap-2 mb-4">
              {q && <Chip label={`Từ khoá: ${q}`} onRemove={() => update((n) => n.delete("q"))} />}
              {chips.map(([g, v]) => <Chip key={g.key + v} label={g.label ? g.label(v, cats) : v} onRemove={() => toggle(g.key, v)} />)}
              <button className="text-sm underline" onClick={() => setSp(sort === "new" ? {} : { sort }, { replace: true })}>Xoá tất cả</button>
            </div>
          )}

          {!loading && !list.length && <p className="py-16 text-center text-ink/60">Không có sản phẩm phù hợp.</p>}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {shown.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
          </div>

          {pages > 1 && (
            <nav aria-label="Phân trang" className="mt-10 flex justify-center gap-2 flex-wrap">
              {pagesToShow(cur, pages).map((n, i) =>
                n === "…" ? <span key={"e" + i} className="w-9 h-9 grid place-items-center text-ink/40">…</span> : (
                  <button key={n} onClick={() => goPage(n)} aria-current={n === cur ? "page" : undefined}
                    className={`w-9 h-9 text-sm font-bold rounded border ${n === cur ? "bg-ink text-white border-ink" : "border-ink/25 hover:border-ink"}`}>{n}</button>
                ),
              )}
            </nav>
          )}
        </div>
      </div>
      <FilterDrawer open={drawer} onClose={() => setDrawer(false)}>{filters}</FilterDrawer>
    </div>
  );
}

const Chip = ({ label, onRemove }) => (
  <span className="inline-flex items-center gap-1 bg-sand text-sm pl-3 pr-1 py-1 rounded-full">
    {label}<button onClick={onRemove} aria-label={`Bỏ ${label}`} className="w-5 h-5 grid place-items-center rounded-full hover:bg-ink/10"><X size={12} /></button>
  </span>
);
