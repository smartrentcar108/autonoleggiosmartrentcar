import Link from "next/link";
import CarLine from "./CarLine";
import { euro } from "@/lib/format";
import { localePath, pick } from "@/lib/i18n";
import { spec } from "@/lib/categories";

export default function CarCard({ car, lang }) {
  const t = pick(lang);
  const specs = [spec(car.category, lang), car.seats && `${car.seats} ${t("posti", "seats")}`, spec(car.transmission, lang), spec(car.fuel, lang)].filter(Boolean);
  const description = t(car.description, car.description_en);
  return (
    <article className="car">
      <div className="car-photo">
        {car.image_id ? <img src={`/media/${car.image_id}`} alt={car.name} loading="lazy" /> : <CarLine />}
      </div>
      <div className="car-body">
        <h3>{car.name}</h3>
        <ul className="specs">{specs.map((s) => <li key={s}>{s}</li>)}</ul>
        {description && <p>{description}</p>}
        <div className="car-foot">
          <span className="price">{car.price_per_day ? <><b>{euro(car.price_per_day)}</b> {t("al giorno", "per day")}</> : t("Prezzo su richiesta", "Price on request")}</span>
          <Link className="btn btn-ink" href={localePath(lang, `/auto?scegli=${car.id}#prenota`)}>{t("Prenota", "Book")}</Link>
        </div>
      </div>
    </article>
  );
}
