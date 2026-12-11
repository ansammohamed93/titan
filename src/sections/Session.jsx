import { useRef } from "react";
import Reveal from "../components/Reveal.jsx";
import { useViewVar } from "../hooks/useScrollMotion.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/session.css";

// الخط بيتملأ وانت بتنزل، وكل خطوة بتدخل معاه.
export default function Session() {
  const { t } = useLang();
  const ref = useRef(null);
  useViewVar(ref);
  const s = t.session;

  return (
    <section className="session section" ref={ref}>
      <div className="container">
        <Reveal className="session__head">
          <p className="eyebrow">{s.eyebrow}</p>
          <h2>{s.title}</h2>
          <p className="session__line">{s.line}</p>
        </Reveal>

        <div className="session__track">
          <span className="session__fill" aria-hidden="true" />
          {s.steps.map((step, i) => (
            <div className={`step step--${i}`} key={step.name}>
              <span className="step__dot" aria-hidden="true" />
              <span className="step__time">{step.t}′</span>
              <strong>{step.name}</strong>
              <small>{step.line}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
