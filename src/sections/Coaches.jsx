import { Link } from "react-router-dom";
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
                <span className="coachcard__frame" aria-hidden="true">
                  <span className={`coachcard__glyph coachcard__glyph--${i}`} />
                </span>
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
