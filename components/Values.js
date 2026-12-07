import Icon from "./Icon";
import { pick } from "@/lib/i18n";

export default function Values({ conditions, lang }) {
  const t = pick(lang);
  const items = [
    ["calendar", t("Prenotazione semplice", "Easy booking"), t("Bastano nome, telefono e le date. Nessun pagamento online.", "Just your name, phone number and dates. No online payment.")],
    ["chat", t("Contatto diretto", "Direct contact"), t("Parli con noi al telefono o su WhatsApp, senza centralini.", "Talk to us by phone or WhatsApp, with no switchboard.")],
    ["shield", t("Condizioni chiare", "Clear terms"), conditions],
  ];
  return (
    <ul className="values">
      {items.map(([icon, title, text]) => (
        <li key={title}><span className="badge-icon"><Icon name={icon} /></span><h3>{title}</h3><p>{text}</p></li>
      ))}
    </ul>
  );
}
