# Studio DSA online

App di studio per Giulia (discalculia e disortografia), in italiano, da browser su
Mac, Windows, iPad e iPhone. Installabile sulla schermata principale come PWA.

## Link

Da pubblicare su GitHub Pages (account Nasaco1), repo pubblico `studio-dsa`:
link previsto `https://nasaco1.github.io/studio-dsa/`
(alternativa: sottocartella `studio-dsa/` nel repo `ricordafacile`, senza
modificare i file esistenti di RicordaFacile).

File da pubblicare: `index.html`, `manifest.json`, `sw.js`, `icon.svg`,
`icon-192.png`, `icon-512.png`, `README.md`. NON pubblicare
`test-pagina-olimpia.png` (solo prova locale). Poi in GitHub: Settings → Pages → Deploy from
a branch → `main` / root.

## Come si entra (una volta per dispositivo)

1. Apri il link nel browser.
2. Inserisci il codice famiglia (lo stesso di RicordaFacile). Viene ricordato
   su quel dispositivo: le volte dopo si entra subito.
3. iPhone/iPad: Condividi → "Aggiungi a schermata Home".
   Mac/Windows (Chrome/Edge): icona di installazione nella barra indirizzi,
   oppure salva il link nei preferiti.

Senza codice le schede restano solo su quel dispositivo. Per creare schede
da foto o testo serve internet: le legge Gemini (vedi sotto). Matematica,
scrittura e schede già salvate funzionano anche offline.

## Cosa fa

- Home con 6 bottoni grandi: Foto pagina, Incolla testo, Materie, Ripassa,
  Scrittura, Matematica.
- Foto pagina e Incolla testo: motore principale **Google Gemini** tramite
  Firebase AI Logic (progetto Firebase esistente di RicordaFacile, piano
  Spark gratuito, provider Gemini Developer API, App Check con
  reCAPTCHA Enterprise per il dominio `nasaco1.github.io`). Modello
  `gemini-3.8-flash`, riserva `gemini-3.5-flash-lite` se il primo non è
  disponibile. **Nessuna chiave API da inserire sui dispositivi** e nessuna
  chiave Gemini nel codice pubblicato: la site key reCAPTCHA nel codice è
  pubblica per natura. Foto (max 1800 px) e testo incollato vanno a Google
  Gemini, che li riscrive in italiano semplice: titolo, 3 frasi corte,
  esempio, parole importanti spiegate, schema ad albero a 3 rami, quiz di
  comprensione. Se la foto non si legge, Gemini lo segnala e l'app chiede
  una foto dritta e vicina senza salvare schede finte. Se Gemini o App Check
  falliscono, l'app mostra un errore semplice con bottone Riprova: non
  ripiega sulla vecchia generazione locale da OCR. Le risposte di Gemini
  passano anche un controllo qualità: frasi con simboli strani, numeri
  mescolati o parole impossibili vengono respinte con «Riprova» e non
  vengono mai salvate.
  Attesa e sovraccarico: Gemini può metterci circa un minuto o rispondere
  503 (occupato). Ogni tentativo ha un timeout di 60 secondi e l'app
  riprova da sola fino a 3 tentativi alternando modello principale e
  riserva (attese di circa 3 e 8 secondi), mostrando i secondi trascorsi
  («Gemini sta leggendo la pagina… 12 secondi», dopo 20 secondi «ci mette
  un po', non chiudere») e «Gemini è occupato, riprovo… tentativo 2 di 3».
  Se dopo i tentativi Gemini è ancora occupato, l'errore è semplice e il
  bottone Riprova riusa la stessa foto già scelta (o lo stesso testo).
  Quota esaurita, App Check e foto non leggibile non vengono riprovati:
  messaggio immediato.
- Scheda una alla volta: titolo, 3 frasi corte, esempio, parole importanti
  spiegate, domanda e AVANTI, Ascolta, A+/A−.
- Schema ad albero: titolo in alto, 3 rami colorati (viola/rosso/verde) con
  frecce, sottoschede con punti brevi ed esempio con lampadina; sul telefono
  rami impilati; passaggio Schema ad albero / Scheda semplice.
- Quiz una domanda alla volta, senza voto, massimo 5 domande per sessione
  (4 di comprensione + 1 aperta), opzioni sensate generate da Gemini.
  Qualsiasi scheda non generata da Gemini (vecchia lettura locale) è
  «da rifare»: in Materie ha il badge, aprendola si vede solo l'avviso con
  «Elimina questa scheda» e «Rifai la foto» (schema/frasi/quiz vecchi non
  vengono mostrati), in Ripassa non genera domande.
- In Home e in fondo a ogni scheda c'è l'etichetta «Versione Gemini»:
  serve a confermare a colpo d'occhio di essere sulla versione nuova.
  Gli aggiornamenti arrivano da soli: il service worker (cache
  `studio-dsa-v6`) cerca sempre prima in rete la pagina nuova, cancella le
  cache vecchie e la pagina si ricarica una volta da sola quando la nuova
  versione prende il controllo. Niente Cmd+R e niente schede da chiudere.
- Scrittura: dettatura dove il browser la supporta, correzione gentile una
  parola alla volta (errori comuni: ho/ha, perché, c'è, ecc.).
- Matematica: un passaggio alla volta, calcolatrice che legge le cifre,
  linea dei numeri.
- Sincronizzazione Firebase (progetto esistente di RicordaFacile) con codice
  derivato separato, così i dati non si mescolano con RicordaFacile.
  Foto compresse prima del salvataggio.
  Reset prove: se sul cloud arriva il marcatore `svuotato=true` più recente
  dei dati locali, il dispositivo cancella schede/foto locali, parte vuoto
  e non ricarica le vecchie prove; le schede create dopo il reset si
  salvano e sincronizzano normalmente (le prove pre-reset non risorgono).

## Limiti noti (onesti)

- Gemini usa il piano gratuito: ha limiti di quota (richieste al minuto e
  al giorno). Se il limite è raggiunto, l'app lo dice e si riprova più
  tardi; nessuna scheda finta viene creata.
- App Check è registrato per il dominio pubblico `nasaco1.github.io`:
  la generazione Gemini va provata dal link pubblicato, non in locale.
- La qualità dipende dalla foto: pagina dritta, tutta la pagina, luce
  buona; se il testo è piccolo, metà pagina alla volta. Gemini non deve
  inventare: se non legge, lo segnala.
- Foto e testi incollati vengono inviati a Google Gemini tramite Firebase
  per essere semplificati. Non fotografare documenti personali o dati
  sensibili: solo pagine di studio.
- La correzione scrittura copre gli errori più comuni, non tutto.
- La dettatura dipende dal browser (meglio Chrome/Edge; su iPhone/iPad può
  mancare: resta la tastiera con dettatura di sistema).
- Offline l'app si apre (service worker, cache `studio-dsa-v6`) e mostra le
  schede salvate; sincronizzazione e Gemini richiedono internet.
