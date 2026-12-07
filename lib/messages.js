// Testi dei messaggi WhatsApp. Devono essere identici ai modelli approvati da Meta (vedi WHATSAPP.md).
export const TEMPLATES = {
  prenotazione_confermata: {
    it: "Ciao {{1}}, la tua prenotazione con Smart Rent Car è confermata. Veicolo: {{2}}. Ritiro: {{3}}. Riconsegna: {{4}}. Importo totale: {{5}}. Ti aspettiamo!",
    en: "Hi {{1}}, your booking with Smart Rent Car is confirmed. Vehicle: {{2}}. Pick-up: {{3}}. Return: {{4}}. Total amount: {{5}}. See you soon!",
  },
  prenotazione_rifiutata: {
    it: "Ciao {{1}}, purtroppo Smart Rent Car non può accettare la tua richiesta per {{2}} dal {{3}} al {{4}}. Puoi scegliere altre date sul sito o contattarci al numero {{5}}. A presto!",
    en: "Hi {{1}}, unfortunately Smart Rent Car cannot accept your request for {{2}} from {{3}} to {{4}}. You can choose other dates on our website or contact us on {{5}}. See you soon!",
  },
  nuova_richiesta: {
    it: "Smart Rent Car: nuova richiesta di {{1}} per {{2}}. Ritiro: {{3}}. Riconsegna: {{4}}. Telefono: {{5}}. Apri il pannello gestionale per confermare o rifiutare.",
  },
};

export const render = (name, lang, params) =>
  (TEMPLATES[name][lang] || TEMPLATES[name].it).replace(/\{\{(\d)\}\}/g, (_, i) => params[i - 1]);
