import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

// slides: [{ key, to, alt }] — ảnh /images/banners/<key>-lg.jpg (desktop 1960x740) và <key>-sm.jpg (mobile 828x1000)
export default function BannerCarousel({ slides, interval = 5000 }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n) => setI((n + slides.length) % slides.length);

  useEffect(() => {
    if (paused || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [paused, slides.length, interval]);

  return (
    <section aria-roledescription="carousel" aria-label="Banner" className="relative bg-sand"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="grid">
        {slides.map((s, n) => (
          <Link key={s.key} to={s.to} aria-hidden={n !== i} tabIndex={n === i ? 0 : -1} aria-label={s.alt}
            className={`col-start-1 row-start-1 block transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            <picture>
              <source media="(min-width: 768px)" srcSet={`/images/banners/${s.key}-lg.jpg`} />
              <img src={`/images/banners/${s.key}-sm.jpg`} alt={s.alt} loading={n === 0 ? "eager" : "lazy"} className="w-full aspect-[828/1000] md:aspect-[1960/740] object-cover" />
            </picture>
          </Link>
        ))}
      </div>
      {slides.length > 1 && (
        <>
          <button aria-label="Banner trước" onClick={() => go(i - 1)} className="hidden md:grid absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 place-items-center rounded-full bg-white/80 hover:bg-white shadow"><ChevronLeft size={22} /></button>
          <button aria-label="Banner sau" onClick={() => go(i + 1)} className="hidden md:grid absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 place-items-center rounded-full bg-white/80 hover:bg-white shadow"><ChevronRight size={22} /></button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((s, n) => (
              <button key={s.key} aria-label={`Banner ${n + 1}`} aria-current={n === i} onClick={() => setI(n)} className={`h-2 rounded-full transition-all ${n === i ? "w-6 bg-ink" : "w-2 bg-ink/40"}`} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
