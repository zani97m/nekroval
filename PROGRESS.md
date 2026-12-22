# Nekrovahl | Diario di rilascio
Leggere fino all'ultima sezione. Il commit del diario segue sempre il commit di codice indicato.
Gioco https://zani97m.github.io/nekroval/ · ramo main. I salvataggi dipendono da browser e origine.

## Fase 1 · Stabilità e test
Commit 975690ac40a97bac18a17479bc0f65bfe76b8fdb. Base 55e5e53, comprende e347d29 e 6fa6ded. Rami a31ee89 (percorsi su vecchio modulo) e d946097 lasciati intatti. Recuperata copia QA modificabile successiva alla PR 1 con moduli ricostruiti, arredi, buste sospese e test. Nessun ripristino distruttivo. I moduli attivi sono assets/rad.js e assets/battle.js, serviti direttamente dalle due pagine. I vecchi bundle rimangono inattivi.
- Corretti URL del demone, attese immagini concorrenti, migrazione e risultato obsoleto o duplicato. Al ritorno dalla battaglia si legge il risultato prima del salvataggio automatico.
- Node 24, npm install e npm test. 145 punti raggiungibili su griglia a personaggi fermi, 180 carte, 720 evocazioni simulate, 8 verifiche di stato, 120 distribuzioni e 30.000 mani di tutorial, esiti e migrazione superati.
- Con Playwright Python e Chromium eseguire python tests/mobile.py dalla radice. CHROMIUM opzionale indica il binario. A 844×390 superati personalizzazione, immagini, movimento, quattro ingressi, ripresa, avvio reale WebGL 2 e ritorno con vittoria simulata (150 → 205, una volta).
- Restano da provare un duello manuale completo e Safari fisico. Prossimo passo, campione artistico nella piazza.

## Fase 2 · Direzione artistica
Commit 83471c3563272ff3f8fbb887f1b505f36db94179. Campione giocabile nella piazza dell’Accademia, specifiche in ART.md. Sigilli delle quattro strutture, luce delle bifore, ombre, comandi, scala della camera e correzione del fondale fuori ambito nel disegno delle occlusioni.
- Ripetuti npm test e tests/mobile.py a 844×390, tutti superati inclusa la persistenza della vittoria simulata.
- Valutazione estetica sul dispositivo ancora da effettuare. Passo successivo, percorsi della Radura, interni, comportamenti e segreti. Nessuna estensione artistica integrale alle altre nove zone.
