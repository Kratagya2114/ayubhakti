import Link from "next/link";
import { getCatalog } from "@/lib/catalog";
import { ING, onePerGroup } from "@/lib/utils";
import { LeafBadge, Ornament } from "@/components/art";
import HeroVideo from "@/components/HeroVideo";
import { ProductGrid } from "@/components/shop";
import Timeline from "@/components/Timeline";

const SPOTLIGHT = ["ashwagandha", "amalaki", "brahmi", "haritaki", "guduchi", "shilajit"];

export default async function Home() {
  const { products: all } = await getCatalog();
  const products = onePerGroup(all);
  const picked = products.filter((p) => p.featured);
  const featured = picked.length ? picked : products.slice(0, 4);
  const hero = all.find((p) => p.slug === "ashoka-cordial-450ml") || all[0]; // the flagship
  const spotlight = SPOTLIGHT.filter((k) => ING[k]);

  return (
    <>
      <section className="hero dark">
        <HeroVideo />
        <div className="container">
          <span className="eyebrow">Classical Ayurveda · Since the Samhitas</span>
          <h1>Ancient wisdom, <em>faithfully</em> preserved.</h1>
          <p className="lead">
            Ayubhakti formulas are made exactly as the great physicians Charaka, Sushruta and Vagbhata recorded them,
            with pure herbs and honest sourcing.
          </p>
          <div className="hero-cta">
            <Link className="btn btn-gold" href="/shop">Shop the collection</Link>
            {hero && <Link className="btn btn-light" href={`/product/${hero.slug}`}>See {hero.group || hero.name}</Link>}
          </div>
          <div className="hero-stats">
            <div><b>{products.length}</b><span>Classical formulas</span></div>
            <div><b>{Object.keys(ING).length}</b><span>Heritage herbs</span></div>
            <div><b>2,000+</b><span>Years of tradition</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The Collection</span>
            <h2>From the ancient pharmacopoeia</h2>
            <Ornament />
            <p>Each remedy is chosen from the classical texts and prepared in the traditional way, with a story thousands of years in the making.</p>
          </div>
          <ProductGrid products={featured} />
          <p style={{ textAlign: "center", marginTop: 40 }}>
            <Link className="btn btn-ghost" href="/shop">View all</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Our Lineage</span>
            <h2>Thousands of years, one unbroken thread</h2>
            <Ornament />
            <p>From the hymns of the Vedas to your doorstep: the journey of Ayurveda.</p>
          </div>
          <Timeline />
          <p style={{ textAlign: "center" }}><Link className="link" href="/heritage">Explore our full heritage →</Link></p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The Herbs</span>
            <h2>Meet the ancient healers</h2>
            <Ornament />
            <p>Every herb we use carries centuries of history. Read their stories or listen to them told aloud.</p>
          </div>
          <div className="ing-grid six">
            {spotlight.map((k) => (
              <Link key={k} className="ing-tile reveal" href={`/herbs/${k}`}>
                <LeafBadge id={k} />
                <span className="deva">{ING[k].sanskrit}</span>
                <h3>{ING[k].name}</h3>
                <small>{ING[k].latin}</small>
              </Link>
            ))}
          </div>
          <p style={{ textAlign: "center", marginTop: 36 }}><Link className="btn btn-ghost" href="/herbs">Open the herb library</Link></p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Voices</span>
            <h2>Words from our family</h2>
            <p style={{ fontSize: ".8rem" }}>(Sample reviews for the demo store)</p>
          </div>
          <div className="quotes">
            <div className="quote reveal"><p>The Chyawanprash tastes just like the one my grandmother made. You can tell it&apos;s cooked slowly, the traditional way.</p><b>Lakshmi I.</b><small>Chennai · Verified buyer</small></div>
            <div className="quote reveal"><p>I love listening to the history of each herb before I buy. It feels like learning from a vaidya.</p><b>Aditi S.</b><small>Delhi · Verified buyer</small></div>
          </div>
        </div>
      </section>
    </>
  );
}
