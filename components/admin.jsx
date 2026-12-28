"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { inr } from "@/lib/utils";
import { useStore } from "./StoreProvider";

const fmt = (d) => new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
const tone = { confirmed: "", shipped: "", delivered: "", pending_payment: "warn", cancelled: "off" };

/** Loads one admin list; `data` is null until it arrives. */
function useAdminData(path) {
  const { authed } = useStore();
  const [state, setState] = useState({ data: null, error: "" });
  const load = useCallback(async () => {
    setState((s) => ({ ...s, error: "" }));
    try {
      setState({ data: await authed(path), error: "" });
    } catch (ex) {
      setState({ data: null, error: ex.message });
    }
  }, [authed, path]);
  useEffect(() => {
    load();
  }, [load]);
  return { ...state, load, setData: (fn) => setState((s) => ({ ...s, data: fn(s.data) })) };
}

function Loading({ error, retry }) {
  return (
    <div className="panel empty">
      <p>{error || "Loading…"}</p>
      {error && <button className="btn btn-primary btn-sm" onClick={retry}>Try again</button>}
    </div>
  );
}

function Summary() {
  const { data } = useAdminData("/admin/summary");
  if (!data) return null;
  const tiles = [
    [data.toProcess, "Orders to process"],
    [data.orders, "Orders in total"],
    [inr(data.revenue), "Revenue (excl. cancelled and unpaid)"],
    [data.customers, "Customers"],
    [data.lowStock, "Products low on stock"],
  ];
  return (
    <div className="admin-tiles">
      {tiles.map(([v, label]) => <div key={label} className="admin-tile"><b>{v}</b><span>{label}</span></div>)}
    </div>
  );
}

/* ---------------- orders ---------------- */
function OrderCard({ o, statuses, onSaved }) {
  const { authed, toast } = useStore();
  const [draft, setDraft] = useState(o.statusKey);
  const [busy, setBusy] = useState(false);
  const locked = o.statusKey === "cancelled";
  const a = o.address;
  const save = async () => {
    setBusy(true);
    try {
      const r = await authed("/admin/orders/" + o.id, { method: "PATCH", body: { status: draft } });
      onSaved(o.id, r);
      toast(`Order ${o.id} is now ${r.status.toLowerCase()}`);
    } catch (ex) {
      toast(ex.message, "err");
    }
    setBusy(false);
  };
  return (
    <div className="order-card">
      <div className="oc-head">
        <div>
          <b>Order {o.id}</b><br />
          <small className="admin-muted">{fmt(o.date)} · {o.customer.name} · {o.customer.email}</small>
        </div>
        <div style={{ textAlign: "right" }}>
          <span className={`status ${tone[o.statusKey] || ""}`}>{o.status}</span><br />
          <b>{inr(o.totals.total)}</b>
        </div>
      </div>
      <p style={{ margin: "0 0 6px", fontSize: ".9rem" }}>{o.items.map((i) => `${i.name} × ${i.qty}`).join(", ")}</p>
      <p className="admin-muted" style={{ margin: "0 0 12px" }}>
        {a.name}, {a.line}, {a.city}, {a.state} – {a.pin} · {a.phone} · pays by {o.payment.toUpperCase()}
        {o.totals.coupon ? ` · coupon ${o.totals.coupon}` : ""}
      </p>
      <div className="admin-row-actions">
        <select className="input" style={{ width: "auto" }} aria-label={`Status of order ${o.id}`} value={draft} disabled={locked || busy} onChange={(e) => setDraft(e.target.value)}>
          {statuses.map((s) => (
            <option key={s.key} value={s.key} disabled={locked && s.key !== "cancelled"}>
              {s.label}{s.key === "cancelled" ? " (returns items to stock)" : ""}
            </option>
          ))}
        </select>
        <button className="btn btn-primary btn-sm" disabled={busy || draft === o.statusKey} onClick={save}>{busy ? "Saving…" : "Save status"}</button>
        {locked && <span className="admin-muted">Cancelled orders can&apos;t be reopened.</span>}
      </div>
    </div>
  );
}

