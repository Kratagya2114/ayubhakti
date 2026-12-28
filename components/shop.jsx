"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ING, inr, off, priceLabel, stars, variants } from "@/lib/utils";
import { narrator } from "@/lib/narrator";
import { useStore } from "./StoreProvider";
import { LeafBadge, ProductArt } from "./art";
import { ChevIcon, HeartIcon } from "./icons";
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
    const { name } = st.byId(id);
    if (st.addToCart(id, qty)) st.toast(`${name} added to cart`);
    else st.toast(`You already have the most we can sell of ${name}`, "err");
    st.setCartOpen(true);
  };
}

/** The product with its latest price and stock; pages can be up to a minute behind. */
const useLive = (p) => useStore().byId(p.id) || p;

export function ProductCard({ p: listed }) {
  const p = useLive(listed);
  const { products, maxQty } = useStore();
  const add = useAddToCart();
  const o = off(p);
  const vs = variants(p, products);
  const soldOut = maxQty(p.id) < 1;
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
          <div className="price"><b>{priceLabel(p, products)}</b>{o > 0 && <s>{inr(p.mrp)}</s>}</div>
          {vs.length > 1 ? (
            <Link className="btn btn-primary btn-sm" href={`/product/${p.slug}`}>Choose {(p.optionType || "Size").toLowerCase()}</Link>
          ) : (
            <button className="btn btn-primary btn-sm" disabled={soldOut} onClick={() => add(p.id)}>{soldOut ? "Out of stock" : "Add to cart"}</button>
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
  const p = item.product;
  const max = st.maxQty(p.id);
  return (
    <div className="line-item">
      <Link className="li-art" href={`/product/${p.slug}`}><ProductArt p={p} className="" /></Link>
      <div>
        <h4><Link href={`/product/${p.slug}`}>{p.name}</Link></h4>
        <small>{p.size}</small>
        <div className="qty sm">
          <button aria-label="Decrease" onClick={() => st.setQty(p.id, item.qty - 1)}>−</button>
          <span>{item.qty}</span>
          <button aria-label="Increase" disabled={item.qty >= max} onClick={() => st.setQty(p.id, item.qty + 1)}>+</button>
        </div>
        {item.qty > max && <p className="stock-low">{max ? `Only ${max} left in stock` : "Out of stock"}</p>}
      </div>
      <div className="li-right">
        <b>{inr(p.price * item.qty)}</b>
        <button className="remove" onClick={() => st.removeFromCart(p.id)}>Remove</button>
      </div>
    </div>
  );
}

export function FreeShipBar({ sub }) {
  const { freeShippingAbove } = useStore().settings;
  const left = freeShippingAbove - sub;
  const pct = Math.min(100, (sub / freeShippingAbove) * 100);
  return (
    <div className="free-ship">
      {left > 0 ? <>Add <b>{inr(left)}</b> more for free shipping</> : <>🎉 You&apos;ve unlocked <b>free shipping</b></>}
      <div className="bar"><i style={{ width: pct + "%" }} /></div>
    </div>
  );
}

export function SummaryRows({ t, withTotal = true }) {
  const saved = t.mrp - t.total + t.shipping + t.cod;
  return (
    <>
      {t.mrp > t.sub && <div className="sum-row"><span>MRP total</span><span><s>{inr(t.mrp)}</s></span></div>}
      <div className="sum-row"><span>Subtotal</span><b>{inr(t.sub)}</b></div>
      {t.disc > 0 && (
        <div className="sum-row">
          <span>Coupon {t.coupon} ({t.percent}%)</span>
          <span className="green">−{inr(t.disc)}</span>
        </div>
      )}
      <div className="sum-row">
        <span>Shipping</span>
        <span>{t.shipping ? inr(t.shipping) : <span className="green">Free</span>}</span>
      </div>
      {t.cod > 0 && <div className="sum-row"><span>Cash on delivery fee</span><span>{inr(t.cod)}</span></div>}
      {withTotal && <div className="sum-row total"><span>Total</span><span>{inr(t.total)}</span></div>}
      {saved > 0 && <div className="sum-row"><span /><span className="green">You save {inr(saved)}</span></div>}
    </>
  );
}

export function ProductPrice({ p: listed }) {
  const p = useLive(listed);
  const o = off(p);
  return (
    <div className="pd-price">
      <b>{inr(p.price)}</b>
      {o > 0 ? <s>MRP {inr(p.mrp)}</s> : <small style={{ color: "var(--muted)" }}>MRP, inclusive of all taxes</small>}
      {o > 0 && <span className="save">Save {o}%</span>}
    </div>
  );
}

/** Quantity, add to cart, buy now and wishlist on the product page. */
export function BuyBox({ p: listed }) {
  const p = useLive(listed);
  const st = useStore();
  const max = st.maxQty(p.id);
  const [wanted, setQty] = useState(1);
  const qty = Math.max(Math.min(wanted, max), 1);
  const add = useAddToCart();
  const router = useRouter();
  return (
    <>
      <div className="pd-buy">
        <div className="qty">
          <button aria-label="Decrease" onClick={() => setQty(Math.max(qty - 1, 1))}>−</button>
          <span>{qty}</span>
          <button aria-label="Increase" disabled={qty >= max} onClick={() => setQty(qty + 1)}>+</button>
        </div>
        <button className="btn btn-primary" disabled={max < 1} onClick={() => add(p.id, qty)}>{max < 1 ? "Out of stock" : "Add to cart"}</button>
        <button
          className="btn btn-gold"
          disabled={max < 1}
          onClick={() => {
            st.addToCart(p.id, qty);
            router.push("/checkout");
          }}
        >
          Buy now
        </button>
        <WishButton id={p.id} className="icon-btn wish-btn" style={{ position: "static" }} />
      </div>
      {p.stock > 0 && p.stock < 25 && <p className="stock-low">Only {p.stock} left in this batch</p>}
    </>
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
                <b>Region:</b> {g.region} · <Link className="link" href={`/herbs/${id}`}>Full herb profile</Link>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
