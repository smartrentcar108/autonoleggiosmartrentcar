import { DAYS, telLink } from "./format";

// Indirizzo pubblico del sito: serve a canonical, sitemap e anteprime social.
export const siteUrl = () =>
  (process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
  ).replace(/\/+$/, "");

// "95100 Catania (CT)" -> { cap, town, province }
export function place(settings) {
  const m = /^\s*(\d{5})?[\s,-]*(.*?)(?:\s*\(([A-Za-z]{2})\)|[\s,]+([A-Z]{2}))?\s*$/.exec(settings.city || "") || [];
  return { cap: m[1] || "", town: m[2] || "", province: (m[3] || m[4] || "").toUpperCase() };
}
export const inTown = (settings) => (place(settings).town ? ` ${settings.lang === "en" ? "in" : "a"} ${place(settings).town}` : "");

const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// Dati strutturati dell'attività (schema.org AutoRental).
export function businessSchema(s) {
  const url = siteUrl();
  const { cap, town, province } = place(s);
  return {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "@id": `${url}/#attivita`,
    name: s.name,
    url,
    description: `${s.tagline}${inTown(s)}: ${s.about}`,
    telephone: telLink(s.phone).slice(4),
    email: s.email,
    vatID: s.vat ? `IT${s.vat}` : undefined,
    logo: `${url}${s.logoId ? `/media/${s.logoId}` : "/logo.png"}`,
    image: `${url}/og.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: s.address,
      addressLocality: town || undefined,
      addressRegion: province || undefined,
      postalCode: cap || undefined,
      addressCountry: "IT",
    },
    openingHoursSpecification: DAYS.flatMap((_, i) => {
      if (s.h24) return [{ "@type": "OpeningHoursSpecification", dayOfWeek: WEEK[i], opens: "00:00", closes: "23:59" }];
      const d = s.hours[i];
      return [[d.am1, d.am2], [d.pm1, d.pm2]]
        .filter(([a, b]) => a && b)
        .map(([opens, closes]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: WEEK[i], opens, closes }));
    }),
  };
}
