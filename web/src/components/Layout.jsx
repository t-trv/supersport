import { useEffect, useState } from "react";
import { Search, ShoppingBag, User, RotateCcw, ShieldCheck, Truck, Gift } from "lucide-react";
import { m } from "motion/react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useStore } from "../store";
import Footer from "./Footer";
import { DesktopMenu, MobileMenu } from "./MegaMenu";

const usps = [
  [Truck, "Miễn phí giao hàng đơn từ 500k"],
  [RotateCcw, "Đổi trả miễn phí trong 30 ngày"],
  [ShieldCheck, "Cam kết 100% chính hãng"],
  [Gift, "Ưu đãi thành viên mới 150k"],
];

export default function Layout() {
  const { user, count } = useStore();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  useEffect(() => setOpen(false), [pathname, search]);

  const onSearch = (e) => {
    e.preventDefault();
    const k = q.trim();
    navigate(k ? `/san-pham?q=${encodeURIComponent(k)}` : "/san-pham");
    setQ("");
  };

  const account = (
    <NavLink to={user ? "/me" : "/dang-nhap"} aria-label={user ? "Tài khoản của tôi" : "Đăng nhập"} title={user ? user.full_name : "Đăng nhập"}
      className={`w-9 h-9 rounded-full grid place-items-center border border-white/40 hover:border-clay hover:text-clay ${user ? "bg-clay text-white border-clay font-bold" : ""}`}>
      {user ? user.full_name.trim().charAt(0).toUpperCase() : <User size={18} strokeWidth={1.8} />}
    </NavLink>
  );

  const cart = (
    <NavLink to="/gio-hang" aria-label={`Giỏ hàng, ${count} sản phẩm`} className="relative p-1 hover:text-clay">
      <ShoppingBag size={24} strokeWidth={1.8} />
      {count > 0 && (
        <m.span key={count} className="absolute -top-1 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-sale text-white text-[11px] font-bold leading-[18px] text-center"
          initial={{ scale: 1.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 18 }}>
          {count}
        </m.span>
      )}
    </NavLink>
  );

  const searchBox = (cls) => (
    <form onSubmit={onSearch} role="search" className={`relative ${cls}`}>
      <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Tìm kiếm" placeholder="Bạn đang tìm gì..."
        className="w-full h-10 rounded-md bg-white/15 text-white placeholder:text-white/70 pl-4 pr-10 text-sm outline-none focus:bg-white focus:text-ink focus:placeholder:text-ink/40" />
      <button aria-label="Tìm" className="absolute right-0 top-0 h-10 w-10 grid place-items-center text-white/80"><Search size={18} /></button>
    </form>
  );

  return (
    <>
      <div className="bg-[#8fd14f] text-ink text-xs md:text-sm font-bold text-center py-2 px-4">MÙA GIẢI MỚI 2026/27 · GIẢM ĐẾN 30% · MIỄN PHÍ GIAO HÀNG TỪ 500K</div>
      <header className="bg-ink text-white sticky top-0 z-40">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 h-16 flex items-center gap-4 md:gap-6">
          <button className="xl:hidden p-2 -ml-2" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
          <Link to="/" aria-label="KICKOFF" className="shrink-0"><img src="/images/logo.svg" alt="KICKOFF" className="h-8 md:h-9" /></Link>
          <DesktopMenu />
          <div className="flex-1" />
          {searchBox("hidden md:block w-56")}
          <div className="flex gap-4 items-center">{account}{cart}</div>
        </div>
        {open && (
          <div className="xl:hidden absolute left-0 right-0 top-full z-30 bg-ink border-t border-white/10 shadow-lg px-6 py-4 max-h-[80vh] overflow-y-auto">
            <div className="mb-3 md:hidden">{searchBox("")}</div>
            <MobileMenu onNavigate={() => setOpen(false)} />
          </div>
        )}
      </header>
      <div className="bg-sand border-b border-ink/10 hidden md:block">
        <ul className="max-w-[1400px] mx-auto px-6 py-3 grid grid-cols-4 gap-4 text-[13px]">
          {usps.map(([Icon, t]) => <li key={t} className="flex items-center gap-2 justify-center"><Icon size={20} className="text-clay-dark shrink-0" />{t}</li>)}
        </ul>
      </div>
      <m.main key={pathname} className="min-h-[70vh]" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: "easeOut" }}>
        <Outlet />
      </m.main>
      <Footer />
    </>
  );
}
