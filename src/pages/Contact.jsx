import { useLang } from "../hooks/useLang.jsx";
import { usePageTitle } from "../hooks/usePageTitle.js";
import Contacts from "../components/Contacts.jsx";

export default function Contact() {
  const { t } = useLang();
  usePageTitle(t.nav.join);

  return (
    <main id="main" className="page">
      <div className="wrap">
        <header className="page__head">
          <p className="mono">{t.join.index}</p>
          <h1>{t.join.title}</h1>
          <p className="page__lead">{t.join.subtitle}</p>
        </header>
        <div className="contactbox">
          <Contacts />
          <p className="contactbox__city mono">{t.common.city}</p>
        </div>
      </div>
    </main>
  );
}
