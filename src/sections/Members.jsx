import Reveal from "../components/Reveal.jsx";
import { MEMBERS } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/members.css";

export default function Members() {
  const { t } = useLang();
  const m = t.members;
  return (
    <section className="members section">
      <div className="container">
        <Reveal className="members__head">
          <p className="eyebrow">{m.eyebrow}</p>
          <h2>{m.title}</h2>
          <p className="members__line">{m.line}</p>
        </Reveal>
        <div className="members__grid">
          {MEMBERS.map((member, i) => (
            <Reveal key={member.id} delay={i * 90} className="member">
              <p className="member__result">{member.result}</p>
              <p className="member__quote">{m.items[member.id].quote}</p>
              <p className="member__who">
                <strong>{m.items[member.id].name}</strong>
                <span>{m.since} {member.since}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
