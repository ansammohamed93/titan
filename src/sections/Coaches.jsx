import { Link } from "react-router-dom";
import Parallax from "../motion/Parallax.jsx";
import Reveal from "../components/Reveal.jsx";
import { COACHES } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/coaches.css";

export default function Coaches() {
  const { t } = useLang();
  const c = t.coaches;
  return (
    <section className="coaches section">
      <div className="container">
        <Reveal className="coaches__head">
          <p className="eyebrow">{c.eyebrow}</p>
          <h2>{c.title}</h2>
          <p className="coaches__line">{c.line}</p>
        </Reveal>

        <div className="coaches__grid">
          {COACHES.map((coach, i) => (
            <Reveal key={coach.id} delay={i * 80}>
              <Link to={`/coaches/${coach.id}`} className="coachcard">
                <Parallax className="coachcard__frame" shift={54}>
                  <img src={coach.photo} alt={c.items ? "" : ""} loading="lazy" decoding="async" />
                </Parallax>
                <span className="coachcard__body">
                  <strong>{c.names[coach.id]}</strong>
                  <small>{c.role[coach.id]}</small>
                </span>
                <span className="coachcard__arrow" aria-hidden="true">↗</span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Link className="morelink" to="/coaches">{c.cta}<i /></Link>
      </div>
    </section>
  );
}
