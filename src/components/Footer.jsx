import { Link } from "react-router-dom";
import { useLang } from "../hooks/useLang.jsx";
import Contacts from "./Contacts.jsx";

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="foot">
      <div className="wrap foot__in">
        <div>
          <p className="foot__name">{t.common.studioName}</p>
          <p className="foot__about">{t.footer.about}</p>
          <p className="foot__city">{t.common.city}</p>
        </div>
        <div>
          <p className="foot__title">{t.footer.linksTitle}</p>
          <Link to="/programs" className="foot__link">{t.nav.programs}</Link>
          <Link to="/coaches" className="foot__link">{t.nav.coaches}</Link>
          <Link to="/pricing" className="foot__link">{t.nav.pricing}</Link>
        </div>
        <div>
          <p className="foot__title">{t.footer.contactTitle}</p>
          <Contacts onBlock />
        </div>
      </div>
      <div className="wrap foot__bottom">
        <span>© {new Date().getFullYear()} {t.common.studioName}. {t.footer.rights}</span>
        <span>Designed and developed by {t.site.designer}</span>
      </div>
    </footer>
  );
}
