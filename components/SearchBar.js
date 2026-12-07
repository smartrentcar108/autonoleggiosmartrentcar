import Form from "next/form";
import Icon from "./Icon";
import { CATEGORIES } from "@/lib/categories";
import { localePath, pick } from "@/lib/i18n";

// Porta a /auto con date e categoria; lì si vedono solo le auto libere.
export default function SearchBar({ town, today, lang }) {
  const t = pick(lang);
  return (
    <Form action={localePath(lang, "/auto")} className="search">
      <h2 className="slashes">{t("Prenota la tua auto", "Book your car")}</h2>
      <label>{t("Luogo di ritiro", "Pick-up location")}
        <span className="field"><Icon name="pin" /><input value={town} readOnly /></span>
      </label>
      <label>{t("Data ritiro", "Pick-up date")}
        <span className="field"><Icon name="calendar" /><input type="date" name="dal" min={today} /></span>
      </label>
      <label>{t("Data riconsegna", "Return date")}
        <span className="field"><Icon name="calendar" /><input type="date" name="al" min={today} /></span>
      </label>
      <label>{t("Categoria", "Category")}
        <span className="field"><Icon name="car" />
          <select name="cat" defaultValue="">
            <option value="">{t("Tutte le auto", "All cars")}</option>
            {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{t(c.name, c.nameEn || c.name)}</option>)}
          </select>
        </span>
      </label>
      <button className="btn btn-brand"><Icon name="search" />{t("Cerca disponibilità", "Check availability")}</button>
    </Form>
  );
}
