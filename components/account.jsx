"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { inr } from "@/lib/utils";
import { useStore } from "./StoreProvider";
import { Ornament } from "./art";
import { HeartIcon, LeafIcon, LockIcon, ScrollIcon, SealIcon } from "./icons";
import { CartLine, FreeShipBar, ProductGrid, SummaryRows } from "./shop";

/** Only allow same-site paths as post-login destinations. */
export const safeNext = (n, d = "/account") => (typeof n === "string" && /^\/(?!\/)/.test(n) ? n : d);

/** Redirects once the store has loaded from storage; renders nothing until then. */
function useGate(redirectTo) {
  const st = useStore();
  const router = useRouter();
  useEffect(() => {
    if (st.ready && redirectTo) router.replace(redirectTo);
  }, [st.ready, redirectTo, router]);
  return st.ready && !redirectTo;
}

export function NotFoundBlock() {
  return (
    <section className="container">
      <div className="empty" style={{ padding: "120px 20px" }}>
        <ScrollIcon />
        <h2>This page has been lost to time</h2>
        <p>Even ancient manuscripts have missing pages.</p>
        <Link className="btn btn-primary" href="/">Return home</Link>
      </div>
    </section>
  );
}

/* ---------------- cart ---------------- */
export function CartView() {
  const st = useStore();
  const [code, setCode] = useState("");
  useEffect(() => setCode(st.coupon?.code || ""), [st.coupon]);
  if (!st.ready) return null;
  const t = st.totals();

  if (!st.cart.length)
    return (
      <section className="container">
        <div className="empty" style={{ padding: "120px 20px" }}>
          <LeafIcon />
          <h2>Your cart is empty</h2>
          <p>Discover remedies prepared the way the ancient physicians intended.</p>
          <Link className="btn btn-primary" href="/shop">Shop the collection</Link>
        </div>
      </section>
    );

  const apply = async (e) => {
    e.preventDefault();
    if (!code.trim()) return st.clearCoupon();
    try {
      const c = await st.applyCoupon(code.trim());
      st.toast(`Coupon ${c.code} applied`);
    } catch (ex) {
      st.toast(ex.message, "err");
    }
  };

  return (
    <>
      <section className="page-head container"><h1>Your cart</h1></section>
      <section className="container cols">
        <div className="panel">{st.cart.map((i) => <CartLine key={i.id} item={i} />)}</div>
        <aside className="panel summary">
          <h3>Order summary</h3>
          <FreeShipBar sub={t.sub - t.disc} />
          <form className="coupon" onSubmit={apply}>
            <input className="input" name="code" placeholder="Coupon code" value={code} onChange={(e) => setCode(e.target.value)} aria-label="Coupon code" />
            <button className="btn btn-ghost btn-sm">Apply</button>
          </form>
          <p className="hint">Try <b>AYU10</b> for 10% off your first order.</p>
          <SummaryRows t={t} />
          <Link className="btn btn-primary btn-block" style={{ marginTop: 16 }} href="/checkout">Proceed to checkout</Link>
          <div className="secure-note"><LockIcon /><span>Secure checkout · Cash on delivery available</span></div>
        </aside>
      </section>
    </>
  );
}

/* ---------------- checkout ---------------- */
const FIELDS = ["name", "phone", "line", "city", "state", "pin"];

