import Link from "next/link";
import CarLine from "./CarLine";
import { euro } from "@/lib/format";

export default function CarCard({ car }) {
  const specs = [car.category, car.seats && `${car.seats} posti`, car.transmission, car.fuel].filter(Boolean);
  return (
    <article className="car">
      <div className="car-photo">
        {car.image_id ? <img src={`/media/${car.image_id}`} alt={car.name} loading="lazy" /> : <CarLine />}
      </div>
      <div className="car-body">
        <h3>{car.name}</h3>
        <ul className="specs">{specs.map((s) => <li key={s}>{s}</li>)}</ul>
        {car.description && <p>{car.description}</p>}
        <div className="car-foot">
          <span className="price">{car.price_per_day ? <><b>{euro(car.price_per_day)}</b> al giorno</> : "Prezzo su richiesta"}</span>
          <Link className="btn btn-ink" href={`/auto?scegli=${car.id}#prenota`}>Prenota</Link>
        </div>
      </div>
    </article>
  );
}
