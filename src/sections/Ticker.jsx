import Marquee from "../motion/Marquee.jsx";
import { useLang } from "../hooks/useLang.jsx";
import "../styles/ticker.css";

export default function Ticker() {
  const { t } = useLang();
  return (
    <section className="ticker" aria-label={t.common.name}>
      <Marquee items={t.ticker} speed={40} />
    </section>
  );
}
