import "server-only";
import { waNumber } from "./format";
import { TEMPLATES } from "./messages";

// WhatsApp Business Cloud API di Meta. Senza le variabili d'ambiente non invia nulla e restituisce false.
export async function sendWhatsApp(phone, template, lang, params) {
  const { WHATSAPP_TOKEN: token, WHATSAPP_PHONE_ID: phoneId, WHATSAPP_API_VERSION: version = "v26.0" } = process.env;
  if (!token || !phoneId) {
    console.warn(`WhatsApp non configurato: "${template}" non inviato.`);
    return false;
  }
  try {
    const res = await fetch(`https://graph.facebook.com/${version}/${phoneId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: waNumber(phone),
        type: "template",
        template: {
          name: template,
          language: { code: TEMPLATES[template][lang] ? lang : "it" },
          // Meta rifiuta parametri vuoti o con a capo e spazi ripetuti
          components: [{ type: "body", parameters: params.map((p) => ({ type: "text", text: String(p).replace(/\s+/g, " ").trim() || "-" })) }],
        },
      }),
    });
    if (!res.ok) console.error(`WhatsApp "${template}": errore ${res.status} ${await res.text()}`);
    return res.ok;
  } catch (e) {
    console.error(`WhatsApp "${template}": ${e.message}`);
    return false;
  }
}
