import { Link, useParams } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Program() {
  const { t } = useLang();
  const { id } = useParams();
  const item = t.programs.items.find((p) => p.id === id) || t.programs.items[0];
  usePageTitle(item.title);
  const others = t.programs.items.filter((p) => p.id !== item.id).slice(0, 3);

  return (
    <main id="main" className="page">
      <div className="wrap">
        <p className="crumb mono">
          <Link to="/programs">{t.nav.programs}</Link> / {item.title}
        </p>
        <header className="page__head">
          <h1>{item.title}</h1>
          <p className="mono page__meta">{item.meta}</p>
          <p className="page__lead">{item.text}</p>
          <Link to="/contact" className="btn">{t.common.join}</Link>
        </header>

        <section className="also">
          <div className="also__grid">
            {others.map((other) => (
              <Link key={other.id} to={`/programs/${other.id}`} className="also__card">
                <p className="also__title">{other.title}</p>
                <p className="also__meta mono">{other.meta}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
