import { ConfirmButton, PhotoInput } from "@/components/AdminUI";
import { requireAdmin } from "@/lib/auth";
import { getCars } from "@/lib/settings";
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
        {field("category", "Categoria")}
        {field("seats", "Posti", { type: "number", min: 1, max: 9 })}
        {field("transmission", "Cambio")}
        {field("fuel", "Alimentazione")}
        {field("plate", "Targa (non pubblica)")}
        {field("price_per_day", "Euro al giorno (vuoto: su richiesta)", { inputMode: "decimal" })}
        {field("position", "Ordine di comparsa", { type: "number" })}
        <label className="wide">Descrizione<textarea name="description" rows={2} defaultValue={car.description || ""} /></label>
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
        <details className="panel" key={c.id}>
          <summary>{c.name}{c.plate && `, ${c.plate}`}{!c.active && " (nascosta)"}</summary>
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
