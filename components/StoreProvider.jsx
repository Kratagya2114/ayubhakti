"use client";

/*
 * Store state: catalogue, cart, wishlist, coupon, account, orders, toasts and UI panels.
 *
 * The backend owns products, prices, accounts, orders and signed-in wishlists. The browser
 * (localStorage) keeps the cart, the applied coupon, a guest's wishlist and the sign-in token.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { api } from "@/lib/api";
import { totals, variants } from "@/lib/utils";

const MAX_QTY = 20;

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

const KEYS = { cart: "ayu_cart", wish: "ayu_wish", coupon: "ayu_coupon", session: "ayu_session" };
const EMPTY = { cart: [], wish: [], coupon: null, session: null };

// The shape checks drop data left behind by the older browser-only version of the site.
function loadAll() {
  const cart = read(KEYS.cart, []);
  const wish = read(KEYS.wish, []);
  const coupon = read(KEYS.coupon, null);
  const session = read(KEYS.session, null);
  return {
    cart: Array.isArray(cart) ? cart.filter((i) => i?.id && i.qty > 0) : [],
    wish: Array.isArray(wish) ? wish : [],
    coupon: coupon?.code ? coupon : null,
    session: session?.token && session.user ? session : null,
  };
}

const newRef = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");

export function StoreProvider({ catalog: initialCatalog, children }) {
  const [catalog, setCatalog] = useState(initialCatalog);
  const [ready, setReady] = useState(false);
  const [data, setData] = useState(EMPTY);
  const [orders, setOrders] = useState(null); // null until loaded
  const [ordersFailed, setOrdersFailed] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const toastId = useRef(0);
  const wishVersion = useRef(0); // lets a slow wishlist response be ignored once the visitor has tapped again
  const wishQueue = useRef(Promise.resolve()); // sends wishlist changes one at a time, in the order they were tapped
  const attempt = useRef({}); // the order being placed, so a retry reuses its reference
  const pathname = usePathname();
  const token = data.session?.token;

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
  const update = useCallback((key, fn) => {
    setData((d) => {
      const next = typeof fn === "function" ? fn(d[key]) : fn;
      write(KEYS[key], next);
      return { ...d, [key]: next };
    });
  }, []);

  const toast = useCallback((msg, type = "") => {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2800);
  }, []);

  const signOut = useCallback(() => {
    wishVersion.current++;
    update("session", null);
    update("wish", []); // it belongs to the account, not to the next person on this device
  }, [update]);

  /** Runs a signed-in request; an expired or revoked sign-in signs the visitor out. */
  const authed = useCallback(
    async (path, options) => {
      try {
        return await api(path, { ...options, token });
      } catch (ex) {
        if (ex.status === 401) {
          signOut();
          toast("Please sign in again.", "err");
        }
        throw ex;
      }
    },
    [token, signOut, toast]
  );

  /** Fetches current prices, stock and charges, and re-checks the applied coupon. */
  const refreshCatalog = useCallback(async () => {
    const code = read(KEYS.coupon, null)?.code;
    await Promise.all([
      api("/products").then(setCatalog, () => {}), // keep what we have; the backend re-checks every order anyway
      code &&
        api("/coupons/" + encodeURIComponent(code)).then(
          (c) => update("coupon", (now) => (now?.code === code ? c : now)),
          (ex) => ex.status === 404 && update("coupon", (now) => (now?.code === code ? null : now))
        ),
    ]);
  }, [update]);

  useEffect(() => {
    refreshCatalog();
  }, [refreshCatalog]);

  const loadOrders = useCallback(async () => {
    setOrdersFailed(false);
    try {
      setOrders((await authed("/orders")).orders);
    } catch {
      setOrdersFailed(true);
    }
  }, [authed]);

  // On sign-in and on every visit while signed in, load what belongs to the account.
  useEffect(() => {
    setOrders(null);
    if (!token) return;
    let stale = false;
    const version = wishVersion.current;
    loadOrders();
    authed("/wishlist").then(
      (r) => !stale && version === wishVersion.current && update("wish", r.productIds),
      () => {}
    );
    return () => {
      stale = true;
    };
  }, [token, authed, loadOrders, update]);

  const store = useMemo(() => {
    const { products, settings } = catalog;
    const byId = (id) => products.find((p) => p.id === id);
    // The wishlist saves a product, not a size: every variant counts as its first one.
    const wishId = (id) => (byId(id) ? variants(byId(id), products)[0].id : id);
    const cart = data.cart.map((i) => ({ ...i, product: byId(i.id) })).filter((i) => i.product);
    const wish = [...new Set(data.wish.filter(byId).map(wishId))];
    const maxQty = (id) => Math.min(byId(id)?.stock ?? 0, MAX_QTY);

    /** Saves the session, first moving a guest's saved items into the account. */
    const signIn = async (path, body) => {
      const session = await api(path, { method: "POST", body });
      if (wish.length) {
        await api("/wishlist", { method: "POST", token: session.token, body: { productIds: wish } }).catch(() => {});
      }
      update("session", session);
    };

    return {
      ready,
      products,
      settings,
      byId,
      cart,
      wish,
      coupon: data.coupon,
      user: data.session?.user || null,
      orders,
      ordersFailed,
      loadOrders,
      refreshCatalog,
      authed, // signed-in calls to the backend (used by the admin page)
      toasts,
      cartCount: cart.reduce((n, i) => n + i.qty, 0),
      totals: (opts) => totals(cart, data.coupon, settings, opts),

      toast,
      cartOpen, setCartOpen,
      searchOpen, setSearchOpen,
      navOpen, setNavOpen,

      maxQty,
      /** Returns false when the cart already holds all we can sell. */
      addToCart(id, qty = 1) {
        const have = cart.find((i) => i.id === id)?.qty || 0;
        if (have >= maxQty(id)) return false;
        update("cart", (items) => {
          const it = items.find((i) => i.id === id);
          const next = Math.min((it?.qty || 0) + qty, maxQty(id));
          return it ? items.map((i) => (i.id === id ? { ...i, qty: next } : i)) : [...items, { id, qty: next }];
        });
        return true;
      },
      setQty(id, qty) {
        update("cart", (items) =>
          items.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, Math.max(maxQty(id), 1)) } : i)).filter((i) => i.qty > 0)
        );
      },
      removeFromCart(id) {
        update("cart", (items) => items.filter((i) => i.id !== id));
      },

      isWished: (id) => wish.includes(wishId(id)),
      toggleWish(anyId) {
        const id = wishId(anyId);
        const on = !wish.includes(id);
        const same = data.wish.filter((x) => wishId(x) === id);
        const add = (w) => [...w.filter((x) => wishId(x) !== id), id];
        const drop = (w) => w.filter((x) => wishId(x) !== id);
        update("wish", on ? add : drop);
        if (token) {
          const version = ++wishVersion.current;
          const send = () =>
            on
              ? authed("/wishlist", { method: "POST", body: { productIds: [id] } })
              : Promise.all(same.map((x) => authed("/wishlist/" + x, { method: "DELETE" })));
          wishQueue.current = wishQueue.current.then(send).catch((ex) => {
            if (ex.status === 401 || version !== wishVersion.current) return;
            update("wish", on ? drop : add); // put it back: the account was not changed
            toast("Couldn't update your wishlist. Please try again.", "err");
          });
        }
        return on;
      },

      /** Checks the code with the backend; throws if it isn't valid. */
      async applyCoupon(code) {
        const c = await api("/coupons/" + encodeURIComponent(code));
        update("coupon", c);
        return c;
      },
      clearCoupon() {
        update("coupon", null);
      },

      register: (name, email, password) => signIn("/auth/register", { name, email, password }),
      login: (email, password) => signIn("/auth/login", { email, password }),
      logout: signOut,

      /** Places the order for the current cart, then empties it. Throws with a message to show if it can't. */
      async placeOrder({ address, ship, payment }) {
        const body = {
          items: cart.map(({ id, qty }) => ({ id, qty })),
          address,
          ship,
          payment,
          coupon: data.coupon?.code || null,
          expectedTotal: totals(cart, data.coupon, settings, { ship, payment }).total,
        };
        const key = JSON.stringify(body);
        if (attempt.current.key !== key) attempt.current = { key, ref: newRef() };
        try {
          const { order } = await authed("/orders", { method: "POST", body: { ...body, clientRef: attempt.current.ref } });
          attempt.current = {};
          setOrders((o) => [order, ...(o || []).filter((x) => x.id !== order.id)]);
          update("cart", []);
          update("coupon", null);
          refreshCatalog(); // stock has changed
          return order;
        } catch (ex) {
          if (ex.status === 409) await refreshCatalog();
          throw ex;
        }
      },
    };
  }, [catalog, ready, data, orders, ordersFailed, toasts, token, cartOpen, searchOpen, navOpen, toast, update, authed, signOut, loadOrders, refreshCatalog]);

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}
