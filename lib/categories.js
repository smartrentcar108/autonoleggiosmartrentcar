// Le quattro categorie della home. "match" collega la categoria scritta sulle auto in /admin.
export const CATEGORIES = [
  { id: "city", name: "City Car", text: "Perfette per la città", textEn: "Perfect for the city", match: /city|utilitaria/i },
  { id: "compatte", name: "Compatte", nameEn: "Compact", text: "Comfort e versatilità", textEn: "Comfort and versatility", match: /compatt|berlina/i },
  { id: "suv", name: "SUV", text: "Spazio e libertà", textEn: "Space and freedom", match: /suv|crossover/i },
  { id: "premium", name: "Premium", text: "Stile e prestazioni", textEn: "Style and performance", match: /premium|lusso|executive|sportiv/i },
];
export const findCategory = (id) => CATEGORIES.find((c) => c.id === id);

// Voci scritte in italiano nelle schede auto, tradotte per il sito inglese.
const SPECS_EN = {
  "city car": "City car", utilitaria: "City car", compatta: "Compact", berlina: "Saloon",
  manuale: "Manual", automatico: "Automatic", benzina: "Petrol", diesel: "Diesel",
  ibrida: "Hybrid", ibrido: "Hybrid", elettrica: "Electric", elettrico: "Electric", metano: "CNG", gpl: "LPG",
};
export const spec = (value, lang) => (lang === "en" && SPECS_EN[String(value).toLowerCase()]) || value;