export function CheckoutView() {
  const st = useStore();
  const router = useRouter();
  const placing = useRef(false);
  const [opts, setOpts] = useState({ ship: "standard", payment: "upi" });
  const [bad, setBad] = useState([]);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const { refreshCatalog } = st;
  useEffect(() => {
    refreshCatalog(); // show today's prices and stock before paying
  }, [refreshCatalog]);

  const redirect = placing.current
    ? null
    : !st.user
      ? "/login?next=" + encodeURIComponent("/checkout")
      : !st.cart.length
        ? "/cart"
        : null;
  const show = useGate(redirect);
  // Orders load first because the last delivery address pre-fills the form.
  if (!show || !st.user || (!st.orders && !st.ordersFailed)) return null;

  const u = st.user;
  const last = st.orders?.[0]?.address || {};
  const t = st.totals(opts);

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    const f = e.currentTarget;
    const invalid = FIELDS.filter((k) => !f[k].value.trim() || !f[k].checkValidity());
    setBad(invalid);
    if (invalid.length) {
      setErr("Please complete the highlighted fields (PIN must be 6 digits, mobile 10 digits).");
      f[invalid[0]].focus();
      return;
    }
    const address = Object.fromEntries(FIELDS.map((k) => [k, f[k].value.trim()]));
    setErr("");
    setBusy(true);
    placing.current = true; // the cart empties before the next page opens: don't bounce to /cart
    try {
      const order = await st.placeOrder({ address, ...opts });
      router.push("/orders/" + order.id);
    } catch (ex) {
      placing.current = false;
      setBusy(false);
      setErr(ex.message);
    }
  };

  const field = (k, label, props = {}) => (
    <div className="field">
      <label htmlFor={`c-${k}`}>{label}</label>
      <input
        id={`c-${k}`}
        name={k}
        required
        defaultValue={last[k] ?? (k === "name" ? u.name : "")}
        style={bad.includes(k) ? { borderColor: "var(--danger)" } : undefined}
        {...props}
      />
    </div>
  );

  return (
    <>
      <section className="page-head container" style={{ paddingBottom: 10 }}><h1>Checkout</h1></section>
      <div className="steps container">
        <div data-n="1" className="on">Cart</div>
        <div data-n="2" className="on">Details</div>
        <div data-n="3">Confirmed</div>
      </div>
      <form className="container cols" noValidate onSubmit={submit}>
        <div>
          <div className="panel">
            <h3>Delivery address</h3>
            <div className="form-row">
              {field("name", "Full name", { autoComplete: "name" })}
              {field("phone", "Mobile number", { inputMode: "tel", pattern: "[0-9+ ]{10,14}", autoComplete: "tel" })}
            </div>
            {field("line", "House no., street, area", { autoComplete: "street-address" })}
            <div className="form-row">
              {field("city", "City", { autoComplete: "address-level2" })}
              {field("state", "State", { autoComplete: "address-level1" })}
            </div>
            <div className="form-row">
              {field("pin", "PIN code", { inputMode: "numeric", pattern: "[0-9]{6}", maxLength: 6, autoComplete: "postal-code" })}
              <div className="field"><label>Email</label><input value={u.email} disabled /></div>
            </div>
          </div>
          <div className="panel" style={{ marginTop: 20 }}>
            <h3>Delivery speed</h3>
            <label className="radio-card">
              <input type="radio" name="ship" value="standard" checked={opts.ship === "standard"} onChange={() => setOpts({ ...opts, ship: "standard" })} />
              <span><b>Standard delivery</b><small>4–6 working days</small></span>
              <span className="rc-price">{inr(st.settings.shipping.standard)} / Free over {inr(st.settings.freeShippingAbove)}</span>
            </label>
            <label className="radio-card">
              <input type="radio" name="ship" value="express" checked={opts.ship === "express"} onChange={() => setOpts({ ...opts, ship: "express" })} />
              <span><b>Express delivery</b><small>1–2 working days</small></span>
              <span className="rc-price">{inr(st.settings.shipping.express)}</span>
            </label>
          </div>
          <div className="panel" style={{ marginTop: 20 }}>
            <h3>Payment</h3>
            {[
              ["upi", "UPI", "Google Pay, PhonePe, Paytm, BHIM"],
              ["card", "Card / Net banking", "Visa, Mastercard, RuPay & all major banks"],
              ["cod", "Cash on delivery", "Pay when your order arrives"],
            ].map(([v, title, sub]) => (
              <label key={v} className="radio-card">
                <input type="radio" name="payment" value={v} checked={opts.payment === v} onChange={() => setOpts({ ...opts, payment: v })} />
                <span><b>{title}</b><small>{sub}</small></span>
                {v === "cod" && <span className="rc-price">+{inr(st.settings.codFee)}</span>}
              </label>
            ))}
            <div className="secure-note">
              <LockIcon />
              <span>
                Online payment isn&apos;t available yet: UPI and card orders are saved as payment pending and nothing is
                charged. Choose cash on delivery to confirm your order now.
              </span>
            </div>
          </div>
        </div>
        <aside className="panel summary">
          <h3>Your order</h3>
          {st.cart.map((i) => {
            const p = i.product;
            return (
              <div key={i.id} className="sum-row"><span>{p.name} × {i.qty}</span><span>{inr(p.price * i.qty)}</span></div>
            );
          })}
          <hr style={{ border: 0, borderTop: "1px solid var(--line)" }} />
          <SummaryRows t={t} />
          <p className="form-error">{err}</p>
          <button className="btn btn-primary btn-block" disabled={busy}>{busy ? "Placing your order…" : "Place order"}</button>
        </aside>
      </form>
    </>
  );
}

