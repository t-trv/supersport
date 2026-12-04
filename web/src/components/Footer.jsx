import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { api } from "../api";
import { BRAND, EMAIL, HOTLINE } from "../catalog";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState({ status: "idle", message: "" });
  const submit = async (e) => {
    e.preventDefault();
    setState({ status: "busy", message: "" });
    try {
      await api("/subscribe", { method: "POST", body: { email } });
      setEmail("");
      setState({ status: "ok", message: "Cảm ơn bạn đã đăng ký!" });
    } catch (err) {
      setState({ status: "error", message: err.message });
    }
  };
  return (
    <form onSubmit={submit} className="max-w-md">
      <h3 className="font-extrabold uppercase text-white">Đăng ký nhận voucher 150K</h3>
      <p className="text-white/60 mt-1">Cùng nhiều ưu đãi về áo đấu mùa giải mới.</p>
      <div className="mt-3 flex gap-2">
        <input required type="email" className="input flex-1 !bg-white/10 !text-white !border-white/20 placeholder:text-white/50" placeholder="Email của bạn" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <button disabled={state.status === "busy"} className="btn !bg-clay hover:!bg-clay-dark !px-5">Đăng ký</button>
      </div>
      {state.message && <p role="status" className={`mt-2 text-sm ${state.status === "error" ? "text-red-300" : "text-clay"}`}>{state.message}</p>}
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="mt-16 bg-ink text-white/80">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-10 grid md:grid-cols-[1.3fr_1fr_1fr_1fr] gap-10 text-sm">
        <Newsletter />
        <div>
          <h3 className="font-extrabold uppercase text-white mb-3">Sản phẩm</h3>
          <ul className="space-y-2">
            <li><Link to="/bo-suu-tap/ao-dau-clb" className="hover:text-clay">Áo đấu CLB</Link></li>
            <li><Link to="/bo-suu-tap/ao-doi-tuyen" className="hover:text-clay">Áo đội tuyển</Link></li>
            <li><Link to="/bo-suu-tap/quan-da-bong" className="hover:text-clay">Quần đá bóng</Link></li>
            <li><Link to="/bo-suu-tap/uu-dai" className="hover:text-clay">Khuyến mãi</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-extrabold uppercase text-white mb-3">Hỗ trợ</h3>
          <ul className="space-y-2">
            <li><Link to="/bai-viet/cach-chon-size-ao-dau-dung-chuan" className="hover:text-clay">Hướng dẫn chọn size</Link></li>
            <li><Link to="/bai-viet/huong-dan-giat-bao-quan-ao-da-bong" className="hover:text-clay">Hướng dẫn bảo quản</Link></li>
            <li><Link to="/bai-viet" className="hover:text-clay">Tin bóng đá</Link></li>
            <li><Link to="/don-hang" className="hover:text-clay">Đơn hàng của tôi</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-extrabold uppercase text-white mb-3">Liên hệ</h3>
          <p className="flex items-center gap-2"><Phone size={16} /> <a href={`tel:${HOTLINE.tel}`} className="hover:text-clay">{HOTLINE.label}</a></p>
          <p className="mt-1">Email: <a href={`mailto:${EMAIL}`} className="hover:text-clay">{EMAIL}</a></p>
          <p className="mt-3 text-white/50">Miễn phí giao hàng từ 500.000đ. Thanh toán khi nhận hàng. Đổi trả trong 30 ngày.</p>
        </div>
      </div>
      <div className="border-t border-white/10 text-xs text-white/50">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-5">© {new Date().getFullYear()} {BRAND}. Tên CLB, đội tuyển và thương hiệu thuộc về chủ sở hữu tương ứng.</div>
      </div>
    </footer>
  );
}
