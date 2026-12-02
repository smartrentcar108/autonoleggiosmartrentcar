import { LogoAndColors } from "@/components/AdminUI";
import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { saveSite } from "../../actions";

export default async function AdminSite({ searchParams }) {
  await requireAdmin();
  const [s, q] = await Promise.all([getSettings(), searchParams]);
  const input = (name, label) => <label>{label}<input name={name} defaultValue={s[name]} /></label>;
  const area = (name, label) => <label className="wide">{label}<textarea name={name} rows={3} defaultValue={s[name]} /></label>;
  return (
    <>
      <h1>Informazioni sito</h1>
      {q.salvato && <p className="saved" role="status">Salvato. Le modifiche sono già sul sito.</p>}
      <form className="panel" action={saveSite} key={JSON.stringify(s)}>
        <h2>Logo e colori</h2>
        <LogoAndColors brand={s.colorBrand} ink={s.colorInk} silver={s.colorSilver} current={s.logoId ? `/media/${s.logoId}` : ""} />
        <h2>Attività e contatti</h2>
        <div className="grid">
          {input("name", "Nome attività")}{input("tagline", "Sottotitolo")}{input("owner", "Titolare")}{input("vat", "Partita IVA")}
          {input("phone", "Telefono")}{input("whatsapp", "Numero WhatsApp")}{input("email", "Email")}{input("address", "Indirizzo")}{input("city", "CAP, città e provincia")}
        </div>
        <h2>Testi</h2>
        <div className="grid">
          {area("heroTitle", "Titolo grande in home")}{area("heroText", "Testo sotto il titolo")}{area("about", "Presentazione")}{area("conditions", "Cosa serve per noleggiare")}
        </div>
        <div className="actions"><button className="btn btn-brand">Salva modifiche</button></div>
      </form>
    </>
  );
}
