import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import Contacts from "../components/Contacts.jsx";
import Parallax from "../motion/Parallax.jsx";
import { img, SITE } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/visit.css";

export default function Visit() {
  const { t } = useLang();
  const v = t.visit;
  return (
    <section className="visit section">
      <div className="container visit__in">
        <Reveal className="visit__copy">
          <p className="eyebrow">{v.eyebrow}</p>
          <h2>{v.title}</h2>
          <p className="visit__line">{v.line}</p>
          <p className="visit__address">{v.address}</p>
          <p className="visit__label">{v.hoursLabel}</p>
          {v.hours.map((line) => <p className="visit__hours" key={line}>{line}</p>)}
          <div className="visit__row">
            <Contacts />
            <a className="morelink" href={SITE.map} target="_blank" rel="noreferrer">{v.mapCta}<i /></a>
          </div>
          <Link className="morelink" to="/visit">{v.more}<i /></Link>
        </Reveal>

        <Parallax className="visit__photo" shift={80}>
          <img src={img("floor")} alt="" loading="lazy" />
        </Parallax>
      </div>
    </section>
  );
}
