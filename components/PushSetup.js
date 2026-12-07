"use client";
import { useEffect, useState } from "react";
import { removePush, savePush, testPush } from "@/app/admin/actions";

const bytes = (key) => Uint8Array.from(atob(key.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));

export default function PushSetup({ publicKey }) {
  const [state, setState] = useState("attesa"); // attesa | spente | attive | iphone | no
  const [note, setNote] = useState("");

  useEffect(() => {
    (async () => {
      const iphone = /iphone|ipad|ipod/i.test(navigator.userAgent);
      const installed = window.matchMedia("(display-mode: standalone)").matches;
      if (!("serviceWorker" in navigator) || !("PushManager" in window)) return setState(iphone && !installed ? "iphone" : "no");
      const registration = await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" });
      const sub = await registration.pushManager.getSubscription();
      if (sub) await savePush(sub.toJSON());
      setState(sub ? "attive" : "spente");
    })().catch(() => setState("no"));
  }, []);

  async function enable() {
    setNote("");
    try {
      if ((await Notification.requestPermission()) !== "granted") return setNote("Permesso negato: abilita le notifiche per questa app nelle impostazioni del telefono.");
      const registration = await navigator.serviceWorker.ready;
      const sub = await registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(publicKey) });
      await savePush(sub.toJSON());
      setState("attive");
    } catch {
      setNote("Attivazione non riuscita. Riprova.");
    }
  }

  async function disable() {
    const sub = await (await navigator.serviceWorker.ready).pushManager.getSubscription();
    if (sub) {
      await removePush(sub.endpoint);
      await sub.unsubscribe();
    }
    setNote("");
    setState("spente");
  }

  async function test() {
    setNote("Invio…");
    setNote((await testPush()) ? "Inviata: deve comparire tra pochi secondi." : "Non inviata. Disattiva e riattiva le notifiche.");
  }

  if (state === "attesa") return null;
  return (
    <div className="card push">
      <strong>{state === "attive" ? "Notifiche attive su questo dispositivo" : "Notifiche delle nuove prenotazioni"}</strong>
      {state === "iphone" && <p>Su iPhone: apri questa pagina in Safari, tocca <em>Condividi</em>, poi <em>Aggiungi alla schermata Home</em>. Apri l&apos;app dall&apos;icona e attiva le notifiche.</p>}
      {state === "no" && <p>Questo browser non supporta le notifiche. Usa Chrome su Android o Safari su iPhone.</p>}
      <div className="actions">
        {state === "spente" && <button type="button" className="btn btn-brand" onClick={enable}>Attiva notifiche</button>}
        {state === "attive" && <button type="button" className="btn btn-line" onClick={test}>Invia notifica di prova</button>}
        {state === "attive" && <button type="button" className="btn btn-line" onClick={disable}>Disattiva</button>}
      </div>
      {note && <p role="status">{note}</p>}
    </div>
  );
}
