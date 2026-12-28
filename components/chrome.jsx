"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { api } from "@/lib/api";
import { ING, S, inr, onePerGroup, priceLabel, productHaystack } from "@/lib/utils";
import { useStore } from "./StoreProvider";
import { LeafBadge, ProductArt } from "./art";
import { CartIcon, CloseIcon, HeartIcon, LeafIcon, MenuIcon, SearchIcon, UserIcon } from "./icons";
import { CartLine, FreeShipBar } from "./shop";

const NAV = [
  ["/shop", "Shop"],
  ["/herbs", "Herbs"],
  ["/heritage", "Heritage"],
];

export const Logo = () => <img src="/logo.svg" alt="Aayu Bhakti" width={381} height={309} />;

export function Header() {
  const st = useStore();
  const router = useRouter();
  const path = usePathname();
  const wishN = st.wish.length;
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label="Ayubhakti home">
          <Logo />
        </Link>
        <nav className={`nav${st.navOpen ? " open" : ""}`} aria-label="Main">
          {NAV.map(([href, label]) => (
            <Link key={href} href={href} className={path.startsWith(href) ? "active" : undefined}>
              {label}
            </Link>
          ))}
          <Link href="/wishlist" className="show-xs">Wishlist</Link>
          {st.user?.role === "admin" && <Link href="/admin" className={path.startsWith("/admin") ? "active" : undefined}>Admin</Link>}
        </nav>
        <div className="header-actions">
          <button className="icon-btn" aria-label="Search" onClick={() => st.setSearchOpen(true)}>
            <SearchIcon />
          </button>
          <Link className="icon-btn hide-xs" href="/wishlist" aria-label="Wishlist">
            <HeartIcon />
            <span className="badge" data-n={wishN}>{wishN}</span>
          </Link>
          <button className="icon-btn" aria-label="Account" onClick={() => router.push(st.user ? "/account" : "/login")}>
            <UserIcon />
          </button>
          <button className="icon-btn" aria-label="Cart" onClick={() => st.setCartOpen(true)}>
            <CartIcon />
            <span className="badge" data-n={st.cartCount}>{st.cartCount}</span>
          </button>
          <button className="icon-btn menu-btn" aria-label="Menu" onClick={() => st.setNavOpen(!st.navOpen)}>
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>
  );
}

export function NewsletterForm() {
  const { toast } = useStore();
  return (
    <form
      style={{ display: "flex", gap: 8, marginBottom: 16 }}
      onSubmit={async (e) => {
        e.preventDefault();
        const f = e.currentTarget;
        try {
          await api("/newsletter", { method: "POST", body: { email: f.email.value } });
          toast("Thank you! Seasonal wisdom will arrive in your inbox.");
          f.reset();
        } catch (ex) {
          toast(ex.message, "err");
        }
      }}
    >
      <input className="input" name="email" type="email" required placeholder="Your email" aria-label="Email for newsletter" />
      <button className="btn btn-gold btn-sm">Join</button>
    </form>
  );
}

export function CartDrawer() {
  const st = useStore();
  const close = () => st.setCartOpen(false);
  const t = st.totals();
  return (
    <>
      <div className={`overlay${st.cartOpen ? " show" : ""}`} onClick={close} />
      <aside className={`drawer${st.cartOpen ? " show" : ""}`} aria-label="Cart" aria-hidden={!st.cartOpen}>
        <div className="drawer-head">
          <h3>Your cart</h3>
          <button className="icon-btn" aria-label="Close cart" onClick={close}>
            <CloseIcon />
          </button>
        </div>
        <div className="drawer-body">
          {st.cart.length ? (
            st.cart.map((i) => <CartLine key={i.id} item={i} />)
          ) : (
            <div className="empty">
              <LeafIcon />
              <p>Your cart is waiting to be filled with ancient goodness.</p>
              <Link className="btn btn-ghost btn-sm" href="/shop" onClick={close}>Explore the collection</Link>
            </div>
          )}
        </div>
        <div className="drawer-foot">
          {st.cart.length > 0 && (
            <>
              <FreeShipBar sub={t.sub - t.disc} />
              <div className="sum-row"><span>Subtotal</span><b>{inr(t.sub)}</b></div>
              {t.disc > 0 && (
                <div className="sum-row"><span>Coupon {t.coupon}</span><span className="green">−{inr(t.disc)}</span></div>
              )}
              <Link className="btn btn-primary btn-block" href="/checkout" onClick={close}>
                Checkout · {inr(t.sub - t.disc)}
              </Link>
              <Link className="btn btn-ghost btn-block" href="/cart" onClick={close}>View cart</Link>
            </>
          )}
        </div>
      </aside>
    </>
  );
}

