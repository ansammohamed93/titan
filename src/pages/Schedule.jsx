import { useState } from "react";
import Reveal from "../components/Reveal.jsx";
import { DAYS, PROGRAMS, SLOTS, TIMETABLE } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";

export default function Schedule() {
  const { t } = useLang();
  const s = t.schedule;
  const [filter, setFilter] = useState("all");
  usePageTitle(t.pages.schedule.title);
  const dim = (id) => id && filter !== "all" && filter !== id;

  return (
    <div className="page">
      <header className="page__head container">
        <p className="eyebrow">{s.eyebrow}</p>
        <h1>{t.pages.schedule.title}</h1>
        <p className="page__line">{t.pages.schedule.line}</p>
      </header>

      <div className="container">
        <div className="schedule__filters" role="group" aria-label={s.filterLabel}>
          <button type="button" className={`chip ${filter === "all" ? "is-on" : ""}`} onClick={() => setFilter("all")}>{s.all}</button>
          {PROGRAMS.map((p) => (
            <button key={p.id} type="button" className={`chip ${filter === p.id ? "is-on" : ""}`} onClick={() => setFilter(p.id)}>
              {t.programs.items[p.id].name}
            </button>
          ))}
        </div>

        <div className="timetable timetable--wide">
          <div className="timetable__head">
            <span />
            {DAYS.map((d) => <span key={d}>{s.days[d]}</span>)}
          </div>
          {SLOTS.map((slot) => (
            <div className="timetable__row" key={slot}>
              <span className="timetable__slot">{s.slots[slot]}</span>
              {DAYS.map((d) => {
                const id = TIMETABLE[d][slot];
                return (
                  <span key={d} className={`timetable__cell ${id ? "has" : ""} ${dim(id) ? "is-dim" : ""}`}>
                    {id ? t.programs.items[id].name : s.empty}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <p className="page__note">{s.line}</p>
      </div>
    </div>
  );
}
