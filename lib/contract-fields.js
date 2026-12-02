export const FIELDS = {
  cliente_nome: ["Nome e cognome", "text"],
  codice_fiscale: ["Codice fiscale", "text"],
  nato_a: ["Nato/a a", "text"],
  nato_il: ["Data di nascita", "date"],
  residenza: ["Residenza (via, città)", "text"],
  telefono: ["Telefono", "tel"],
  email: ["Email", "email"],
  patente_numero: ["Numero patente", "text"],
  patente_scadenza: ["Scadenza patente", "date"],
  auto: ["Auto", "text"],
  targa: ["Targa", "text"],
  ritiro: ["Ritiro", "datetime-local"],
  riconsegna: ["Riconsegna", "datetime-local"],
  prezzo: ["Prezzo concordato", "text"],
  cauzione: ["Deposito cauzionale", "text"],
  km: ["Chilometri inclusi", "text"],
  note: ["Note", "textarea"],
  data_contratto: ["Data del contratto", "date"],
};
export const COMPANY = ["azienda_nome", "azienda_piva", "azienda_indirizzo"];

export const placeholders = (body) =>
  [...new Set([...body.matchAll(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi)].map((m) => m[1].toLowerCase()))];

export const fill = (body, values) =>
  body.replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/gi, (_, k) => values[k.toLowerCase()] || "________________");