/* ---------------- login / register ---------------- */
export function AuthView({ mode, next: rawNext }) {
  const st = useStore();
  const router = useRouter();
  const next = safeNext(rawNext);
  const done = useRef(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const reg = mode === "register";
  const show = useGate(st.user && !done.current ? next : null);
  if (!show && !done.current) return null;

  const submit = async (e) => {
    e.preventDefault();
    if (busy) return;
    const f = e.currentTarget;
    const email = f.email.value.trim().toLowerCase();
    const pw = f.pw.value;
    try {
      if (reg) {
        const name = f.name.value.trim();
        if (name.length < 2) return setErr("Please enter your full name.");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setErr("Please enter a valid email address.");
        if (pw.length < 8) return setErr("Password must be at least 8 characters.");
        if (pw !== f.pw2.value) return setErr("Passwords do not match.");
        done.current = true;
        setBusy(true);
        await st.register(name, email, pw);
        st.toast(`Welcome to Ayubhakti, ${name.split(" ")[0]}!`);
      } else {
        if (!email || !pw) return setErr("Please enter your email and password.");
        done.current = true;
        setBusy(true);
        await st.login(email, pw);
        st.toast("Welcome back!");
      }
      router.push(next);
    } catch (ex) {
      done.current = false;
      setBusy(false);
      setErr(ex.message);
    }
  };

  const alt = `/${reg ? "login" : "register"}?next=${encodeURIComponent(next)}`;
  return (
    <section className="container auth-wrap">
      <div className="auth-card">
        <Ornament />
        <h1>{reg ? "Join the family" : "Welcome back"}</h1>
        <p className="auth-sub">
          {reg ? "Create your Ayubhakti account to track orders and save favourites." : "Sign in to continue your journey."}
        </p>
        <form noValidate onSubmit={submit}>
          {reg && (
            <div className="field"><label htmlFor="a-name">Full name</label><input id="a-name" name="name" required autoComplete="name" /></div>
          )}
          <div className="field"><label htmlFor="a-email">Email</label><input id="a-email" name="email" type="email" required autoComplete="email" /></div>
          <div className="field">
            <label htmlFor="a-pw">Password</label>
            <input id="a-pw" name="pw" type="password" required minLength={8} autoComplete={reg ? "new-password" : "current-password"} />
          </div>
          {reg && (
            <div className="field"><label htmlFor="a-pw2">Confirm password</label><input id="a-pw2" name="pw2" type="password" required autoComplete="new-password" /></div>
          )}
          <p className="form-error">{err}</p>
          <button className="btn btn-primary btn-block" disabled={busy}>{reg ? "Create account" : "Sign in"}</button>
        </form>
        <p className="auth-alt">
          {reg ? "Already have an account? " : "New to Ayubhakti? "}
          <Link className="link" href={alt}>{reg ? "Sign in" : "Create an account"}</Link>
        </p>
      </div>
    </section>
  );
}

/* ---------------- account ---------------- */
export function AccountView() {
  const st = useStore();
  const router = useRouter();
  const leaving = useRef(false);
  const show = useGate(!st.user && !leaving.current ? "/login?next=/account" : null);
  if (!show || !st.user) return null;
  const u = st.user;
  const fmt = (d) => new Date(d).toLocaleDateString("en-IN", { dateStyle: "medium" });

  return (
    <>
      <section className="page-head container">
        <span className="eyebrow">My account</span>
        <h1>Namaste, {u.name.split(" ")[0]}</h1>
        <p>{u.email}</p>
      </section>
      <section className="container cols">
        <div>
          <h3>Your orders</h3>
          {!st.orders ? (
            <div className="panel empty">
              <p>{st.ordersFailed ? "We couldn't load your orders." : "Loading your orders…"}</p>
              {st.ordersFailed && <button className="btn btn-primary btn-sm" onClick={st.loadOrders}>Try again</button>}
            </div>
          ) : st.orders.length ? (
            st.orders.map((o) => (
              <div key={o.id} className="order-card">
                <div className="oc-head">
                  <div>
                    <b>Order {o.id}</b><br />
                    <small style={{ color: "var(--muted)" }}>
                      {fmt(o.date)} · {o.items.reduce((n, i) => n + i.qty, 0)} items
                    </small>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span className="status">{o.status}</span><br />
                    <b>{inr(o.totals.total)}</b>
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: ".9rem" }}>{o.items.map((i) => i.name).join(", ")}</p>
                <p style={{ margin: "10px 0 0" }}><Link className="link" href={`/orders/${o.id}`}>View details</Link></p>
              </div>
            ))
          ) : (
            <div className="panel empty">
              <p>No orders yet.</p>
              <Link className="btn btn-primary btn-sm" href="/shop">Start shopping</Link>
            </div>
          )}
        </div>
        <aside className="panel summary">
          <h3>Quick links</h3>
          <p><Link className="link" href="/wishlist">My wishlist ({st.wish.length})</Link></p>
          <button
            className="btn btn-ghost btn-block"
            onClick={() => {
              leaving.current = true;
              st.logout();
              st.toast("You have been signed out");
              router.push("/");
            }}
          >
            Sign out
          </button>
        </aside>
      </section>
    </>
  );
}

