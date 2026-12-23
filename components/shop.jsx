"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { D, ING, S, byId, inr, off, priceLabel, stars, variants } from "@/lib/utils";
import { narrator } from "@/lib/narrator";
import { useStore } from "./StoreProvider";
import { LeafBadge, ProductArt } from "./art";
import { ChevIcon, HeartIcon, SealIcon } from "./icons";
import { NarratorControls, Sentences } from "./narration";

export function WishButton({ id, name, className = "wish-btn", style }) {
  const st = useStore();
  const on = st.isWished(id);
  return (
    <button
      type="button"
      className={`${className}${on ? " on" : ""}`}
      style={style}
      aria-label={name ? `Save ${name} to wishlist` : "Save to wishlist"}
      aria-pressed={on}
      onClick={() => st.toast(st.toggleWish(id) ? "Saved to your wishlist" : "Removed from wishlist")}
    >
      <HeartIcon />
    </button>
  );
}

export function useAddToCart() {
  const st = useStore();
  return (id, qty = 1) => {
    st.addToCart(id, qty);
    st.toast(`${byId(id).name} added to cart`);
    st.setCartOpen(true);
  };
}

export function ProductCard({ p }) {
  const add = useAddToCart();
  const o = off(p);
  const vs = variants(p);
  const name = p.group || p.name;
  return (
    <article className="card reveal">
      <WishButton id={p.id} name={name} />
      <Link href={`/product/${p.slug}`} className="card-art" aria-label={name}>
        <span className="card-tag">{p.featured ? "Bestseller" : p.category}</span>
        {o > 0 && <span className="card-off">−{o}%</span>}
        <ProductArt p={p} />
      </Link>
      <div className="card-body">
        <span className="card-sk">{vs.length > 1 ? vs.map((v) => v.option || v.size).join(" · ") : p.sanskritName || p.size}</span>
        <h3><Link href={`/product/${p.slug}`}>{name}</Link></h3>
        {p.rating && <div className="stars">{stars(p.rating)}<small>{p.rating} ({p.reviews})</small></div>}
        <p className="card-short">{p.short}</p>
        <div className="card-foot">
          <div className="price"><b>{priceLabel(p)}</b>{o > 0 && <s>{inr(p.mrp)}</s>}</div>
          {vs.length > 1 ? (
            <Link className="btn btn-primary btn-sm" href={`/product/${p.slug}`}>Choose {(p.optionType || "Size").toLowerCase()}</Link>
          ) : (
            <button className="btn btn-primary btn-sm" onClick={() => add(p.id)}>Add to cart</button>
          )}
        </div>
      </div>
    </article>
  );
}

export const ProductGrid = ({ products }) => (
  <div className="grid">
    {products.map((p) => <ProductCard key={p.id} p={p} />)}
  </div>
);

export function CartLine({ item }) {
  const st = useStore();
  const p = byId(item.id);
  return (
    <div className="line-item">
      <Link className="li-art" href={`/product/${p.slug}`}><ProductArt p={p} className="" /></Link>
      <div>
        <h4><Link href={`/product/${p.slug}`}>{p.name}</Link></h4>
        <small>{p.size}</small>
        <div className="qty sm">
          <button aria-label="Decrease" onClick={() => st.setQty(p.id, item.qty - 1)}>−</button>
          <span>{item.qty}</span>
          <button aria-label="Increase" onClick={() => st.setQty(p.id, item.qty + 1)}>+</button>
        </div>
      </div>
      <div className="li-right">
        <b>{inr(p.price * item.qty)}</b>
        <button className="remove" onClick={() => st.removeFromCart(p.id)}>Remove</button>
      </div>
    </div>
  );
}

export function FreeShipBar({ sub }) {
  const left = S.freeShippingAbove - sub;
  const pct = Math.min(100, (sub / S.freeShippingAbove) * 100);
  return (
    <div className="free-ship">
      {left > 0 ? <>Add <b>{inr(left)}</b> more for free shipping</> : <>🎉 You&apos;ve unlocked <b>free shipping</b></>}
      <div className="bar"><i style={{ width: pct + "%" }} /></div>
    </div>
  );
}

export function SummaryRows({ t, withTotal = true }) {
  return (
    <>
      <div className="sum-row"><span>MRP total</span><span><s>{inr(t.mrp)}</s></span></div>
      <div className="sum-row"><span>Subtotal</span><b>{inr(t.sub)}</b></div>
      {t.disc > 0 && (
        <div className="sum-row">
          <span>Coupon {t.coupon} ({Math.round(t.rate * 100)}%)</span>
          <span className="green">−{inr(t.disc)}</span>
        </div>
      )}
      <div className="sum-row">
        <span>Shipping</span>
        <span>{t.shipping ? inr(t.shipping) : <span className="green">Free</span>}</span>
      </div>
      {t.cod > 0 && <div className="sum-row"><span>Cash on delivery fee</span><span>{inr(t.cod)}</span></div>}
      {withTotal && <div className="sum-row total"><span>Total</span><span>{inr(t.total)}</span></div>}
      <div className="sum-row"><span /><span className="green">You save {inr(t.mrp - t.total + t.shipping + t.cod)}</span></div>
    </>
  );
}

