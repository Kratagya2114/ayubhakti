"use client";

import { useEffect, useMemo, useState } from "react";
import { onePerGroup, productHaystack } from "@/lib/utils";
import { LeafIcon } from "@/components/icons";
import { ProductCard } from "@/components/shop";
import { useStore } from "@/components/StoreProvider";

export default function ShopClient({ initial }) {
  const { products } = useStore();
  // Derived from the products so a filter can never be empty.
  const categories = [...new Set(products.map((p) => p.category))];
  const concerns = [...new Set(products.flatMap((p) => p.concerns))];
  // Old links can name a filter no product has any more: ignore it instead of showing an empty page.
  const [f, setF] = useState({
    ...initial,
    cat: categories.includes(initial.cat) ? initial.cat : "",
    concern: concerns.includes(initial.concern) ? initial.concern : "",
  });
  const set = (patch) => setF((s) => ({ ...s, ...patch }));

  const list = useMemo(() => {
    const term = f.q.toLowerCase();
    const ps = onePerGroup(products.filter(
      (p) =>
        (!f.cat || p.category === f.cat) &&
        (!f.concern || p.concerns.includes(f.concern)) &&
        (!term || productHaystack(p).includes(term))
    ));
    if (f.sort === "low") ps.sort((a, b) => a.price - b.price);
    else if (f.sort === "high") ps.sort((a, b) => b.price - a.price);
    else ps.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    return ps;
  }, [f, products]);

  // Keep the URL shareable without a server round trip.
  useEffect(() => {
    const qs = new URLSearchParams(
      Object.entries(f).filter(([k, v]) => v && !(k === "sort" && v === "featured"))
    ).toString();
    window.history.replaceState(null, "", "/shop" + (qs ? "?" + qs : ""));
  }, [f]);

  return (
    <section className="container" style={{ paddingBottom: 80 }}>
      <div className="shop-bar">
        <div className="chips">
          {["", ...categories].map((c) => (
            <button key={c || "all"} className={`chip${f.cat === c ? " on" : ""}`} onClick={() => set({ cat: c })}>
              {c || "All"}
            </button>
          ))}
        </div>
        <div className="shop-tools">
          <select className="input" aria-label="Filter by concern" value={f.concern} onChange={(e) => set({ concern: e.target.value })}>
            <option value="">All concerns</option>
            {concerns.map((c) => <option key={c}>{c}</option>)}
          </select>
          <select className="input" aria-label="Sort" value={f.sort} onChange={(e) => set({ sort: e.target.value })}>
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>
      <p style={{ color: "var(--muted)", fontSize: ".9rem" }}>
        {list.length} remed{list.length === 1 ? "y" : "ies"}
        {f.q ? ` for “${f.q}”` : ""}
        {f.q && (
          <>
            {" · "}
            <button className="link" style={{ background: "none", border: 0, padding: 0, cursor: "pointer" }} onClick={() => set({ q: "" })}>
              clear search
            </button>
          </>
        )}
      </p>
      <div className="grid">
        {list.length ? (
          list.map((p) => <ProductCard key={p.id} p={p} />)
        ) : (
          <div className="empty" style={{ gridColumn: "1/-1" }}>
            <LeafIcon />
            <p>No remedies match. Try another filter.</p>
          </div>
        )}
      </div>
    </section>
  );
}
