import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Pricing() {
  const { t } = useLang();
  usePageTitle(t.nav.pricing);

  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page__head">
          <p className="mono">{t.pricing.index}</p>
          <h1>{t.pricing.title}</h1>
          <p className="page__lead">{t.pricing.subtitle}</p>
        </header>
        <div className="plans">
          {t.pricing.items.map((plan, i) => (
            <div key={plan.name} className={i === 1 ? "plan is-pop" : "plan"}>
              {i === 1 && <p className="plan__badge mono">{t.pricing.popular}</p>}
              <p className="plan__name">{plan.name}</p>
              <p className="plan__price">
                {plan.price}
                <span className="mono"> {t.common.currency} / {t.pricing.period}</span>
              </p>
              <p className="plan__desc">{plan.desc}</p>
              <ul className="plan__list">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link to="/contact" className={i === 1 ? "plan__cta btn" : "plan__cta btn btn--plain"}>{plan.cta}</Link>
            </div>
          ))}
        </div>
        <p className="page__note mono">{t.pricing.note}</p>
      </div>
    </main>
  );
}
