import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import WeekBar from "../components/WeekBar.jsx";
import Reveal from "../components/Reveal.jsx";
import "../styles/home.css";
import LightHero from "../hero/LightHero.jsx";
import { site } from "../hero/titan.js";
import { useTheme } from "../hooks/useTheme.jsx";
import "../hero/titan.css";

const base = import.meta.env.BASE_URL;

export default function Home() {
  const { t, dir } = useLang();
  const { isDark } = useTheme();
  usePageTitle(null);
  const hero = t.hero;

  return (
    <main id="main">
      <LightHero site={site} dark={isDark} rtl={dir === "rtl"}>
        <p className="hero__tag"><span className="mono">01</span>{t.common.city}</p>
        <h1 className="hero__title">{hero.title}<span className="hero__accent">{hero.titleAccent}</span></h1>
        <p className="hero__text">{hero.text}</p>
      </LightHero>
      <div className="wrap"><WeekBar /></div>

      <section className="band">
        <div className="wrap">
          <div className="band__head">
            <p className="mono">{t.programs.index}</p>
            <h2>{t.programs.title}</h2>
          </div>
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
      </section>

      <section className="band band--alt">
        <div className="wrap">
          <div className="band__head">
            <p className="mono">{t.coaches.index}</p>
            <h2>{t.coaches.title}</h2>
          </div>
          <div className="coachgrid">
            {t.coaches.items.map((coach) => (
              <Reveal key={coach.id} className="coachcard">
                <Link to={`/coaches/${coach.id}`}>
                  <img src={base + coach.image} alt={coach.name} />
                  <p className="coachcard__name">{coach.name}</p>
                  <p className="coachcard__role">{coach.role}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="band__head">
            <p className="mono">{t.pricing.index}</p>
            <h2>{t.pricing.title}</h2>
          </div>
          <div className="plans">
            {t.pricing.items.map((plan, i) => (
              <div key={plan.name} className={i === 1 ? "plan is-pop" : "plan"}>
                <p className="plan__name">{plan.name}</p>
                <p className="plan__price">
                  {plan.price}
                  <span className="mono"> {t.common.currency}</span>
                </p>
                <p className="plan__desc">{plan.desc}</p>
                <ul className="plan__list">
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link to="/contact" className="plan__cta">{plan.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band--alt">
        <div className="wrap">
          <div className="band__head">
            <p className="mono">{t.testimonials.index}</p>
            <h2>{t.testimonials.title}</h2>
          </div>
          <div className="quotes">
            {t.testimonials.items.map((item) => (
              <Reveal key={item.name} className="quote">
                <p className="quote__result">{item.result}</p>
                <p className="quote__text">{item.quote}</p>
                <p className="quote__who mono">
                  {item.name} · {item.meta}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
