import { createContext, useContext, useEffect, useState } from "react";
import { api } from "./api";

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }) {
  const [user, setUser] = useState(() => load("user", null));
  const [cart, setCart] = useState(() => load("cart", [])); // [{product, quantity, size}]

  useEffect(() => localStorage.setItem("cart", JSON.stringify(cart)), [cart]);

  const auth = async (path, body) => {
    const data = await api(path, { method: "POST", body });
    localStorage.setItem("token", data.access_token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  // Mỗi dòng giỏ = sản phẩm + size; key dùng để cập nhật/xoá đúng dòng
  const keyOf = (id, size) => `${id}|${size || ""}`;
  const addToCart = (product, quantity = 1, size = "") =>
    setCart((c) =>
      c.some((i) => keyOf(i.product.id, i.size) === keyOf(product.id, size))
        ? c.map((i) => (keyOf(i.product.id, i.size) === keyOf(product.id, size) ? { ...i, quantity: Math.min(99, i.quantity + quantity) } : i))
        : [...c, { product, quantity, size }],
    );
  const setQty = (id, size, quantity) =>
    setCart((c) =>
      quantity < 1
        ? c.filter((i) => keyOf(i.product.id, i.size) !== keyOf(id, size))
        : c.map((i) => (keyOf(i.product.id, i.size) === keyOf(id, size) ? { ...i, quantity: Math.min(99, quantity) } : i)),
    );
  const clearCart = () => setCart([]);

  return (
    <Ctx.Provider
      value={{
        user,
        isAdmin: user?.role === "admin",
        login: (b) => auth("/auth/login", b),
        register: (b) => auth("/auth/register", b),
        logout,
        cart,
        addToCart,
        keyOf,
        setQty,
        clearCart,
        count: cart.reduce((s, i) => s + i.quantity, 0),
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
