import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { PLANS } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/pricing.css";

export default function Pricing() {
  const { t } = useLang();
  const p = t.pricing;
  return (
    <section className="pricing section">
      <div className="container">
        <Reveal className="pricing__head">
          <p className="eyebrow">{p.eyebrow}</p>
          <h2>{p.title}</h2>
          <p className="pricing__line">{p.line}</p>
        </Reveal>

        <div className="pricing__grid">
          {PLANS.map((plan, i) => {
            const item = p.plans[plan.id];
            return (
              <Reveal key={plan.id} delay={i * 80} className={`plan-card ${plan.popular ? "is-pop" : ""}`}>
                {plan.popular && <span className="plan-card__badge">{p.popular}</span>}
                <p className="plan-card__name">{item.name}</p>
                <p className="plan-card__price">{plan.price}<span>{t.common.currency} / {p.period}</span></p>
                <p className="plan-card__desc">{item.desc}</p>
                <ul className="plan-card__list">
                  {item.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <Link className={`btn ${plan.popular ? "btn--volt" : "btn--ghost"}`} to="/visit">{p.cta}</Link>
              </Reveal>
            );
          })}
        </div>
        <p className="pricing__note">{p.note}</p>
      </div>
    </section>
  );
}
