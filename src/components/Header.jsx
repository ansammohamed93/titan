import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import { useTheme } from "../hooks/useTheme.jsx";
import { useScrolled } from "../hooks/useScrolled.js";

const ROUTES = [
  ["home", "/"], ["programs", "/programs"], ["coaches", "/coaches"],
  ["pricing", "/pricing"], ["schedule", "/schedule"], ["visit", "/visit"],
];

export default function Header() {
  const { t, toggle } = useLang();
  const { isDark, toggle: toggleTheme } = useTheme();
  const scrolled = useScrolled(20);
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const { pathname } = useLocation();
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e) => { if (e.key === "Escape") close(); };
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) close(); };
    window.addEventListener("scroll", close, { passive: true });
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("scroll", close);
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`header ${scrolled ? "is-solid" : ""} ${overHero ? "is-over" : ""}`.trim()} ref={ref}>
      <div className="container header__in">
        <Link to="/" className="header__brand" onClick={() => setOpen(false)}>
          <svg className="header__mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M1 1h22v7h-7.6v15h-6.8V8H1z" /></svg>
          <span className="header__name">
            <strong>{t.common.name}</strong>
            <small>{t.common.suffix}</small>
          </span>
        </Link>

        <nav className={`header__nav ${open ? "is-open" : ""}`}>
          {ROUTES.map(([key, to]) => (
            <NavLink key={to} to={to} end={to === "/"} className="header__link">{t.nav[key]}</NavLink>
          ))}
        </nav>

        <div className="header__tools">
          <button type="button" className="tool" onClick={toggle} aria-label={t.common.langLabel}>{t.common.langLabel}</button>
          <button type="button" className="tool tool--icon" onClick={toggleTheme} aria-label={isDark ? t.common.themeLight : t.common.themeDark}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              {isDark ? <><circle cx="12" cy="12" r="4.2" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19" /></> : <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />}
            </svg>
          </button>
          <button type="button" className="header__burger" onClick={() => setOpen((o) => !o)} aria-label={open ? t.common.close : t.common.menu} aria-expanded={open}>
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  );
}
