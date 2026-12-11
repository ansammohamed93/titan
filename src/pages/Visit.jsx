import Reveal from "../components/Reveal.jsx";
import Contacts from "../components/Contacts.jsx";
import { img, SITE } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Visit() {
  const { t } = useLang();
  const v = t.visit;
  usePageTitle(t.pages.visit.title);
  return (
    <div className="page">
      <header className="page__head container">
        <p className="eyebrow">{v.eyebrow}</p>
        <h1>{t.pages.visit.title}</h1>
        <p className="page__line">{t.pages.visit.line}</p>
      </header>

      <div className="container visitpage">
        <Reveal className="visitpage__copy">
          <p className="visitpage__address">{v.address}</p>
          <p className="visitpage__label">{v.hoursLabel}</p>
          {v.hours.map((line) => <p key={line}>{line}</p>)}
          <p className="visitpage__label">{t.footer.contact}</p>
          <Contacts />
          <a className="btn btn--ghost" href={SITE.map} target="_blank" rel="noreferrer">{v.mapCta}</a>
        </Reveal>
        <Reveal delay={90} className="visitpage__photo">
          <img src={img("floor")} alt="" />
        </Reveal>
      </div>
    </div>
  );
}
