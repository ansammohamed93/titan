import { useRef } from "react";
import { useStageVar } from "../hooks/useScrollMotion.js";

// سكشن طويل بيتثبت فيه المحتوى، وبيكتب --p من صفر لواحد وانت بتنزل.
export default function ScrollStage({ children, height = 260, className = "", id, label }) {
  const ref = useRef(null);
  useStageVar(ref);
  return (
    <section
      id={id}
      ref={ref}
      aria-label={label}
      className={`stage ${className}`.trim()}
      style={{ "--stage": `${height}vh` }}
    >
      <div className="stage__pin">{children}</div>
    </section>
  );
}
