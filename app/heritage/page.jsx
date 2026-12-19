import { D, initials } from "@/lib/utils";
import { Ornament } from "@/components/art";
import Timeline from "@/components/Timeline";

export const metadata = {
  title: "Our heritage",
  description:
    "Ayurveda, the science of life: its history from the Vedas to today, the three doshas, the eight branches and the vaidyas behind every Ayubhakti batch.",
  alternates: { canonical: "/heritage" },
};

const BRANCHES = [
  ["काय चिकित्सा", "Kaya Chikitsa", "Internal medicine: the healing of the whole body."],
  ["कौमारभृत्य", "Kaumarabhritya", "Care of mothers, infants and children."],
  ["शल्य तन्त्र", "Shalya Tantra", "Surgery, pioneered by Sushruta."],
  ["शालाक्य तन्त्र", "Shalakya Tantra", "Treatment of the eyes, ears, nose and throat."],
  ["भूत विद्या", "Bhuta Vidya", "Healing of the mind and its disturbances."],
  ["अगद तन्त्र", "Agada Tantra", "Toxicology: the science of antidotes."],
  ["रसायन", "Rasayana", "Rejuvenation, longevity and vitality."],
  ["वाजीकरण", "Vajikarana", "Strength, fertility and reproductive health."],
];

export default function HeritagePage() {
  return (
    <>
      <section className="page-head container">
        <span className="eyebrow">आयुर्वेद · The Science of Life</span>
        <h1>Our heritage</h1>
        <p>
          Ayurveda, from <i>ayus</i> (life) and <i>veda</i> (knowledge), is one of the world&apos;s oldest living
          systems of medicine. Ayubhakti, &quot;devotion to life&quot;, exists to keep its wisdom pure.
        </p>
        <Ornament />
      </section>
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container"><Timeline /></div>
      </section>
      <section className="section dark">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Tridosha</span>
            <h2>The three forces of life</h2>
            <p>Ayurveda teaches that health is the balance of three doshas, formed from the five great elements.</p>
          </div>
          <div className="doshas">
            <div className="dosha reveal"><div className="deva">वात</div><h3>Vata</h3><p>Air &amp; ether. The force of movement: breath, circulation and the nervous system.</p></div>
            <div className="dosha reveal"><div className="deva">पित्त</div><h3>Pitta</h3><p>Fire &amp; water. The force of transformation: digestion, metabolism and intellect.</p></div>
            <div className="dosha reveal"><div className="deva">कफ</div><h3>Kapha</h3><p>Water &amp; earth. The force of structure: strength, immunity and stability.</p></div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Ashtanga Ayurveda</span>
            <h2>The eight branches</h2>
            <Ornament />
            <p>The classical texts divide Ayurveda into eight specialities, a complete medical system long before modern hospitals.</p>
          </div>
          <div className="branches">
            {BRANCHES.map(([d, n, t]) => (
              <div key={n} className="branch reveal"><span className="deva">{d}</span><h4>{n}</h4><p>{t}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The Vaidya Council</span>
            <h2>The physicians behind every batch</h2>
            <p style={{ fontSize: ".8rem" }}>(Demo profiles — replace with your real team)</p>
          </div>
          <div className="vaidyas">
            {D.vaidyas.map((v) => (
              <div key={v.name} className="vaidya reveal">
                <div className="avatar">{initials(v.name)}</div>
                <h3>{v.name}</h3>
                <b>{v.role}</b>
                <small>{v.creds} · {v.years} years</small>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
