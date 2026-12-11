import { useMemo, useState } from "react";
import Reveal from "../components/Reveal.jsx";
import { DAYS, SITE } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/plan.css";

// القسم التفاعلي بتاع الموقع: تبني أسبوعك بإيدك.
const BLOCKS = [
  { id: "push", group: "push", min: 55 },
  { id: "pull", group: "pull", min: 55 },
  { id: "legs", group: "legs", min: 60 },
  { id: "core", group: "core", min: 25 },
  { id: "conditioning", group: "conditioning", min: 30 },
];

const GROUPS = ["push", "pull", "legs", "core", "conditioning"];
const EMPTY = DAYS.reduce((acc, d) => ({ ...acc, [d]: [] }), {});

export default function Plan() {
  const { t, isAr } = useLang();
  const p = t.plan;
  const [goal, setGoal] = useState(p.goals[0].id);
  const [block, setBlock] = useState("push");
  const [week, setWeek] = useState(EMPTY);

  const stats = useMemo(() => {
    const all = DAYS.flatMap((d) => week[d]);
    const counts = GROUPS.reduce((acc, g) => ({ ...acc, [g]: all.filter((id) => BLOCKS.find((b) => b.id === id)?.group === g).length }), {});
    const minutes = all.reduce((sum, id) => sum + (BLOCKS.find((b) => b.id === id)?.min || 0), 0);
    const rest = DAYS.filter((d) => week[d].length === 0).length;
    return { all, counts, minutes, rest, sessions: all.length };
  }, [week]);

  const tip = useMemo(() => {
    if (stats.sessions === 0) return null;
    if (stats.sessions < 3) return p.tips.low;
    if (stats.rest === 0) return p.tips.rest;
    if (stats.counts.legs === 0) return p.tips.legs;
    if (stats.counts.push > stats.counts.pull + 1) return p.tips.pull;
    if (stats.counts.pull > stats.counts.push + 1) return p.tips.push;
    return p.tips.ok;
  }, [stats, p.tips]);

  const add = (day) => {
    setWeek((w) => (w[day].includes(block) ? w : { ...w, [day]: [...w[day], block] }));
  };
  const remove = (day, index) => {
    setWeek((w) => ({ ...w, [day]: w[day].filter((_, i) => i !== index) }));
  };

  const waLink = () => {
    const lines = DAYS.map((d) => {
      const names = week[d].map((id) => BLOCKS.find((b) => b.id === id).id);
      const label = t.schedule.days[d];
      const text = names.length ? names.map((id) => p.groups[id]).join(" + ") : p.empty;
      return `${label}: ${text}`;
    });
    const body = [p.waIntro, `${p.waGoal}: ${p.goals.find((g) => g.id === goal).label}`, ...lines].join("\n");
    return `${SITE.whatsapp}?text=${encodeURIComponent(body)}`;
  };

  return (
    <section className="plan section">
      <div className="container">
        <Reveal className="plan__head">
          <p className="eyebrow">{p.eyebrow}</p>
          <h2>{p.title}</h2>
          <p className="plan__line">{p.line}</p>
        </Reveal>

        <div className="plan__goals" role="group" aria-label={p.goalLabel}>
          {p.goals.map((g) => (
            <button key={g.id} type="button" className={`chip ${goal === g.id ? "is-on" : ""}`} onClick={() => setGoal(g.id)}>
              {g.label}
            </button>
          ))}
        </div>

        <div className="plan__board">
          <div className="plan__palette" role="group" aria-label={p.palette}>
            {BLOCKS.map((b) => (
              <button key={b.id} type="button" className={`block block--${b.group} ${block === b.id ? "is-on" : ""}`} onClick={() => setBlock(b.id)}>
                <span>{p.groups[b.group]}</span>
                <small>{b.min}′</small>
              </button>
            ))}
          </div>

          <p className="plan__hint">{p.hint}</p>

          <div className="plan__week">
            {DAYS.map((d) => (
              <div className={`day ${week[d].length ? "has" : ""}`} key={d}>
                <button type="button" className="day__top" onClick={() => add(d)} aria-label={`${p.palette} ${t.schedule.days[d]}`}>
                  <span className="day__name">{t.schedule.days[d]}</span>
                  <span className="day__plus" aria-hidden="true">+</span>
                </button>
                <div className="day__slots">
                  {week[d].length === 0 && <span className="day__empty">{p.empty}</span>}
                  {week[d].map((id, i) => {
                    const b = BLOCKS.find((x) => x.id === id);
                    return (
                      <button type="button" key={`${id}-${i}`} className={`slot slot--${b.group}`} onClick={() => remove(d, i)} title={p.remove} aria-label={`${p.remove}: ${p.groups[b.group]}`}>
                        {p.groups[b.group]}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="plan__read">
            <div className="plan__bars">
              {GROUPS.map((g) => {
                const share = stats.sessions ? Math.round((stats.counts[g] / stats.sessions) * 100) : 0;
                return (
                  <div className={`bar bar--${g}`} key={g}>
                    <span className="bar__name">{p.groups[g]}</span>
                    <span className="bar__track"><i style={{ width: `${share}%` }} /></span>
                    <span className="bar__num">{stats.counts[g]}</span>
                  </div>
                );
              })}
            </div>

            <div className="plan__total">
              <strong>{stats.sessions}</strong><span>{p.totals.sessions}</span>
              <strong>{stats.minutes}</strong><span>{p.totals.minutes}</span>
              <strong>{stats.rest}</strong><span>{p.totals.rest}</span>
            </div>

            <p className={`plan__tip ${tip === p.tips.ok ? "is-ok" : ""}`}>{tip || p.hint}</p>

            <div className="plan__actions">
              <a className="btn btn--volt" href={waLink()} target="_blank" rel="noreferrer">{p.send}</a>
              <button type="button" className="btn btn--ghost" onClick={() => setWeek(EMPTY)}>{p.reset}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
