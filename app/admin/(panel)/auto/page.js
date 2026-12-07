import { ConfirmButton, PhotoInput } from "@/components/AdminUI";
import CarLine from "@/components/CarLine";
import { requireAdmin } from "@/lib/auth";
import { getCars } from "@/lib/settings";
import { euro } from "@/lib/format";
import { deleteCar, saveCar } from "../../actions";

function CarForm({ car = {} }) {
  const field = (name, label, props = {}) => (
    <label>{label}<input name={name} defaultValue={car[name] ?? ""} {...props} /></label>
  );
  return (
    <form action={saveCar}>
      <input type="hidden" name="id" value={car.id || ""} />
      <div className="grid">
        {field("name", "Marca e modello", { required: true })}
        {field("category", "Categoria (City car, Compatta, SUV o Premium)", { list: "categorie" })}
        <datalist id="categorie"><option value="City car" /><option value="Compatta" /><option value="SUV" /><option value="Premium" /></datalist>
        {field("seats", "Posti", { type: "number", min: 1, max: 9 })}
        {field("transmission", "Cambio")}
        {field("fuel", "Alimentazione")}
        {field("plate", "Targa (non pubblica)")}
        {field("price_per_day", "Euro al giorno (vuoto: su richiesta)", { inputMode: "decimal" })}
        {field("position", "Ordine di comparsa", { type: "number" })}
        <label className="wide">Descrizione<textarea name="description" rows={2} defaultValue={car.description || ""} /></label>
        <label className="wide">Descrizione in inglese<textarea name="description_en" rows={2} defaultValue={car.description_en || ""} /></label>
        <PhotoInput />
        {car.image_id && <img className="thumb" src={`/media/${car.image_id}`} alt="Foto attuale" />}
        <label className="check wide"><input type="checkbox" name="active" defaultChecked={car.active ?? true} /> Visibile e prenotabile sul sito</label>
      </div>
      <div className="actions"><button className="btn btn-brand">{car.id ? "Salva auto" : "Aggiungi auto"}</button></div>
    </form>
  );
}

export default async function AdminCars({ searchParams }) {
  await requireAdmin();
  const [cars, q] = await Promise.all([getCars({ all: true }), searchParams]);
  return (
    <>
      <h1>Auto</h1>
      {q.salvato && <p className="saved" role="status">Salvato.</p>}
      <details className="panel"><summary>Aggiungi un&apos;auto</summary><CarForm /></details>
      {cars.map((c) => (
        <details className="panel car-row" key={c.id}>
          <summary>
            <span className="mini">{c.image_id ? <img src={`/media/${c.image_id}`} alt="" /> : <CarLine />}</span>
            <span>{c.name}<small>{[c.plate, c.price_per_day ? `${euro(c.price_per_day)} al giorno` : "Prezzo su richiesta"].filter(Boolean).join(" · ")}</small></span>
            {!c.active && <span className="pill">nascosta</span>}
          </summary>
          <CarForm car={c} />
          <form action={deleteCar} className="actions">
            <input type="hidden" name="id" value={c.id} />
            <ConfirmButton className="btn btn-line" message={`Eliminare ${c.name}?`}>Elimina auto</ConfirmButton>
          </form>
        </details>
      ))}
    </>
  );
}
