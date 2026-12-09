import { useState } from "react";
import { useLang } from "../hooks/useLang.jsx";

const LOAD = { muscle: 60, cut: 40, general: 30 };
const PLATE_H = [104, 96, 88, 80, 72, 64, 56];

export default function WeekBar() {
  const { t } = useLang();
  const plan = t.plan;
  const site = t.site;
  const [goal, setGoal] = useState(plan.goals[0].id);
  const [days, setDays] = useState([]);

  const plates = days.length;
  const load = LOAD[goal] || 30;
  const total = plates * load;
  const sag = plates === 0 ? 0 : 4 + plates * 6.5;
  const full = plates === 7;

  const toggleDay = (id) =>
    setDays((list) => (list.includes(id) ? list.filter((d) => d !== id) : [...list, id]));

  const goalLabel = plan.goals.find((g) => g.id === goal).label;
  const dayLabels = plan.days.filter((d) => days.includes(d.id)).map((d) => d.label);
  const message = [
    `${plan.title}`,
    `${plan.goalLabel}: ${goalLabel}`,
    dayLabels.join(" · "),
    `${plates} × ${load} = ${total} ${t.common.currency === "ج.م" ? "كجم" : "kg"}`,
  ].join("\n");

  const plateNodes = [];
  for (let i = 0; i < plates; i += 1) {
    const h = PLATE_H[i];
    const offset = i * 16;
    const y = 70 - h / 2 + sag * 0.1;
    plateNodes.push(
      <rect
        key={`l${i}`}
        className="bar__plate"
        x={108 + offset}
        y={y}
        width="12"
        height={h}
        rx="2"
        style={{ transition: "y .45s var(--ease), height .45s var(--ease)" }}
      />
    );
    plateNodes.push(
      <rect
        key={`r${i}`}
        className="bar__plate"
        x={880 - offset}
        y={y}
        width="12"
        height={h}
        rx="2"
        style={{ transition: "y .45s var(--ease), height .45s var(--ease)" }}
      />
    );
  }

  return (
    <div className="bar">
      <div className="bar__goals">
        <span className="bar__label">{plan.goalLabel}</span>
        {plan.goals.map((g) => (
          <button
            key={g.id}
            type="button"
            className={goal === g.id ? "chip is-on" : "chip"}
            aria-pressed={goal === g.id}
            onClick={() => setGoal(g.id)}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="bar__stage">
        <svg className="bar__svg" viewBox="0 0 1000 200" role="img" aria-label={plan.title}>
          <path
            className="bar__rod"
            d={`M40 70 Q500 ${70 + sag * 2} 960 70`}
            fill="none"
            style={{ transition: "d .5s var(--ease)" }}
          />
          <path className="bar__sleeve" d="M40 70 h60 M900 70 h60" />
          {plateNodes}
          <text className="bar__load" x="915" y="168" textAnchor="middle">
            {total}
          </text>
          <text className="bar__unit" x="915" y="192" textAnchor="middle">
            {t.common.currency === "ج.م" ? "كجم في الأسبوع" : "kg this week"}
          </text>
        </svg>
      </div>

      <div className="bar__days">
        {plan.days.map((d) => (
          <button
            key={d.id}
            type="button"
            className={days.includes(d.id) ? "day is-on" : "day"}
            aria-pressed={days.includes(d.id)}
            onClick={() => toggleDay(d.id)}
          >
            {d.short}
          </button>
        ))}
      </div>

      <div className="bar__foot">
        <p className="bar__line" dir="auto">
          {plates === 0 ? plan.hint : `${plates} ${plan.stats.sessions} · ${dayLabels.join(" · ")}`}
        </p>
        {full && <p className="bar__full">{plan.full}</p>}
        <a
          className={plates ? "bar__send" : "bar__send is-off"}
          href={plates ? `${site.whatsapp}?text=${encodeURIComponent(message)}` : undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={plates ? undefined : "true"}
        >
          {plan.actions.send}
        </a>
      </div>
    </div>
  );
}
