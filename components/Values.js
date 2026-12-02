import Icon from "./Icon";

export default function Values({ conditions }) {
  const items = [
    ["calendar", "Prenotazione semplice", "Bastano nome, telefono e le date. Nessun pagamento online."],
    ["chat", "Contatto diretto", "Parli con noi al telefono o su WhatsApp, senza centralini."],
    ["shield", "Condizioni chiare", conditions],
  ];
  return (
    <ul className="values">
      {items.map(([icon, title, text]) => (
        <li key={title}><span className="badge-icon"><Icon name={icon} /></span><h3>{title}</h3><p>{text}</p></li>
      ))}
    </ul>
  );
}
