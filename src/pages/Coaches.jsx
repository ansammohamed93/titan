import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Reveal from "../components/Reveal.jsx";

const base = import.meta.env.BASE_URL;

export default function Coaches() {
  const { t } = useLang();
  usePageTitle(t.nav.coaches);

  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page__head">
          <p className="mono">{t.coaches.index}</p>
          <h1>{t.coaches.title}</h1>
          <p className="page__lead">{t.coaches.subtitle}</p>
        </header>
        <div className="team">
          {t.coaches.items.map((coach) => (
            <Reveal key={coach.id} className="team__item">
              <Link to={`/coaches/${coach.id}`} className="team__link">
                <img src={base + coach.image} alt={coach.name} />
                <div>
                  <p className="team__name">{coach.name}</p>
                  <p className="team__role">{coach.role}</p>
                  <p className="team__bio">{coach.bio}</p>
                  <p className="team__tags mono">{coach.tags.join(" · ")}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
