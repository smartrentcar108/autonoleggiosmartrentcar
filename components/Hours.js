import { DAYS, DAYS_EN, hoursLabel, itDate, todayRome } from "@/lib/format";
import { pick } from "@/lib/i18n";

export default function Hours({ settings }) {
  const t = pick(settings.lang);
  const upcoming = settings.closedDates.filter((d) => d >= todayRome()).slice(0, 6);
  return (
    <>
      {settings.h24 ? (
        <p><strong>{t("Aperto 24 ore su 24, 7 giorni su 7", "Open 24 hours a day, 7 days a week")}</strong></p>
      ) : (
        <dl className="hours">
          {(settings.lang === "en" ? DAYS_EN : DAYS).map((day, i) => (
            <div key={day}><dt>{day}</dt><dd>{hoursLabel(settings.hours[i], settings.lang)}</dd></div>
          ))}
        </dl>
      )}
      {upcoming.length > 0 && <p className="muted">{t("Chiusure straordinarie", "Special closures")}: {upcoming.map(itDate).join(", ")}</p>}
    </>
  );
}
