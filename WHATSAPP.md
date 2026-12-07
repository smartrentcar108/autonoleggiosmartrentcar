# Notifiche WhatsApp automatiche (facoltative, non attive)

Oggi i messaggi si inviano a mano dal pannello. Questa guida serve solo se in futuro si vuole l'invio automatico.

Usano la **WhatsApp Business Cloud API** di Meta. Finché non è configurata, il sito funziona
lo stesso: il pannello offre il pulsante per inviare il messaggio a mano.

| Quando | Chi riceve | Modello |
|---|---|---|
| Nuova richiesta dal sito | Titolare | `nuova_richiesta` |
| Click su *Conferma* | Cliente | `prenotazione_confermata` |
| Click su *Rifiuta* | Cliente | `prenotazione_rifiutata` |

## Configurazione (una volta sola)
1. Su https://business.facebook.com crea il portfolio aziendale di Smart Rent Car.
2. Su https://developers.facebook.com crea un'app di tipo *Business* e aggiungi **WhatsApp**.
3. Registra il **numero mittente**. Usa un numero non già attivo sull'app WhatsApp.
   Il numero mittente non può scrivere a se stesso: l'avviso al titolare va a un numero diverso.
4. Aggiungi un metodo di pagamento: Meta fa pagare i messaggi inviati con modello.
5. In *WhatsApp Manager > Modelli di messaggio* crea i modelli qui sotto, categoria **Utility**,
   con lo stesso nome e lo stesso testo, e aspetta l'approvazione.
6. Crea un *utente di sistema* e genera un **token permanente** con i permessi
   `whatsapp_business_messaging` e `whatsapp_business_management`.
7. In Vercel aggiungi `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_ID` (l'ID del numero, non il numero)
   e, se serve, `OWNER_WHATSAPP`. Poi ripubblica.
8. Prova con una prenotazione usando il tuo numero. Gli eventuali errori sono nei *Logs* di Vercel.

## Testi dei modelli

Se cambi un testo, cambialo anche in `lib/messages.js`.

### nuova_richiesta (Italiano)
> Smart Rent Car: nuova richiesta di {{1}} per {{2}}. Ritiro: {{3}}. Riconsegna: {{4}}. Telefono: {{5}}. Apri il pannello gestionale per confermare o rifiutare.

### prenotazione_confermata (Italiano)
> Ciao {{1}}, la tua prenotazione con Smart Rent Car è confermata. Veicolo: {{2}}. Ritiro: {{3}}. Riconsegna: {{4}}. Importo totale: {{5}}. Ti aspettiamo!

### prenotazione_confermata (English)
> Hi {{1}}, your booking with Smart Rent Car is confirmed. Vehicle: {{2}}. Pick-up: {{3}}. Return: {{4}}. Total amount: {{5}}. See you soon!

### prenotazione_rifiutata (Italiano)
> Ciao {{1}}, purtroppo Smart Rent Car non può accettare la tua richiesta per {{2}} dal {{3}} al {{4}}. Puoi scegliere altre date sul sito o contattarci al numero {{5}}. A presto!

### prenotazione_rifiutata (English)
> Hi {{1}}, unfortunately Smart Rent Car cannot accept your request for {{2}} from {{3}} to {{4}}. You can choose other dates on our website or contact us on {{5}}. See you soon!
