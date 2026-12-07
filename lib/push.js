import "server-only";
import { generateVAPIDKeys, sendNotification } from "web-push";
import { query } from "./db";
import { siteUrl } from "./site";

// Le chiavi si creano da sole la prima volta e restano nel database: nulla da configurare.
export async function vapidKeys() {
  const read = () => query("select value from settings where key = 'vapid'");
  let [row] = await read();
  if (!row) {
    await query("insert into settings (key, value) values ('vapid', $1::text::jsonb) on conflict (key) do nothing", [JSON.stringify(generateVAPIDKeys())]);
    [row] = await read();
  }
  return row.value;
}

// Manda la notifica a tutti i telefoni attivati; restituisce quanti l'hanno ricevuta.
export async function notifyOwner(message) {
  try {
    const devices = await query("select endpoint, data from push_subscriptions");
    if (!devices.length) return 0;
    const url = siteUrl();
    const options = {
      vapidDetails: { subject: url.startsWith("https:") ? url : "https://localhost", ...(await vapidKeys()) },
      TTL: 86400, urgency: "high", timeout: 8000,
    };
    const results = await Promise.all(devices.map(async ({ endpoint, data }) => {
      try {
        await sendNotification(data, JSON.stringify(message), options);
        return 1;
      } catch (e) {
        // 404/410: app disinstallata o permesso revocato
        if (e.statusCode === 404 || e.statusCode === 410) await query("delete from push_subscriptions where endpoint = $1", [endpoint]);
        else console.error(`Notifica push: ${e.statusCode || ""} ${e.message}`);
        return 0;
      }
    }));
    return results.reduce((a, b) => a + b, 0);
  } catch (e) {
    console.error(`Notifica push: ${e.message}`);
    return 0;
  }
}
