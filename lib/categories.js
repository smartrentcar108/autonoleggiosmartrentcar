// Le quattro categorie della home. "match" collega la categoria scritta sulle auto in /admin.
export const CATEGORIES = [
  { id: "city", name: "City Car", text: "Perfette per la città", match: /city|utilitaria/i },
  { id: "compatte", name: "Compatte", text: "Comfort e versatilità", match: /compatt|berlina/i },
  { id: "suv", name: "SUV", text: "Spazio e libertà", match: /suv|crossover/i },
  { id: "premium", name: "Premium", text: "Stile e prestazioni", match: /premium|lusso|executive|sportiv/i },
];
export const findCategory = (id) => CATEGORIES.find((c) => c.id === id);
