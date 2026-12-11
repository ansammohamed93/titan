import { Link } from "react-router-dom";
import ScrollStage from "../motion/ScrollStage.jsx";
import { HERO_PANELS, SITE } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/hero.css";

// الهيرو: تلات شرائح صور، الكاميرا جواها بتتحرك مع النزول والشرائح
// بتتوسع وتتضيق. الصورة هي أول حاجة، والكلام فوقيها.
export default function Hero() {
  const { t } = useLang();
  const h = t.hero;

  return (
    <ScrollStage className="hero" height={300} label={h.title}>
      <div className="hero__panels">
        {HERO_PANELS.map((panel, i) => (
          <figure className={`hero__panel hero__panel--${i}`} key={panel.id} style={{ "--shift": `${panel.shift}px` }}>
            <img src={panel.src} alt="" fetchPriority={i === 1 ? "high" : "low"} decoding="async" />
          </figure>
        ))}
        <div className="hero__veil" />
      </div>

      <div className="hero__copy">
        <p className="hero__kicker">{h.kicker}</p>
        <h1 className="hero__title">
          <span className="hero__word">{h.title}</span>
          <span className="hero__word hero__word--alt">{h.accent}</span>
        </h1>
        <p className="hero__line">{h.line}</p>
        <div className="hero__actions">
          <Link className="btn btn--volt" to="/visit">{h.cta}</Link>
          <a className="btn btn--ghost" href={SITE.whatsapp} target="_blank" rel="noreferrer">{h.cta2}</a>
        </div>
      </div>

      <ol className="hero__rail" aria-hidden="true">
        {h.shots.map((cap, i) => (
          <li className={`hero__rail-item hero__rail-item--${i}`} key={cap}>
            <span className="hero__rail-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="hero__rail-line" />
            <span className="hero__rail-cap">{cap}</span>
          </li>
        ))}
      </ol>

      <div className="hero__cue" aria-hidden="true"><span>{h.scroll}</span><i /></div>
    </ScrollStage>
  );
}
