import { Link, useParams } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { COACHES, PROGRAMS, SITE } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Coach() {
  const { t } = useLang();
  const { id } = useParams();
  const coach = COACHES.find((c) => c.id === id) || COACHES[0];
  usePageTitle(t.coaches.names[coach.id]);

  return (
    <div className="page">
      <div className="container coachdetail">
        <Reveal className="coachdetail__photo">
          <img src={PROGRAMS.find((p) => p.id === coach.programs[0]).photo} alt="" />
        </Reveal>
        <Reveal delay={80} className="coachdetail__body">
          <Link className="backlink" to="/coaches">← {t.pages.coach.back}</Link>
          <h1>{t.coaches.names[coach.id]}</h1>
          <p className="coachdetail__role">{t.coaches.role[coach.id]}</p>
          <p className="coachdetail__bio">{t.coaches.bio[coach.id]}</p>
          <p className="coachdetail__label">{t.pages.coach.programs}</p>
          <ul className="coachdetail__progs">
            {coach.programs.map((pid) => (
              <li key={pid}><Link to={`/programs/${pid}`}>{t.programs.items[pid].name}</Link></li>
            ))}
          </ul>
          <a className="btn btn--volt" href={`${SITE.order}${encodeURIComponent(t.join.waText)}`} target="_blank" rel="noreferrer">{t.pages.coach.cta}</a>
        </Reveal>
      </div>
    </div>
  );
}