function Orders() {
  const { data, error, load, setData } = useAdminData("/admin/orders");
  const [filter, setFilter] = useState("");
  if (!data) return <Loading error={error} retry={load} />;
  const list = data.orders.filter((o) => !filter || o.statusKey === filter);
  const saved = (id, r) => setData((d) => ({ ...d, orders: d.orders.map((o) => (o.id === id ? { ...o, status: r.status, statusKey: r.statusKey } : o)) }));
  return (
    <>
      <div className="chips" style={{ marginBottom: 18 }}>
        {[{ key: "", label: "All" }, ...data.statuses].map((s) => (
          <button key={s.key || "all"} className={`chip${filter === s.key ? " on" : ""}`} onClick={() => setFilter(s.key)}>{s.label}</button>
        ))}
      </div>
      {list.length ? list.map((o) => <OrderCard key={o.id} o={o} statuses={data.statuses} onSaved={saved} />) : <div className="panel empty"><p>No orders here yet.</p></div>}
    </>
  );
}

/* ---------------- products ---------------- */
function ProductRow({ p, onSaved }) {
  const { authed, toast, refreshCatalog } = useStore();
  const [f, setF] = useState({ price: String(p.price), mrp: String(p.mrp), stock: String(p.stock), active: p.active });
  const [busy, setBusy] = useState(false);
  const dirty = f.price !== String(p.price) || f.mrp !== String(p.mrp) || f.stock !== String(p.stock) || f.active !== p.active;
  const set = (patch) => setF((x) => ({ ...x, ...patch }));
  const save = async () => {
    const body = { price: Number(f.price), mrp: Number(f.mrp), stock: Number(f.stock), active: f.active };
    if ([f.price, f.mrp, f.stock].some((v) => v.trim() === "")) return toast("Fill in price, MRP and stock.", "err");
    setBusy(true);
    try {
      const r = await authed("/admin/products/" + p.id, { method: "PATCH", body });
      onSaved(r.product);
      refreshCatalog();
      toast(`${p.name} saved`);
    } catch (ex) {
      toast(ex.message, "err");
    }
    setBusy(false);
  };
  return (
    <tr>
      <td><b>{p.name}</b><br /><span className="admin-muted">{p.category}</span></td>
      <td><input className="input admin-num" inputMode="decimal" aria-label={`Price of ${p.name}`} value={f.price} onChange={(e) => set({ price: e.target.value })} /></td>
      <td><input className="input admin-num" inputMode="decimal" aria-label={`MRP of ${p.name}`} value={f.mrp} onChange={(e) => set({ mrp: e.target.value })} /></td>
      <td><input className="input admin-num" inputMode="numeric" aria-label={`Stock of ${p.name}`} value={f.stock} onChange={(e) => set({ stock: e.target.value })} /></td>
      <td><label><input type="checkbox" checked={f.active} onChange={(e) => set({ active: e.target.checked })} /> Shown</label></td>
      <td><button className="btn btn-primary btn-sm" disabled={!dirty || busy} onClick={save}>{busy ? "Saving…" : "Save"}</button></td>
    </tr>
  );
}

function Products() {
  const { data, error, load, setData } = useAdminData("/admin/products");
  if (!data) return <Loading error={error} retry={load} />;
  const saved = (p) => setData((d) => ({ ...d, products: d.products.map((x) => (x.id === p.id ? p : x)) }));
  return (
    <div className="panel admin-scroll">
      <table className="tbl">
        <thead><tr><th>Product</th><th>Price ₹</th><th>MRP ₹</th><th>Stock</th><th>In shop</th><th /></tr></thead>
        <tbody>{data.products.map((p) => <ProductRow key={p.id + p.price + p.mrp + p.stock + p.active} p={p} onSaved={saved} />)}</tbody>
      </table>
    </div>
  );
}