export function SearchOverlay() {
  const st = useStore();
  const router = useRouter();
  const [term, setTerm] = useState("");
  const input = useRef(null);

  useEffect(() => {
    if (st.searchOpen) {
      setTerm("");
      const id = setTimeout(() => input.current?.focus(), 50);
      return () => clearTimeout(id);
    }
  }, [st.searchOpen]);

  const t = term.trim().toLowerCase();
  const ps = t ? onePerGroup(st.products.filter((p) => productHaystack(p).includes(t))) : [];
  const gs = t
    ? Object.entries(ING).filter(([, g]) => (g.name + " " + g.latin + " " + g.sanskrit).toLowerCase().includes(t))
    : [];
  const close = () => st.setSearchOpen(false);

  return (
    <div className={`search-pop${st.searchOpen ? " show" : ""}`} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="search-panel">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            close();
            router.push("/shop" + (term.trim() ? "?q=" + encodeURIComponent(term.trim()) : ""));
          }}
        >
          <input
            ref={input}
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Search remedies, herbs, concerns…"
            aria-label="Search"
            autoComplete="off"
          />
        </form>
        <div className="search-res">
          {!t && <p>Search remedies, herbs or concerns: try “sleep”, “Triphala” or “cough”.</p>}
          {ps.map((p) => (
            <Link key={p.id} href={`/product/${p.slug}`} onClick={close}>
              <span className="li-art"><ProductArt p={p} className="" /></span>
              <span><b>{p.group || p.name}</b><br /><small>{priceLabel(p, st.products)} · {p.category}</small></span>
            </Link>
          ))}
          {gs.map(([k, g]) => (
            <Link key={k} href={`/herbs/${k}`} onClick={close}>
              <LeafBadge id={k} />
              <span>
                <b>{g.name}</b> <span className="deva" style={{ color: "var(--gold)" }}>{g.sanskrit}</span>
                <br /><small>Herb · {g.latin}</small>
              </span>
            </Link>
          ))}
          {t && !ps.length && !gs.length && <p>Nothing found for “{term}”.</p>}
        </div>
      </div>
    </div>
  );
}

export function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`}>{t.msg}</div>
      ))}
    </div>
  );
}

/** Opening verse screen, shown once per visit. */
export function Intro() {
  const [phase, setPhase] = useState("show"); // show | hiding | gone
  useEffect(() => {
    let seen = false;
    try {
      seen = !!sessionStorage.getItem("ayu_intro");
    } catch { /* ignore */ }
    if (seen) return setPhase("gone");
    const id = setTimeout(() => hide(), 10000); // long enough to read the two-line verse
    return () => clearTimeout(id);
  }, []);
  function hide() {
    setPhase("hiding");
    try {
      sessionStorage.setItem("ayu_intro", "1");
    } catch { /* ignore */ }
    setTimeout(() => setPhase("gone"), 1000);
  }
  if (phase === "gone") return null;
  return (
    <div className={`intro${phase === "hiding" ? " hide" : ""}`} id="intro" role="dialog" aria-label="Welcome to Ayubhakti">
      <div className="intro-inner">
        {/* logo.svg with cream lettering, for the dark screen */}
        <img className="intro-logo" src="/logo-light.svg" alt="Aayu Bhakti" width={381} height={309} />
        <p className="shloka" lang="sa">
          हिताहितं सुखं दुःखं आयुस्तस्य हिताहितं&nbsp;।<br />
          मानं च तच्च यत्रोक्तम् आयुर्वेद स उच्यते&nbsp;॥
        </p>
        <p className="translit">Hitāhitaṃ sukhaṃ duḥkhaṃ āyustasya hitāhitaṃ, mānaṃ ca tacca yatroktam āyurveda sa ucyate</p>
        <p className="meaning">“Ayurveda is the knowledge of what is good and harmful for life, what makes life happy or unhappy, and the measure of life itself.” (Charaka Samhita)</p>
        <div className="brand">AYUBHAKTI</div>
        <button className="btn btn-light enter" onClick={hide}>Enter the store</button>
      </div>
    </div>
  );
}

/** Fades in every `.reveal` element as it scrolls into view, including ones added later. */
export function RevealObserver() {
  const path = usePathname();
  useEffect(() => {
    const all = () => document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) {
      all().forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
      { threshold: 0.12 }
    );
    const scan = () => all().forEach((e) => io.observe(e));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [path]);
  return null;
}

/** Sends old hash links (e.g. /#/product/x from the previous site) to the new URLs. */
export function HashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const h = location.hash;
    if (!h.startsWith("#/")) return;
    const path = h
      .slice(1)
      .replace(/^\/ingredients(?=$|\?)/, "/herbs")
      .replace(/^\/ingredient\//, "/herbs/")
      .replace(/^\/order\//, "/orders/");
    router.replace(path);
  }, [router]);
  return null;
}

export function DemoRibbon() {
  if (!S.demoMode) return null;
  return (
    <div className="demo-ribbon">
      Demo store: products, certificates and licence numbers are placeholders. No real orders or payments are processed.
    </div>
  );
}
