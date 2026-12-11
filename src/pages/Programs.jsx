import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";
import { PROGRAMS } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Programs() {
  const { t } = useLang();
  usePageTitle(t.programs.eyebrow);
  return (
    <div className="page">
      <header className="page__head container">
        <p className="eyebrow">{t.programs.eyebrow}</p>
        <h1>{t.programs.title}</h1>
        <p className="page__line">{t.programs.line}</p>
      </header>

      <div className="container proglist">
        {PROGRAMS.map((p, i) => {
          const item = t.programs.items[p.id];
          return (
            <Reveal key={p.id} delay={i * 60} className="progrow">
              <Link to={`/programs/${p.id}`} className="progrow__link">
                <Parallax className="progrow__photo" shift={50}><img src={p.photo} alt="" loading="lazy" /></Parallax>
                <span className="progrow__body">
                  <span className="progrow__num">{String(i + 1).padStart(2, "0")}</span>
                  <strong>{item.name}</strong>
                  <small>{item.line}</small>
                  <span className="progrow__meta">{item.meta}</span>
                </span>
                <span className="progrow__arrow" aria-hidden="true">↗</span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
