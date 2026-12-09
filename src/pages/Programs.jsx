import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Programs() {
  const { t } = useLang();
  usePageTitle(t.nav.programs);

  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page__head">
          <p className="mono">{t.programs.index}</p>
          <h1>{t.programs.title}</h1>
          <p className="page__lead">{t.programs.subtitle}</p>
        </header>
        <ul className="rows">
          {t.programs.items.map((item, i) => (
            <li key={item.id} className="row">
              <Link to={`/programs/${item.id}`} className="row__link">
                <span className="row__num mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="row__title">{item.title}</span>
                <span className="row__meta mono">{item.meta}</span>
                <span className="row__arrow" aria-hidden="true">↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
