import Link from "next/link";
import { ING } from "@/lib/utils";
import { LeafBadge } from "@/components/art";

export const metadata = {
  title: "Herb library",
  description:
    "The Ayubhakti Nighantu: every herb we use, with its Sanskrit name, Ayurvedic properties and history through the classical texts.",
  alternates: { canonical: "/herbs" },
};

export default function HerbsPage() {
  return (
    <>
      <section className="page-head container">
        <span className="eyebrow">The Nighantu</span>
        <h1>The herb library</h1>
        <p>
          In the classical tradition, a Nighantu is a lexicon of medicinal plants. Here is ours: every herb we use, with
          its Sanskrit name, properties and history.
        </p>
      </section>
      <section className="container" style={{ paddingBottom: 90 }}>
        <div className="ing-grid">
          {Object.entries(ING).map(([k, g]) => (
            <Link key={k} className="ing-tile reveal" href={`/herbs/${k}`}>
              <LeafBadge id={k} />
              <span className="deva">{g.sanskrit}</span>
              <h3>{g.name}</h3>
              <small>{g.latin}</small>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
