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

Senza codice o senza internet l'app funziona lo stesso, ma schede e foto
restano solo su quel dispositivo.

## Cosa fa

- Home con 6 bottoni grandi: Foto pagina, Incolla testo, Materie, Ripassa,
  Scrittura, Matematica.
- Foto pagina: guida semplice (pagina dritta, tutta la pagina, luce buona;
  testo piccolo = metà pagina alla volta), raddrizzamento automatico con
  anteprima ruotata (0/90/270/180 gradi) scelta dal punteggio italiano,
  OCR finale più grande e contrastato, pulizia di sillabazioni, didascalie
  e parole impossibili, controllo qualità: se la pagina non si legge bene
  non crea una scheda finta e chiede una foto più dritta e vicina.
- Scheda una alla volta: titolo, 3 frasi corte, esempio, parole importanti,
  domanda e AVANTI, Ascolta, A+/A−.
- Schema ad albero: titolo in alto, 3 rami colorati (viola/rosso/verde) con
  frecce, sottoschede con punti brevi ed esempio con lampadina; sul telefono
  rami impilati; passaggio Schema ad albero / Scheda semplice.
- Quiz una domanda alla volta, senza voto, massimo 5 domande per sessione.
  Domande solo dal contenuto vero della scheda (completa la frase con una
  parola chiave, più una domanda aperta di comprensione): mai domande sul
  titolo, mai articoli/preposizioni come opzioni, mai parole OCR spazzatura.
  Titoli OCR non validi (es. sigle senza senso) vengono sostituiti da un
  titolo pulito o da «Argomento di [materia]»; le schede già salvate sporche
  vengono riparate al volo in Materie/Ripassa senza cancellare dati, con
  bottone «Elimina questa scheda» anche in Ripassa.
- Scrittura: dettatura dove il browser la supporta, correzione gentile una
  parola alla volta (errori comuni: ho/ha, perché, c'è, ecc.).
- Matematica: un passaggio alla volta, calcolatrice che legge le cifre,
  linea dei numeri.
- Sincronizzazione Firebase (progetto esistente di RicordaFacile) con codice
  derivato separato, così i dati non si mescolano con RicordaFacile.
  Foto compresse prima del salvataggio.

## Limiti noti (onesti)

- La generazione è locale e strutturata dal testo letto: non è un'IA esterna
  che "traduce" la pagina. Correzione del 2026-12-18 dopo la prima foto vera
  (pagina d'arte a colonne, parola OCR inesistente «rctino»): rotazione
  automatica, pulizia OCR e controllo qualità. Resta da riprovare la stessa
  pagina dal link pubblicato; foto prospettiche o con testo molto piccolo
  possono ancora richiedere metà pagina alla volta.
- La correzione scrittura copre gli errori più comuni, non tutto.
- La dettatura dipende dal browser (meglio Chrome/Edge; su iPhone/iPad può
  mancare: resta la tastiera con dettatura di sistema).
- La prima lettura foto richiede internet per scaricare il lettore OCR;
  dopo, l'app si apre anche offline (service worker), ma la sincronizzazione
  richiede internet.
