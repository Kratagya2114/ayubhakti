"use client";

/*
 * Store state: cart, wishlist, coupon, accounts, orders, toasts and UI panels.
 *
 * NOTE: accounts, carts and orders are stored in the visitor's browser
 * (localStorage, same keys as the original site) so the store works without a
 * server. Before going live, connect a real backend + payment gateway (see README).
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { byId, variants } from "@/lib/utils";

// The wishlist saves a product, not a size: every variant is stored as its first one.
const wishId = (id) => (byId(id) ? variants(byId(id))[0].id : id);

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

const read = (k, d) => {
  try {
    const v = JSON.parse(localStorage.getItem(k));
    return v ?? d;
  } catch {
    return d;
  }
};
const write = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {
    /* storage unavailable */
  }
};

async function hashPw(pw, salt) {
  const data = new TextEncoder().encode(salt + ":" + pw);
  if (window.crypto?.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", data);
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  let h = 0;
  for (const b of data) h = (h * 31 + b) | 0;
  return "f" + h;
}

function loadAll() {
  return {
    cart: read("ayu_cart", []).filter((i) => byId(i.id)),
    wish: [...new Set(read("ayu_wish", []).filter((id) => byId(id)).map(wishId))],
    coupon: read("ayu_coupon", ""),
    session: read("ayu_session", null),
    users: read("ayu_users", {}),
    orders: read("ayu_orders", []),
  };
}

const EMPTY = { cart: [], wish: [], coupon: "", session: null, users: {}, orders: [] };

export function StoreProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [data, setData] = useState(EMPTY);
  const [toasts, setToasts] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const toastId = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    setData(loadAll());
    setReady(true);
    const onStorage = () => setData(loadAll());
    const onKey = (e) => {
      if (e.key === "Escape") {
        setCartOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("storage", onStorage);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Close panels whenever the page changes.
  useEffect(() => {
    setCartOpen(false);
    setNavOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  /** Updates one slice of state and persists it. */
  const update = useCallback((key, storageKey, fn) => {
    setData((d) => {
      const next = typeof fn === "function" ? fn(d[key]) : fn;
      write(storageKey, next);
      return { ...d, [key]: next };
    });
  }, []);

  const toast = useCallback((msg, type = "") => {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  const api = useMemo(() => {
    const user = data.session ? data.users[data.session] || null : null;
    return {
      ready,
      ...data,
      user,
      toasts,
      cartCount: data.cart.reduce((n, i) => n + i.qty, 0),
      myOrders: user ? data.orders.filter((o) => o.email === user.email).reverse() : [],

      toast,
      cartOpen, setCartOpen,
      searchOpen, setSearchOpen,
      navOpen, setNavOpen,

      addToCart(id, qty = 1) {
        update("cart", "ayu_cart", (items) => {
          const it = items.find((i) => i.id === id);
          return it
            ? items.map((i) => (i.id === id ? { ...i, qty: Math.min(i.qty + qty, 20) } : i))
            : [...items, { id, qty }];
        });
      },
      setQty(id, qty) {
        update("cart", "ayu_cart", (items) =>
          items.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, 20) } : i)).filter((i) => i.qty > 0)
        );
      },
      removeFromCart(id) {
        update("cart", "ayu_cart", (items) => items.filter((i) => i.id !== id));
      },
      clearCart() {
        update("cart", "ayu_cart", []);
      },
      isWished: (id) => data.wish.includes(wishId(id)),
      toggleWish(anyId) {
        const id = wishId(anyId);
        const on = !data.wish.includes(id);
        update("wish", "ayu_wish", (w) => (on ? [...w, id] : w.filter((x) => wishId(x) !== id)));
        return on;
      },
      setCoupon(code) {
        update("coupon", "ayu_coupon", code);
      },

      async register(name, email, pw) {
        const users = read("ayu_users", {});
        if (users[email]) throw new Error("An account with this email already exists. Please sign in.");
        const salt = Math.random().toString(36).slice(2);
        const next = { ...users, [email]: { name, email, salt, hash: await hashPw(pw, salt) } };
        update("users", "ayu_users", next);
        update("session", "ayu_session", email);
      },
      async login(email, pw) {
        const u = read("ayu_users", {})[email];
        if (!u || u.hash !== (await hashPw(pw, u.salt))) throw new Error("Email or password is incorrect.");
        update("session", "ayu_session", email);
      },
      logout() {
        update("session", "ayu_session", null);
      },
      addOrder(order) {
        update("orders", "ayu_orders", (o) => [...o, order]);
      },
      getOrder: (id) => data.orders.find((o) => o.id === id),
    };
  }, [ready, data, toasts, toast, cartOpen, searchOpen, navOpen, update]);

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}