/** Quantity, add to cart, buy now and wishlist on the product page. */
export function BuyBox({ p }) {
  const [qty, setQty] = useState(1);
  const st = useStore();
  const add = useAddToCart();
  const router = useRouter();
  return (
    <>
      <div className="pd-buy">
        <div className="qty">
          <button aria-label="Decrease" onClick={() => setQty((q) => Math.max(q - 1, 1))}>−</button>
          <span>{qty}</span>
          <button aria-label="Increase" onClick={() => setQty((q) => Math.min(q + 1, 20))}>+</button>
        </div>
        <button className="btn btn-primary" onClick={() => add(p.id, qty)}>Add to cart</button>
        <button
          className="btn btn-gold"
          onClick={() => {
            st.addToCart(p.id, qty);
            router.push("/checkout");
          }}
        >
          Buy now
        </button>
        <WishButton id={p.id} className="icon-btn wish-btn" style={{ position: "static" }} />
      </div>
      {p.stock < 25 && <p className="stock-low">Only {p.stock} left in this batch</p>}
    </>
  );
}

export function Coa({ code, b }) {
  if (!b)
    return (
      <div className="coa-fail">
        <b>We couldn&apos;t find batch “{code}”.</b>
        <br />
        Please check the code printed near the expiry date. If it still doesn&apos;t match, the product may not be
        genuine. Write to {S.email} and we&apos;ll investigate.
      </div>
    );
  const p = byId(b.productId);
  return (
    <div className="coa">
      <div className="coa-head">
        <SealIcon />
        <div><b>Genuine Ayubhakti product · All tests passed</b><br /><span>{p.name} · Batch {code}</span></div>
      </div>
      <div className="coa-meta">
        <div><span>Manufactured</span>{b.manufactured}</div>
        <div><span>Best before</span>{b.expiry}</div>
        <div><span>Tested by</span>{b.lab}</div>
        <div><span>Approved by</span>{b.approvedBy}</div>
        <div style={{ gridColumn: "1/-1" }}><span>Herb origins</span>{b.harvest.join(" · ")}</div>
      </div>
      <table className="tbl">
        <thead><tr><th>Test</th><th>Permissible limit</th><th>Result</th><th /></tr></thead>
        <tbody>
          {b.results.map(([t, l, r]) => (
            <tr key={t}><td>{t}</td><td>{l}</td><td>{r}</td><td className="pass">✓ Pass</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function VerifyBox({ initialCode = "" }) {
  const [code, setCode] = useState(initialCode);
  const [checked, setChecked] = useState(initialCode || null);
  const verify = (c) => {
    const v = c.trim().toUpperCase();
    setCode(v);
    setChecked(v);
  };
  const hints = Object.keys(D.batches).slice(0, 4);
  return (
    <div className="verify-box">
      <h3>
        <SealIcon style={{ width: 28, display: "inline", verticalAlign: -6, color: "var(--ok)" }} /> Verify your bottle
      </h3>
      <p>
        Every Ayubhakti pack carries a batch code. Enter it to see the full laboratory certificate for the exact jar in
        your hands: heavy metals, microbial purity, herb origins and the vaidya who approved it.
      </p>
      <form
        className="verify-form"
        onSubmit={(e) => {
          e.preventDefault();
          verify(code);
        }}
      >
        <input name="code" placeholder="e.g. AYB-TRI-2609" value={code} onChange={(e) => setCode(e.target.value)} aria-label="Batch code" required />
        <button className="btn btn-primary">Verify batch</button>
      </form>
      <p className="hint">
        Try a demo code:{" "}
        {hints.map((c) => (
          <span key={c}>
            <code role="button" tabIndex={0} onClick={() => verify(c)} onKeyDown={(e) => e.key === "Enter" && verify(c)}>{c}</code>{" "}
          </span>
        ))}
      </p>
      <div>{checked && <Coa code={checked} b={D.batches[checked]} />}</div>
    </div>
  );
}

/** Expandable herb panels with history narration, used on product pages. */
export function IngredientList({ ingredients }) {
  const [open, setOpen] = useState(() => new Set([0]));
  const toggle = (i) => {
    const next = new Set(open);
    if (next.has(i)) {
      next.delete(i);
      narrator.stop();
    } else next.add(i);
    setOpen(next);
  };
  return (
    <div className="ing-list">
      {ingredients.map(([id, amount], i) => {
        const g = ING[id];
        const hid = `hist-${id}-${i}`;
        const isOpen = open.has(i);
        return (
          <div key={hid} className={`ing${isOpen ? " open" : ""}`}>
            <button className="ing-head" aria-expanded={isOpen} onClick={() => toggle(i)}>
              <LeafBadge id={id} />
              <div>
                <h3>{g.name}<span className="deva">{g.sanskrit}</span></h3>
                <small>{g.latin} · {g.part}</small>
              </div>
              {amount && <span className="ing-amt">{amount}</span>}
              <span className="ing-chev"><ChevIcon /></span>
            </button>
            <div className="ing-body">
              <NarratorControls targetId={hid} label="Listen to its history" />
              <div className="props">
                <div className="prop"><span>Rasa · Taste</span><b>{g.rasa}</b></div>
                <div className="prop"><span>Virya · Potency</span><b>{g.virya}</b></div>
                <div className="prop"><span>Vipaka</span><b>{g.vipaka}</b></div>
                <div className="prop"><span>Dosha</span><b>{g.dosha}</b></div>
              </div>
              <div className="hist" id={hid}>
                {g.history.map((p, k) => <p key={k}><Sentences text={p} /></p>)}
              </div>
              <ul className="mini-tl">
                {g.timeline.map(([e, t]) => <li key={e + t}><b>{e}</b>{t}</li>)}
              </ul>
              <p style={{ marginTop: 14, fontSize: ".88rem" }}>
                <b>Sourced from:</b> {g.region} · <Link className="link" href={`/herbs/${id}`}>Full herb profile</Link>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
