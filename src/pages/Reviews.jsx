import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Reveal from "../components/Reveal.jsx";

export default function Reviews() {
  const { t } = useLang();
  usePageTitle(t.testimonials.title);

  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page__head">
          <p className="mono">{t.testimonials.index}</p>
          <h1>{t.testimonials.title}</h1>
          <p className="page__lead">{t.testimonials.subtitle}</p>
        </header>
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
    </main>
  );
}
