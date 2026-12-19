import ShopClient from "./ShopClient";

export const metadata = {
  title: "Shop",
  description: "All Ayubhakti remedies: Rasayana, Churna, Vati, drops and resins, each traceable to its classical text and its soil.",
  alternates: { canonical: "/shop" },
};

const one = (v) => (Array.isArray(v) ? v[0] : v) || "";

export default async function ShopPage({ searchParams }) {
  const sp = await searchParams;
  const initial = { cat: one(sp.cat), concern: one(sp.concern), sort: one(sp.sort) || "featured", q: one(sp.q) };
  return (
    <>
      <section className="page-head container">
        <span className="eyebrow">The Apothecary</span>
        <h1>All remedies</h1>
        <p>Classical formulas for every season of life, each one traceable to its text and its soil.</p>
      </section>
      {/* Keyed so a new search from the header resets the filters. */}
      <ShopClient key={JSON.stringify(initial)} initial={initial} />
    </>
  );
}