/* ---------------- customers ---------------- */
function Customers() {
  const { data, error, load } = useAdminData("/admin/customers");
  if (!data) return <Loading error={error} retry={load} />;
  return (
    <div className="panel admin-scroll">
      <table className="tbl">
        <thead><tr><th>Name</th><th>Email</th><th>Joined</th><th>Orders</th><th>Spent</th></tr></thead>
        <tbody>
          {data.customers.map((c) => (
            <tr key={c.id}>
              <td>{c.name}{c.role === "admin" && <> <span className="status">Admin</span></>}</td>
              <td>{c.email}</td>
              <td>{fmt(c.created_at)}</td>
              <td>{c.orders}</td>
              <td>{inr(c.spent)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {!data.customers.length && <p className="empty">No customers yet.</p>}
    </div>
  );
}

/* ---------------- coupons ---------------- */
function Coupons() {
  const { authed, toast } = useStore();
  const { data, error, load, setData } = useAdminData("/admin/coupons");
  const [busy, setBusy] = useState(false);
  if (!data) return <Loading error={error} retry={load} />;
  const replace = (c) => setData((d) => ({ ...d, coupons: d.coupons.map((x) => (x.code === c.code ? c : x)) }));
  const toggle = async (c) => {
    try {
      replace((await authed("/admin/coupons/" + c.code, { method: "PATCH", body: { active: !c.active } })).coupon);
    } catch (ex) {
      toast(ex.message, "err");
    }
  };
  const add = async (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    setBusy(true);
    try {
      const { coupon } = await authed("/admin/coupons", { method: "POST", body: { code: f.code.value, percent: Number(f.percent.value) } });
      setData((d) => ({ ...d, coupons: [coupon, ...d.coupons] }));
      f.reset();
      toast(`Coupon ${coupon.code} created`);
    } catch (ex) {
      toast(ex.message, "err");
    }
    setBusy(false);
  };
  return (
    <div className="panel">
      <form className="admin-form" onSubmit={add}>
        <div className="field"><label htmlFor="cp-code">New code</label><input id="cp-code" name="code" required placeholder="DIWALI20" autoCapitalize="characters" /></div>
        <div className="field"><label htmlFor="cp-pct">Discount %</label><input id="cp-pct" name="percent" type="number" min="1" max="100" required style={{ width: 110 }} /></div>
        <button className="btn btn-primary btn-sm" disabled={busy}>Create coupon</button>
      </form>
      <div className="admin-scroll">
        <table className="tbl">
          <thead><tr><th>Code</th><th>Discount</th><th>Status</th><th /></tr></thead>
          <tbody>
            {data.coupons.map((c) => (
              <tr key={c.code}>
                <td><b>{c.code}</b></td>
                <td>{c.percent}%</td>
                <td><span className={`status ${c.active ? "" : "off"}`}>{c.active ? "Active" : "Off"}</span></td>
                <td><button className="btn btn-ghost btn-sm" onClick={() => toggle(c)}>{c.active ? "Switch off" : "Switch on"}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- page ---------------- */
const TABS = [["orders", "Orders", Orders], ["products", "Products & stock", Products], ["customers", "Customers", Customers], ["coupons", "Coupons", Coupons]];

export function AdminView() {
  const st = useStore();
  const router = useRouter();
  const [tab, setTab] = useState("orders");
  const [rev, setRev] = useState(0); // bumping it reloads the summary tiles after a change
  const { ready, user } = st;
  useEffect(() => {
    if (ready && !user) router.replace("/login?next=/admin");
  }, [ready, user, router]);
  if (!ready || !user) return null;
  if (user.role !== "admin")
    return (
      <section className="container">
        <div className="empty" style={{ padding: "120px 20px" }}>
          <h2>This page is for the store team</h2>
          <p>You are signed in as {user.email}, which isn&apos;t an admin account.</p>
        </div>
      </section>
    );
  const Tab = TABS.find(([k]) => k === tab)[2];
  return (
    <>
      <section className="page-head container">
        <span className="eyebrow">Store admin</span>
        <h1>Run the store</h1>
        <p>Signed in as {user.email}</p>
      </section>
      <section className="container" style={{ paddingBottom: 90 }} onClickCapture={() => setTimeout(() => setRev((n) => n + 1), 1500)}>
        <Summary key={rev} />
        <div className="chips admin-tabs" role="tablist">
          {TABS.map(([k, label]) => <button key={k} role="tab" aria-selected={tab === k} className={`chip${tab === k ? " on" : ""}`} onClick={() => setTab(k)}>{label}</button>)}
        </div>
        <Tab key={tab} />
      </section>
    </>
  );
}
