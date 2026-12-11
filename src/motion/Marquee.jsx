// شريط بيلف على طول. المحتوى متكرر مرتين عشان اللف يبقى متصل.
export default function Marquee({ items, className = "", speed = 34, reverse = false }) {
  const run = (
    <div className="marquee__run" aria-hidden="true">
      {items.map((item, i) => (
        <span className="marquee__item" dir="auto" key={`${item}-${i}`}>
          {item}
          <i className="marquee__dot" />
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${reverse ? "marquee--reverse" : ""} ${className}`.trim()} style={{ "--speed": `${speed}s` }}>
      <div className="marquee__track">
        {run}
        {run}
      </div>
      <span className="visually-hidden">{items.join(" · ")}</span>
    </div>
  );
}
