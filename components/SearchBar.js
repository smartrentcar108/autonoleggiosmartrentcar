import Form from "next/form";
import Icon from "./Icon";
import { CATEGORIES } from "@/lib/categories";

// Porta a /auto con date e categoria; lì si vedono solo le auto libere.
export default function SearchBar({ town, today }) {
  return (
    <Form action="/auto" className="search">
      <h2 className="slashes">Prenota la tua auto</h2>
      <label>Luogo di ritiro
        <span className="field"><Icon name="pin" /><input value={town} readOnly /></span>
      </label>
      <label>Data ritiro
        <span className="field"><Icon name="calendar" /><input type="date" name="dal" min={today} /></span>
      </label>
      <label>Data riconsegna
        <span className="field"><Icon name="calendar" /><input type="date" name="al" min={today} /></span>
      </label>
      <label>Categoria
        <span className="field"><Icon name="car" />
          <select name="cat" defaultValue="">
            <option value="">Tutte le auto</option>
            {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </span>
      </label>
      <button className="btn btn-brand"><Icon name="search" />Cerca disponibilità</button>
    </Form>
  );
}
