import { SITE } from "../content/data.js";
import { useLang } from "../hooks/useLang.jsx";

const ICONS = {
  whatsapp: "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20Zm4.5-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.1-.2 0-.4.1-.5l.6-.7c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.4-.3.3-.9 1-.9 2.2 0 1.3.9 2.5 1 2.7.1.2 1.7 2.7 4.2 3.7 2 .8 2.4.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3Z",
  call: "M6.6 3h2.2c.5 0 .9.3 1 .8l.7 2.7c.1.4 0 .8-.4 1l-1.5 1a11 11 0 0 0 5 5l1-1.5c.2-.3.6-.5 1-.4l2.7.7c.5.1.8.5.8 1v2.2c0 1-.8 1.9-1.9 1.9A15.9 15.9 0 0 1 4.7 4.9C4.7 3.8 5.6 3 6.6 3Z",
  email: "M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5v-11Zm2.2-.5 6.8 5.2L18.8 6H5.2Z",
  map: "M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z",
};

// أيقونات التواصل بس، من غير كلام ولا كريدت.
export default function Contacts({ className = "" }) {
  const { isAr } = useLang();
  const links = [
    { key: "whatsapp", href: SITE.whatsapp, label: isAr ? "واتساب" : "WhatsApp", out: true },
    { key: "call", href: SITE.phoneHref, label: isAr ? "اتصل بينا" : "Call us" },
    { key: "email", href: `mailto:${SITE.email}`, label: isAr ? "إيميل" : "Email" },
    { key: "map", href: SITE.map, label: isAr ? "الخريطة" : "Map", out: true },
  ];
  return (
    <ul className={`contacts ${className}`.trim()}>
      {links.map((link) => (
        <li key={link.key}>
          <a href={link.href} target={link.out ? "_blank" : undefined} rel="noreferrer" aria-label={link.label} title={link.label}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={ICONS[link.key]} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
