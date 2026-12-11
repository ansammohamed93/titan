import { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { PROGRAMS } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/programs.css";

// أول قسم تحت الناف بار: البرامج نفسها، اللي المكان بيبيعه.
// الصورة بتتبدل مع الصف اللي واقف عليه.
export default function Programs() {
  const { t } = useLang();
  const [active, setActive] = useState(0);

  return (
    <section className="programs section">
      <div className="container">
        <Reveal className="programs__head">
          <p className="eyebrow">{t.programs.eyebrow}</p>
          <h2>{t.programs.title}</h2>
          <p className="programs__line">{t.programs.line}</p>
        </Reveal>

        <div className="programs__body">
          <ul className="programs__list">
            {PROGRAMS.map((p, i) => {
              const item = t.programs.items[p.id];
              return (
                <li key={p.id}>
                  <Link
                    to={`/programs/${p.id}`}
                    className={`programs__row ${i === active ? "is-active" : ""}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                  >
                    <span className="programs__num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="programs__thumb" aria-hidden="true"><img src={p.photo} alt="" loading="lazy" /></span>
                    <span className="programs__text">
                      <strong>{item.name}</strong>
                      <small>{item.line}</small>
                    </span>
                    <span className="programs__meta">{item.meta}</span>
                    <span className="programs__arrow" aria-hidden="true">↗</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="programs__stage" aria-hidden="true">
            {PROGRAMS.map((p, i) => (
              <figure key={p.id} className={`programs__shot ${i === active ? "is-on" : ""}`}>
                <img src={p.photo} alt="" loading={i === 0 ? "eager" : "lazy"} />
              </figure>
            ))}
            <span className="programs__tag">{t.programs.items[PROGRAMS[active].id].name}</span>
          </div>
        </div>

        <Link className="morelink" to="/programs">{t.programs.more}<i /></Link>
      </div>
    </section>
  );
}
