import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { PLANS } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Pricing() {
  const { t } = useLang();
  usePageTitle(t.pages.pricing.title);
  return (
    <div className="page">
      <header className="page__head container">
        <p className="eyebrow">{t.pricing.eyebrow}</p>
        <h1>{t.pages.pricing.title}</h1>
        <p className="page__line">{t.pages.pricing.line}</p>
      </header>

      <div className="container pricing__grid">
        {PLANS.map((plan, i) => {
          const item = t.pricing.plans[plan.id];
          return (
            <Reveal key={plan.id} delay={i * 70} className={`plan-card ${plan.popular ? "is-pop" : ""}`}>
              {plan.popular && <span className="plan-card__badge">{t.pricing.popular}</span>}
              <p className="plan-card__name">{item.name}</p>
              <p className="plan-card__price">{plan.price}<span>{t.common.currency} / {t.pricing.period}</span></p>
              <p className="plan-card__desc">{item.desc}</p>
              <ul className="plan-card__list">{item.features.map((f) => <li key={f}>{f}</li>)}</ul>
              <Link className={`btn ${plan.popular ? "btn--volt" : "btn--ghost"}`} to="/visit">{t.pricing.cta}</Link>
            </Reveal>
          );
        })}
      </div>
      <p className="container pricing__note">{t.pricing.note}</p>
    </div>
  );
}
