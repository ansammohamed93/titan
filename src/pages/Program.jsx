import { Link, useParams } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { COACHES, PROGRAMS, SITE } from "../content/data.js";
import { PAGES } from "../content/program-pages.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Program() {
  const { t, isAr } = useLang();
  const { id } = useParams();
  const program = PROGRAMS.find((p) => p.id === id) || PROGRAMS[0];
  const item = t.programs.items[program.id];
  const page = (isAr ? PAGES.ar : PAGES.en)[program.id];
  const coach = COACHES.find((c) => c.id === page.coach);
  usePageTitle(item.name);

  return (
    <div className="page">
      <header className="detail">
        <img className="detail__bg" src={program.photo} alt="" />
        <div className="container detail__in">
          <Link className="backlink" to="/programs">← {t.pages.program.back}</Link>
          <h1>{item.name}</h1>
          <p className="detail__line">{item.line}</p>
          <p className="detail__meta">{item.meta}</p>
        </div>
      </header>

      <div className="container detail__body">
        <Reveal className="detail__col">
          <h2>{t.pages.program.inside}</h2>
          <ul className="ticks">
            {page.points.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </Reveal>

        <Reveal delay={90} className="detail__col">
          <h2>{t.pages.program.split}</h2>
          <ol className="split">
            {page.split.map((row) => <li key={row}>{row}</li>)}
          </ol>
        </Reveal>
      </div>

      <div className="container detail__foot">
        <Link to={`/coaches/${coach.id}`} className="coachlink">
          <img src={coach.photo} alt="" loading="lazy" />
          <span>
            <small>{t.pages.program.coach}</small>
            <strong>{t.coaches.names[coach.id]}</strong>
          </span>
        </Link>
        <a className="btn btn--volt" href={`${SITE.order}${encodeURIComponent(t.join.waText)}`} target="_blank" rel="noreferrer">{t.pages.program.cta}</a>
      </div>
    </div>
  );
}
