import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import Contacts from "./Contacts.jsx";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="container footer__in">
        <div className="footer__brand">
          <p className="footer__name">{t.common.name}</p>
          <p className="footer__about">{t.footer.about}</p>
          <p className="footer__city">{t.common.city}</p>
        </div>
        <div className="footer__col">
          <p className="footer__title">{t.footer.site}</p>
          <Link to="/programs" className="footer__link">{t.nav.programs}</Link>
          <Link to="/coaches" className="footer__link">{t.nav.coaches}</Link>
          <Link to="/pricing" className="footer__link">{t.nav.pricing}</Link>
          <Link to="/schedule" className="footer__link">{t.nav.schedule}</Link>
        </div>
        <div className="footer__col">
          <p className="footer__title">{t.footer.contact}</p>
          <Contacts />
          <p className="footer__title footer__title--gap">{t.footer.hours}</p>
          {t.visit.hours.map((line) => <p className="footer__hours" key={line}>{line}</p>)}
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} {t.common.name}</span>
      </div>
    </footer>
  );
}
