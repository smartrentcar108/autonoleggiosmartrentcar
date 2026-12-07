# Smart Rent Car: sito e area riservata

Next.js su Vercel, database Supabase.

## Provarlo sul PC
```
npm install
npm run dev
```
Poi apri http://localhost:3000 (area riservata: /admin). La password è in `.env.local`.
Senza `DATABASE_URL` usa un database di prova salvato in `.data/`.

## Pubblicarlo

1. **Supabase**: crea un progetto (regione europea, per esempio Francoforte).
   In *SQL Editor* incolla tutto `supabase/schema.sql` ed eseguilo una volta.
2. In Supabase premi **Connect** e copia la stringa **Transaction pooler** (porta 6543),
   mettendo la password del database al posto di `[YOUR-PASSWORD]`.
3. **Vercel**: dalla cartella del progetto esegui `npx vercel`.
4. In Vercel, *Settings > Environment Variables*, aggiungi:
   - `DATABASE_URL`: la stringa del punto 2
   - `ADMIN_PASSWORD`: una password lunga, diversa da quella di prova
   - `SESSION_SECRET`: almeno 32 caratteri casuali
   - `SITE_URL`: l'indirizzo definitivo del sito (serve a Google: canonical, sitemap, anteprime)
5. Pubblica con `npx vercel --prod`.
6. Controlla: invia una prenotazione di prova, guardala in `/admin`, poi eliminala.

Il piano gratuito *Hobby* di Vercel è riservato all'uso non commerciale: per un'attività serve *Pro*.
I progetti Supabase gratuiti vanno in pausa dopo un periodo di inattività.

## Lingue e notifiche
- Italiano su `/`, inglese su `/en`. I testi inglesi si modificano in *Informazioni sito* e nelle schede auto.
- Invio automatico su WhatsApp (facoltativo, serve un account Business di Meta): vedi `WHATSAPP.md`.

## Notifiche sul telefono del titolare
1. Apri `/admin` sul telefono (Android: Chrome; iPhone: Safari, iOS 16.4 o successivo) ed entra.
2. Installa l'app: Chrome, menu ⋮ > *Installa app* o *Aggiungi a schermata Home*; Safari, *Condividi* > *Aggiungi alla schermata Home*.
3. Apri l'app dall'icona, tocca **Attiva notifiche** e poi **Invia notifica di prova**.

Le notifiche arrivano anche con l'app chiusa. Vanno attivate su ogni telefono che deve riceverle.

## Prima di consegnare
- Informazioni sito: aggiungi CAP e città, controlla P.IVA, testi e orari (il logo è già inserito: `public/logo.webp`).
- Auto: sostituisci le tre schede di esempio con la flotta vera (foto, targa, prezzo).
- Contratti > Modelli: incolla il contratto vero. Quello presente è una bozza da far
  controllare a un professionista, come l'informativa privacy.

## Dopo la pubblicazione (SEO)
- Informazioni sito > *CAP, città e provincia*, nel formato `00000 Città (XX)`: entra in titoli e dati strutturati.
- Crea o rivendica la scheda **Google Business Profile** (categoria "Autonoleggio") con gli stessi nome, indirizzo e telefono del sito.
- In **Google Search Console** verifica il dominio e invia `/sitemap.xml`.
- Chiedi recensioni ai clienti dopo la riconsegna.

## Limiti
- I messaggi WhatsApp al cliente si inviano a mano dal pannello (testo già pronto). Il sito non invia email.
- Solo le prenotazioni **confermate** bloccano le date di un'auto.
- Una sola password per l'area riservata.
