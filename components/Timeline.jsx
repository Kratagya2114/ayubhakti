import { HISTORY } from "@/lib/utils";

export default function Timeline() {
  return (
    <div className="timeline">
      {HISTORY.map(([era, t, d]) => (
        <div key={t} className="tl-item reveal">
          <span className="tl-era">{era}</span>
          <h3>{t}</h3>
          <p>{d}</p>
        </div>
      ))}
    </div>
  );
}
