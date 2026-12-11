import { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal.jsx";
import { DAYS, PROGRAMS, SLOTS, TIMETABLE } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/schedule.css";

export default function Schedule() {
  const { t } = useLang();
  const s = t.schedule;
  const [filter, setFilter] = useState("all");
  const shown = (id) => (filter === "all" || filter === id ? id : null);

  return (
    <section className="schedule section">
      <div className="container">
        <Reveal className="schedule__head">
          <p className="eyebrow">{s.eyebrow}</p>
          <h2>{s.title}</h2>
          <p className="schedule__line">{s.line}</p>
        </Reveal>

        <div className="schedule__filters" role="group" aria-label={s.filterLabel}>
          <button type="button" className={`chip ${filter === "all" ? "is-on" : ""}`} onClick={() => setFilter("all")}>{s.all}</button>
          {PROGRAMS.map((p) => (
            <button key={p.id} type="button" className={`chip ${filter === p.id ? "is-on" : ""}`} onClick={() => setFilter(p.id)}>
              {t.programs.items[p.id].name}
            </button>
          ))}
        </div>

        <div className="timetable">
          <div className="timetable__head">
            <span />
            {DAYS.map((d) => <span key={d}>{s.days[d]}</span>)}
          </div>
          {SLOTS.map((slot) => (
            <div className="timetable__row" key={slot}>
              <span className="timetable__slot">{s.slots[slot]}</span>
              {DAYS.map((d) => {
                const id = TIMETABLE[d][slot];
                const shownId = id ? shown(id) : null;
                return (
                  <span key={d} className={`timetable__cell ${id ? "has" : ""} ${shownId ? "" : "is-dim"}`}>
                    {id ? t.programs.items[id].name : s.empty}
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        <Link className="morelink" to="/schedule">{s.more}<i /></Link>
      </div>
    </section>
  );
}
