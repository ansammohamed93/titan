import Parallax from "../motion/Parallax.jsx";
import Reveal from "../components/Reveal.jsx";
import { MOSAIC } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/mosaic.css";

// شبكة صور بسرعات مختلفة: كل صورة بتتحرك لوحدها.
export default function Mosaic() {
  const { t } = useLang();
  return (
    <section className="mosaic section" aria-label={t.mosaic.line}>
      <div className="container mosaic__in">
        <Reveal as="p" className="mosaic__line">{t.mosaic.line}</Reveal>
        <div className="mosaic__grid">
          {MOSAIC.map((shot) => (
            <Parallax key={shot.id} className={`mosaic__cell mosaic__cell--${shot.ratio}`} shift={shot.shift}>
              <img src={shot.src} alt="" loading="lazy" decoding="async" />
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}
