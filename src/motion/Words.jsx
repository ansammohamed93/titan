// عنوان بيتقسم كلمات، وكل كلمة بتدخل لوحدها بترتيب.
export default function Words({ text, className = "", as: Tag = "span", step = 70, start = 0 }) {
  const words = String(text).split(" ");
  return (
    <Tag className={`words ${className}`.trim()}>
      {words.map((word, i) => (
        <span className="words__mask" key={`${word}-${i}`}>
          <span className="words__word" style={{ "--i": i, "--step": `${start + i * step}ms` }}>
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
