import { Link, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

const base = import.meta.env.BASE_URL;

export default function Coach() {
  const { t } = useLang();
  const { id } = useParams();
  const coach = t.coaches.items.find((c) => c.id === id) || t.coaches.items[0];
  usePageTitle(coach.name);
  const others = t.coaches.items.filter((c) => c.id !== coach.id);

  return (
    <main id="main" className="page">
      <div className="wrap">
        <p className="crumb mono">
          <Link to="/coaches">{t.nav.coaches}</Link> / {coach.name}
        </p>
        <div className="coach">
          <img className="coach__photo" src={base + coach.image} alt={coach.name} />
          <div>
            <h1>{coach.name}</h1>
            <p className="coach__role">{coach.role}</p>
            <p className="coach__bio">{coach.bio}</p>
            <p className="mono coach__tags">{coach.tags.join(" · ")}</p>
            <Link to="/contact" className="btn">{t.common.join}</Link>
          </div>
        </div>
        <div className="also__grid">
          {others.map((other) => (
            <Link key={other.id} to={`/coaches/${other.id}`} className="also__card">
              <img src={base + other.image} alt={other.name} />
              <p className="also__title">{other.name}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
