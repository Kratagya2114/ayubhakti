import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalog } from "@/lib/catalog";
import { ING } from "@/lib/utils";
import { LeafBadge } from "@/components/art";
import { LeafIcon, ScrollIcon } from "@/components/icons";
import { NarratorControls, Sentences } from "@/components/narration";
import { ProductGrid } from "@/components/shop";

export function generateStaticParams() {
  return Object.keys(ING).map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const g = ING[id];
  if (!g) return {};
  return {
    title: `${g.name} (${g.latin})`,
    description: `${g.name} · ${g.sanskrit} · ${g.latin}. ${g.history[0].slice(0, 140)}…`,
    alternates: { canonical: `/herbs/${id}` },
  };
}

export default async function HerbPage({ params }) {
  const { id } = await params;
  const g = ING[id];
  if (!g) notFound();
  const { products } = await getCatalog();
  const found = products.filter((p) => p.ingredients.some(([i]) => i === id));

  return (
    <>
      <section className="page-head container">
        <div className="crumbs"><Link href="/">Home</Link> / <Link href="/herbs">Herb library</Link></div>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
          <LeafBadge id={id} size={g.photo ? 150 : 80} />
        </div>
        <div className="deva" style={{ fontSize: "2.4rem", color: "var(--gold)" }}>{g.sanskrit}</div>
        <h1>{g.name}</h1>
        <p style={{ fontFamily: "var(--serif)", fontStyle: "italic", fontSize: "1.3rem" }}>{g.latin} · {g.part}</p>
        {g.photo && (
          <p style={{ fontSize: ".78rem", color: "var(--muted)", margin: "6px auto 0" }}>
            Photo: <a className="link" href={g.photo.source} target="_blank" rel="noopener noreferrer">{g.photo.by}</a>
            {" · "}{g.photo.license} · Wikimedia Commons
          </p>
        )}
      </section>
      <section className="container" style={{ maxWidth: 860, paddingBottom: 90 }}>
        <div className="props">
          <div className="prop"><span>Rasa · Taste</span><b>{g.rasa}</b></div>
          <div className="prop"><span>Guna · Quality</span><b>{g.guna}</b></div>
          <div className="prop"><span>Virya · Potency</span><b>{g.virya}</b></div>
          <div className="prop"><span>Vipaka</span><b>{g.vipaka}</b></div>
        </div>
        <article className="manuscript">
          <div className="ms-title">
            <h2>Through the ages</h2>
            <NarratorControls targetId="ingHist" label="Listen" />
          </div>
          <div className="hist" id="ingHist">
            {g.history.map((p, k) => <p key={k}><Sentences text={p} /></p>)}
          </div>
        </article>
        <div className="two-col" style={{ marginTop: 30 }}>
          <div className="panel">
            <h3><ScrollIcon /> Timeline</h3>
            <ul className="mini-tl">
              {g.timeline.map(([e, t]) => <li key={e + t}><b>{e}</b>{t}</li>)}
            </ul>
          </div>
          <div className="panel">
            <h3><LeafIcon /> Traditional uses</h3>
            <div className="pd-meta">{g.uses.map((u) => <span key={u} className="pill">{u}</span>)}</div>
            <p><b>Dosha:</b> {g.dosha}<br /><b>Region:</b> {g.region}</p>
          </div>
        </div>
        {found.length > 0 && (
          <>
            <div className="section-head" style={{ margin: "60px auto 30px" }}>
              <span className="eyebrow">Found in</span>
              <h2>Remedies with {g.name}</h2>
            </div>
            <ProductGrid products={found} />
          </>
        )}
      </section>
    </>
  );
}
