import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { useTheme } from "../hooks/useTheme.jsx";

const links = [
  ["/", "home"],
  ["/programs", "programs"],
  ["/coaches", "coaches"],
  ["/pricing", "pricing"],
  ["/reviews", "reviews"],
  ["/contact", "join"],
];

export default function Header() {
  const { t, toggle } = useLang();
  const { isDark, toggle: toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="head">
      <div className="head__in">
        <Link to="/" className="mark">
          <span className="mark__name">{t.common.studioName}</span>
          <span className="mark__suf">{t.common.suffix}</span>
        </Link>

        <nav className="head__nav">
          {links.map(([to, key]) => (
            <NavLink key={to} to={to} end={to === "/"} className="head__link">
              {t.nav[key]}
            </NavLink>
          ))}
        </nav>

        <div className="head__tools">
          <button type="button" className="tool" onClick={toggle} aria-label={t.common.langLabel}>
            {t.common.langLabel}
          </button>
          <button
            type="button"
            className="tool tool--icon"
            onClick={toggleTheme}
            aria-label={isDark ? t.common.themeToLight : t.common.themeToDark}
          >
            {isDark ? "☀" : "☾"}
          </button>
          <Link to="/contact" className="head__cta">
            {t.common.join}
          </Link>
          <button
            type="button"
            className="head__menu"
            aria-expanded={open}
            aria-label={t.common.menu}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className={open ? "drawer is-open" : "drawer"}>
        {links.map(([to, key]) => (
          <NavLink key={to} to={to} end={to === "/"} className="drawer__link">
            {t.nav[key]}
          </NavLink>
        ))}
      </div>
    </header>
  );
}