/* ---------------- order confirmation ---------------- */
export function OrderView({ id }) {
  const st = useStore();
  if (!st.ready) return null;
  if (st.user && !st.orders)
    return (
      <section className="container">
        <div className="empty" style={{ padding: "120px 20px" }}>
          <p>{st.ordersFailed ? "We couldn't load your order." : "Loading your order…"}</p>
          {st.ordersFailed && <button className="btn btn-primary" onClick={st.loadOrders}>Try again</button>}
        </div>
      </section>
    );
  const o = st.user && st.orders.find((x) => x.id === id);
  if (!o) return <NotFoundBlock />;
  const eta = new Date(new Date(o.date).getTime() + (o.ship === "express" ? 2 : 6) * 864e5).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const pay = { upi: "UPI", card: "Card / Net banking", cod: "Cash on delivery" }[o.payment];
  const a = o.address;
  return (
    <>
      <div className="steps container" style={{ marginTop: 40 }}>
        <div data-n="1" className="on">Cart</div>
        <div data-n="2" className="on">Details</div>
        <div data-n="3" className="on">{o.paymentPending ? "Saved" : "Confirmed"}</div>
      </div>
      <section className="container" style={{ maxWidth: 760, paddingBottom: 90, textAlign: "center" }}>
        <div className="success-seal"><SealIcon /></div>
        <h1>Dhanyavad, {a.name.split(" ")[0]}!</h1>
        <p style={{ color: "var(--ink-soft)" }}>
          {o.paymentPending ? (
            <>Your order <b>{o.id}</b> is saved, but not confirmed yet: online payment isn&apos;t available, so nothing has been charged.</>
          ) : (
            <>Your order <b>{o.id}</b> is {o.status.toLowerCase()}. Expected delivery by <b>{eta}</b>.</>
          )}
        </p>
        <div className="panel" style={{ textAlign: "left", marginTop: 30 }}>
          <h3>Items</h3>
          {o.items.map((i) => (
            <div key={i.name} className="sum-row" style={{ padding: "10px 0", borderBottom: "1px solid var(--line)" }}>
              <span>
                {i.name} × {i.qty}
              </span>
              <b>{inr(i.price * i.qty)}</b>
            </div>
          ))}
          <div style={{ marginTop: 14 }}><SummaryRows t={o.totals} /></div>
          <div className="two-col" style={{ marginTop: 20, gap: 16 }}>
            <div>
              <b>Deliver to</b><br />
              <small>{a.name}, {a.line}, {a.city}, {a.state} – {a.pin}<br />{a.phone}</small>
            </div>
            <div>
              <b>Payment</b><br />
              <small>{pay}{o.paymentPending ? " (pending, not charged)" : ""}</small>
            </div>
          </div>
        </div>
        <p style={{ marginTop: 30, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>
          <Link className="btn btn-primary" href="/shop">Continue shopping</Link>
          <Link className="btn btn-ghost" href="/account">My orders</Link>
        </p>
      </section>
    </>
  );
}

/* ---------------- wishlist ---------------- */
export function WishlistView() {
  const st = useStore();
  if (!st.ready) return null;
  const ps = st.wish.map(st.byId);
  return (
    <>
      <section className="page-head container">
        <span className="eyebrow">Saved for later</span>
        <h1>Your wishlist</h1>
      </section>
      <section className="container" style={{ paddingBottom: 90 }}>
        {ps.length ? (
          <ProductGrid products={ps} />
        ) : (
          <div className="empty">
            <HeartIcon />
            <p>Tap the heart on any remedy to save it here.</p>
            <Link className="btn btn-primary" href="/shop">Browse remedies</Link>
          </div>
        )}
      </section>
    </>
  );
}
