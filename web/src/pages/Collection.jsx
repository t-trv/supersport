import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { BRAND } from "../catalog";
import { collectionPath, crumbs, getCollection } from "../collections";
import Products from "./Products";

export default function Collection() {
  const { slug } = useParams();
  const c = getCollection(slug);

  useEffect(() => {
    document.title = c ? `${c.title} – ${BRAND}` : BRAND;
    return () => {
      document.title = BRAND;
    };
  }, [c]);

  if (!c) return <p className="p-16 text-center">Không tìm thấy bộ sưu tập. <Link to="/san-pham" className="underline">Xem tất cả sản phẩm</Link></p>;

  const kids = (c.children || []).map(getCollection).filter(Boolean);
  const header = (
    <>
      <section className="rounded bg-gradient-to-r from-ink via-[#14336b] to-[#1d6b2f] text-white px-6 md:px-12 py-8 md:py-12 mb-6">
        <h2 className="text-3xl md:text-5xl font-extrabold uppercase">{c.title}</h2>
        {c.desc && <p className="mt-2 max-w-xl text-white/80">{c.desc}</p>}
      </section>
      {kids.length > 0 && (
        <ul className="flex flex-wrap gap-2 mb-6">
          {kids.map((k) => (
            <li key={k.slug}><Link to={collectionPath(k.slug)} className="inline-block border border-ink/25 rounded-full px-4 py-2 text-sm font-bold uppercase hover:bg-ink hover:text-white transition">{k.title}</Link></li>
          ))}
        </ul>
      )}
    </>
  );
  // key theo slug: đổi bộ sưu tập thì reset trạng thái bộ lọc/phân trang
  return <Products key={slug} preset={c.preset} title={c.title} header={header} crumbs={crumbs(slug)} />;
}
