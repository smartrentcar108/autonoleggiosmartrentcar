import { DAYS, hoursLabel, itDate, todayRome } from "@/lib/format";

export default function Hours({ settings }) {
  const upcoming = settings.closedDates.filter((d) => d >= todayRome()).slice(0, 6);
  return (
    <>
      <dl className="hours">
        {DAYS.map((day, i) => (
          <div key={day}><dt>{day}</dt><dd>{hoursLabel(settings.hours[i])}</dd></div>
        ))}
      </dl>
      {upcoming.length > 0 && <p className="muted">Chiusure straordinarie: {upcoming.map(itDate).join(", ")}</p>}
    </>
  );
}
