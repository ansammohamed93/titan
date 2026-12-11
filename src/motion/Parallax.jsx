import { useRef } from "react";
import { useViewVar } from "../hooks/useScrollMotion.js";

// العنصر بيتحرك رأسيًا بمقدار --shift وانت بتنزل، بنسبة عبوره الشاشة.
export default function Parallax({ children, shift = 90, className = "", as: Tag = "div", style }) {
  const ref = useRef(null);
  useViewVar(ref);
  return (
    <Tag
      ref={ref}
      className={`parallax ${className}`.trim()}
      style={{ "--shift": `${shift}px`, ...style }}
    >
      {children}
    </Tag>
  );
}
