import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalog } from "@/lib/catalog";
import { S, SITE_URL, inr, relatedProducts, stars, variants } from "@/lib/utils";
import { ProductArt } from "@/components/art";
import { LeafIcon, ReturnIcon, ScrollIcon, TruckIcon } from "@/components/icons";
import { StoryManuscript } from "@/components/narration";
import { BuyBox, IngredientList, ProductGrid, ProductPrice } from "@/components/shop";
import VoiceNote from "@/components/VoiceNote";
import { VOICE } from "@/lib/voice";

const DEFAULT_CLAIMS = ["No synthetic colours", "No artificial preservatives", "No hidden fillers", "100% vegetarian"];

const bySlug = (products, slug) => products.find((p) => p.slug === slug);

export async function generateStaticParams() {
  return (await getCatalog()).products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const p = bySlug((await getCatalog()).products, (await params).slug);
  if (!p) return {};
  return {
    title: p.name,
    description: `${[p.short, p.sanskritName].filter(Boolean).join(" ")} · ${p.size} · ${inr(p.price)}.`,
    alternates: { canonical: `/product/${p.slug}` },
    openGraph: { title: `${p.name} · Ayubhakti`, description: p.short, url: `/product/${p.slug}` },
  };
}

export default async function ProductPage({ params }) {
  const { products, settings } = await getCatalog();
  const p = bySlug(products, (await params).slug);
  if (!p) notFound();
  const vs = variants(p, products);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    alternateName: p.sanskritName,
    description: p.short,
    category: p.category,
    sku: p.slug,
    brand: { "@type": "Brand", name: S.name },
    ...(p.rating && { aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating, reviewCount: p.reviews } }),
    offers: {
      "@type": "Offer",
      price: p.price,
      priceCurrency: "INR",
      availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${SITE_URL}/product/${p.slug}`,
    },
  };

  return (
    <section className="container">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="pd">
        <div className="pd-art">
          <ProductArt p={p} />
        </div>
        <div>
          <div className="crumbs">
            <Link href="/">Home</Link> / <Link href="/shop">Shop</Link> /{" "}
            <Link href={`/shop?cat=${p.category}`}>{p.category}</Link>
          </div>
          {p.sanskritName && <div className="pd-sk">{p.sanskritName}</div>}
          <h1>{p.name}</h1>
          {p.rating && <div className="stars">{stars(p.rating)}<small>{p.rating} · {p.reviews} reviews</small></div>}
          {VOICE[p.voice] && <VoiceNote key={p.voice} id={p.voice} text={VOICE[p.voice]} />}
          <ProductPrice p={p} />
          <p style={{ color: "var(--ink-soft)", fontSize: "1.05rem" }}>{p.short}</p>
          {p.hindi && <p className="deva" style={{ color: "var(--ink-soft)" }}>{p.hindi}</p>}
          <div className="pd-meta">
            <span className="pill">{p.size}</span>
            {p.concerns.map((c) => <span key={c} className="pill">{c}</span>)}
          </div>
          {vs.length > 1 && (
            <nav className="pd-options" aria-label={p.optionType || "Size"}>
              <b>{p.optionType || "Size"}</b>
              <div className="chips">
                {vs.map((v) => (
                  <Link key={v.id} href={`/product/${v.slug}`} replace scroll={false} className={`chip${v.id === p.id ? " on" : ""}`} aria-current={v.id === p.id ? "page" : undefined}>
                    {v.option || v.size}
                  </Link>
                ))}
              </div>
            </nav>
          )}
          <BuyBox p={p} />
          <div className="pd-assure">
            {p.classical && <div><ScrollIcon /><span>Classical formula</span></div>}
            <div><TruckIcon /><span>Free shipping over {inr(settings.freeShippingAbove)}</span></div>
            <div><ReturnIcon /><span>Easy 7-day returns</span></div>
          </div>
          {p.story && <StoryManuscript text={p.story} />}
        </div>
      </div>

      <div className="pd-sections">
        {p.ingredients.length > 0 && (
          <div>
            <div className="section-head" style={{ marginBottom: 30 }}>
              <span className="eyebrow">Inside this formulation</span>
              <h2>The herbs &amp; their history</h2>
              <p>Open any herb to read its story through the ages, or press play to hear it.</p>
            </div>
            <IngredientList ingredients={p.ingredients} />
          </div>
        )}

        {p.composition && (
          <div>
            <div className="section-head" style={{ marginBottom: 30 }}>
              <span className="eyebrow">{p.type || "Composition"}</span>
              <h2>Composition</h2>
              <p>{p.composition.per}:</p>
            </div>
            <table className="tbl comp">
              <thead><tr><th>Ingredient</th><th>Quantity</th></tr></thead>
              <tbody>
                {p.composition.items.map(([name, qty]) => <tr key={name}><td>{name}</td><td>{qty}</td></tr>)}
              </tbody>
            </table>
          </div>
        )}

        <div className="two-col">
          {p.classical && (
            <div className="panel">
              <h3><ScrollIcon /> Classical reference</h3>
              <p className="scroll-ref">{p.classical.ref}</p>
              <p>{p.classical.note}</p>
            </div>
          )}
          <div className="panel">
            <h3><LeafIcon /> How to use</h3>
            <p>{p.howToUse}</p>
            {(p.claims ?? DEFAULT_CLAIMS).length > 0 && (
              <div className="pd-meta" style={{ margin: 0 }}>
                {(p.claims ?? DEFAULT_CLAIMS).map((c) => <span key={c} className="pill">{c}</span>)}
              </div>
            )}
          </div>
        </div>

        <div>
          <div className="section-head" style={{ marginBottom: 30 }}>
            <span className="eyebrow">Complete the ritual</span>
            <h2>You may also like</h2>
          </div>
          <ProductGrid products={relatedProducts(p, products)} />
        </div>
        <p className="disclaimer">
          These statements are based on classical Ayurvedic texts and tradition. This product is not intended to
          diagnose, treat, cure or prevent any disease. Consult a qualified physician before use, especially if you are
          pregnant, nursing or taking medication.
        </p>
      </div>
    </section>
  );
}
