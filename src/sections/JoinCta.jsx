import Reveal from "../components/Reveal.jsx";
import { SITE } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/join.css";

export default function JoinCta() {
  const { t } = useLang();
  return (
    <section className="join">
      <div className="container join__in">
        <Reveal className="join__copy">
          <h2>{t.join.title}</h2>
          <p>{t.join.line}</p>
        </Reveal>
        <Reveal delay={120}>
          <a className="btn btn--dark" href={`${SITE.order}${encodeURIComponent(t.join.waText)}`} target="_blank" rel="noreferrer">{t.join.cta}</a>
        </Reveal>
      </div>
    </section>
  );
}
