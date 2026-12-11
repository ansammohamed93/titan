import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import Parallax from "../motion/Parallax.jsx";
import { COACHES } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Coaches() {
  const { t } = useLang();
  usePageTitle(t.coaches.eyebrow);
  return (
    <div className="page">
      <header className="page__head container">
        <p className="eyebrow">{t.coaches.eyebrow}</p>
        <h1>{t.coaches.title}</h1>
        <p className="page__line">{t.coaches.line}</p>
      </header>

      <div className="container coachlist">
        {COACHES.map((coach, i) => (
          <Reveal key={coach.id} delay={i * 70} className="coachrow">
            <Link to={`/coaches/${coach.id}`} className="coachrow__link">
              <Parallax className="coachrow__photo" shift={60}><img src={coach.photo} alt="" loading="lazy" /></Parallax>
              <span className="coachrow__body">
                <strong>{t.coaches.names[coach.id]}</strong>
                <small>{t.coaches.role[coach.id]}</small>
                <p>{t.coaches.bio[coach.id]}</p>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
