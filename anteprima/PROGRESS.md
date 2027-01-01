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

## Fase 3 · Radura dell’Alba, esplorazione e interni
Commit 16f75a49e9306b51db018ceca4d52bdadbc55f84. Fermarsi qui. La fase 4 (personaggi e compagni) richiede nuova autorizzazione.
- Sei porte sulla minimappa. Oltre a Santuario, Accademia, Locanda e Forgia, il vicolo sud conduce a Archivio delle maree e Serra delle falene. Riutilizzano i fondali di Accademia e Santuario con composizioni, illuminazione, oggetti, abitanti e collisioni dedicate. Acqua, fioriere, scia di falene, percorsi e pause degli abitanti. Fontana → sud → est, leggere la carta in Archivio e cercare il seme nella Serra. 25 Oboli una volta, stato persistente.
- Riprese dal ramo percorsi le idee di test a passi diversi, cache dei vicini e recupero posizione. Corrette strettoie al Porto e arrivo nel Bosco. Migrazione mapVer 4 che conserva le coordinate valide della v3. Non sostituire rad.js con il vecchio bundle v4.
- npm test superato, 155 bersagli selezionabili e 18 transizioni con passi 4, 7 e 9 a PNG fermi, migrazione, mazzi, effetti ed esiti. Chromium touch 844×390, sei entrate e uscite, interazione doppia con carta e seme, occlusione tetto, ricaricamento, duello WebGL e vittoria simulata (150 + 25 + 55 = 230) superati. Il test posiziona il giocatore presso gli accessi.
- Limiti e prossima prova. Verificare su iPhone reale il percorso a mano, la resa delle stanze e un duello fino al risultato naturale. Il rifacimento delle altre nove zone resta fuori da questa consegna. Per ripartire, recuperare main e ripetere i test sopra prima di ulteriori modifiche.

## Revisione fasi 1–3 · 23 dicembre 2026
Commit 55f1da1f15dd36bc3bc3e41574114bf3238572ca. Confermato stop prima della fase 4.
- Radura, fioriere riposizionate, messaggi in basso e icone vettoriali. Sospeso il disegno della mappa prima di giocare, esclusi elementi fuori vista e intervallo minimo di 80 ms tra aggiornamenti della minimappa.
- assets/porta.mp3 generato con Sound per entrata e uscita, volume regolato e arresto con silenziamento o pagina nascosta. Musica invariata.
- npm test e tests/mobile.py superati in Chromium touch 844×390 e 667×375. Sul formato piccolo verificati anche silenzio e riproduzione tramite evento playing. Confronto visivo della piazza a 844×390. Nessun dato GPU o FPS su iPhone. game-dev assente nell’ambiente. Verificare volume e resa su dispositivo fisico, duello completo ancora da provare.

## 23 dicembre · Correzioni dopo prova utente
- Duello f2238f7d82a5cb1fc3b45977104a30e784c1f7a7. Mano compatta visibile durante le azioni, camera rialzata e priorità di disegno temporanea per i combattenti. Corrette condizioni di Sentenza, Sigillo della Cripta, Velo di Valbruma, Caelith, Divoratore di Pergamene, danno di Cenere e altri effetti. Gestione delle carte distrutte nell’Ossario e di sei effetti di Risveglio dei Terreni.
- Radura d1dacfff3d8e5d7ff695f83453755d350ed94c7b. 1920×1600, anello a sud con molo e giardino, meno decorazioni sulla strada, camera più ampia. Scrittura fallita per spazio esaurito senza avanzamento del timestamp.
- npm test superato, inclusi 157 bersagli, 18 transizioni, tre passi di griglia, percorso continuo sul nuovo anello e test di attivazione negativa. Chromium con Playwright, CHROMIUM indica il binario. tests/arena.py ha usato unità predisposte in corsia destra e Terreno attivo, due direzioni di attacco a 844×390 e 667×375, turno avversario fino al terzo turno sul secondo formato. tests/mobile.py ha verificato sei stanze e vittoria simulata. tests/market.py ha verificato recupero acquisto interrotto e ritiro. SHOTS opzionale indica una cartella esistente per le catture.
- Restano da verificare Safari fisico, partite complete con mazzi diversi, leggibilità delle statistiche laterali, effetti non coperti e interazioni fra più trappole. Il disegno del nuovo settore sud è una prima versione. Nessuna revisione completa delle altre zone. Fase 4 sospesa.

## 23 dicembre 2026 · Nuova Radura dell’Alba (fase 3)
Commit 03ec18280b7260b1c75f6d9202c8e49ca66ba73f. Base 78d0236. La fase 4 rimane sospesa.

- Nuova illustrazione originale mappe/radura_vespro.webp a 1536 × 1024, spazio di gioco 2880 × 1920. Sostituisce nella Radura il montaggio del molo e della piazza. Sei ingressi, giro esterno, lago, arco della memoria, percorso verso la Via, luci e riflessi. Le coordinate del piano in assets/rad.js sono in unità 960 × 640 moltiplicate per tre, salvo le soglie già in coordinate di gioco.
- Con mapVer 5 i salvataggi precedenti nella Radura ripartono in piazza, senza azzerare la partita. Tocco sulla minimappa per dieci mete e due distanze di visuale. La guida si aggiorna durante la camminata e aggira i residenti.
- npm test superato, 157 punti, 18 transizioni con passi 4/7/9, 100 percorsi con verifica collisioni e interazione finale a residenti fermi. Superati anche i test già presenti su duelli, carte e salvataggi.
- Playwright Chromium touch, tests/mobile.py a 667 × 375 con sei stanze, audio, salvataggio, duello WebGL e ritorno con esito simulato. tests/market.py a 844 × 390 con atlante, guida, vista ampia, camminata a est della fontana e recupero acquisto. Nessun errore pagina o risposta HTTP di errore rilevato.
- Prossimo controllo in fase 3 su Safari iPhone fisico con joystick e abitanti in movimento, in particolare al cancello del giardino e alla curva nord-est. Le collisioni sono approssimate per rettangoli. Archivio e Serra conservano gli interni adattati. Restano aperte le verifiche di duello della nota precedente. Nessuna modifica alle illustrazioni delle altre zone.

## 23 dicembre 2026 · Primo intervento 2.5D sulla Radura, fase 3
Commit a4c55af06caf8b19c2a8652d5b3225e801f981f8 su base 73c4bbc. Ramo main.

- assets/rilievo.js separa in memoria 28 sagome dall’illustrazione della Radura e le ordina con i personaggi secondo la linea di appoggio. Include sei facciate, luna, arco, muri, vegetazione, lampioni e lapidi. Nuove ombre per protagonista e abitanti, porte a due battenti, luce sulle soglie, getti della fontana, fumo, braci, riflessi e petali. Con movimento ridotto si saltano l’attesa di apertura e le nuove particelle.
- npm test superato con 157 punti, 18 transizioni alle tre risoluzioni della griglia, 100 percorsi e regressioni dei duelli. Playwright Chromium touch con CHROMIUM impostato al binario, tests/depth.py 844×390 per confronto pixel davanti e dietro cinque sagome, sei aperture e ritorno allo stato chiuso, modalità movimento ridotto e ingresso in Accademia. tests/mobile.py 667×375 per sei stanze, audio, caricamento, avvio duello e rientro con esito simulato. tests/market.py 844×390 per atlante, movimento e recupero acquisti. Controllo visivo di arco, luna e ingresso dell’Accademia.
- Resta un ambiente 2D a profondità simulata con camera fissa dall’alto. I ritagli condividono la stessa illustrazione, il terreno sottostante non è ricostruito per spostare interi edifici. Collisioni, interni, altre zone e dati di salvataggio invariati. Prossimi controlli su Safari fisico per fluidità e leggibilità nei passaggi stretti. Prima di estendere alle altre zone vanno tracciati i loro profili. Fase 4 ferma, movimento compagni e sostituzione dello zombie ancora da fare.

## 23 dicembre 2026 · Fase 4 avviata, primo intervento sui compagni
Commit f09d9fad7e1cdceafa79b473117a5d1cbb1c81b7 su base 532bd5d. L’autorizzazione alla fase 4 sostituisce lo stop precedente.

- Il Corvo dell’Eclissi prende il posto del Non-Morto nel patto, nella ricompensa dello Scriba, nello Zaino, nella mappa e nell’introduzione del duello. Tre illustrazioni e sei pose di volo in mappe/compagni. Evoluzioni a 100 e 250 XP. Xi converte la chiave nonmorto in corvo anche per gli inattivi, conserva gli sblocchi e prende il valore XP maggiore in caso di doppione. Nessun azzeramento della partita.
- assets/seguito.js gestisce l’inseguimento con accelerazione, frenata, controllo delle collisioni e ricerca locale di deviazioni. Quota e ombra separate dai piedi, volo e atterraggio del Corvo, planata del Drago, passo del Lupo e salti del Demone. Gli abitanti in pattuglia si fermano se troppo vicini al compagno.
- npm test superato, incluse 12 migrazioni con soglie XP e percorsi di andata e ritorno dei quattro compagni a 20 e 60 aggiornamenti al secondo con residenti fermi. Superati anche i test sui 157 punti, 18 transizioni, 100 itinerari, carte e duelli.
- Chromium touch con Playwright e CHROMIUM impostato. tests/raven.py a 844×390 per scelta, decollo, atterraggio, salvataggio pregresso con 275 XP e cambio al Lupo. tests/mobile.py a 667×375 per sei stanze, audio, salvataggio e avvio duello con ritorno simulato. Superati tests/depth.py e tests/market.py a 844×390.
- Fase 4 in corso. Le pose laterali vengono specchiate, mancano serie dedicate per ogni direzione, gesti ambientali e revisione dei personaggi umani. Da verificare Safari fisico, inversioni vicino alle strettoie e pattuglie mobili durante camminate lunghe. Il volo usa le collisioni a terra per evitare attraversamenti degli edifici.

## 23 dicembre 2026 · Fase 4, il patto nella Radura
Commit 45b5066e3dcb721ecdda35119287ecb779d0343e, base 56bda56.

- Nuova partita dopo la personalizzazione. Il Novizio racconta la pagina strappata e il nome cancellato, spiega le condizioni degli effetti con Solvyr, Bagliore dell’Alba e Valanga. Si può saltare al patto. I quattro compagni sono mostrati in piazza dal renderer di gioco. Toccare uno spirito rivela un ricordo e mostra il movimento prima della conferma. Scelta del mazzo indipendente. Eroe portato da 66 a 74 unità, collisioni invariate.
- Partite esistenti. Zaino > Diario & Mappa > Rileggi il prologo e le carte permette la lettura senza sostituire il compagno. La prima sfida conserva il tutorial. Corretto il riferimento a Brinalupo nella descrizione del mazzo Alba.
- npm test superato. Chromium touch, tests/raven.py 667×375 con dialoghi, caricamento delle carte, quattro anteprime, scelta del Corvo, recupero salvataggio, rilettura e cambio al Lupo. Nel ciclo di sviluppo superati anche mobile.py, depth.py e market.py con apertura abbreviata. Corretti taglio del Demone e chiusura del Diario.
- Restano da verificare su Safari fisico le aree sicure e la leggibilità. L’incontro è una scena interattiva a inquadratura guidata. I ricordi sono narrativi, senza modifiche alle statistiche. Restano aperti gli altri interventi di fase 4.

## 23 dicembre 2026 · Menu e filmato dell’eclissi
Commit 330ac6284c7fdba3209b7c2a408573d5d641e413. Nuova illustrazione originale mappa/eclissi.webp e filmato muto di 8 secondi mappa/prologo.mp4 (H.264, 1200×500, 24 fps). Le due frasi sono sovrapposte dal gioco. Menu a sinistra e riepilogo del salvataggio.
- Avvio automatico senza partita salvata salvo riduzione del movimento o risparmio dati rilevato. Salta e Guarda il prologo disponibili. Se il video non parte il menu resta accessibile.
- npm test, tests/title.py, tests/mobile.py e tests/depth.py superati in Chromium touch. Controllati fotogrammi, fine naturale, ripetizione, salto, annullamento di nuova partita e ripresa del salvataggio. Schermate 844×390 e 667×375. Rimane il controllo su Safari fisico con risparmio energetico. Fase 4 ancora aperta.


## Visione del Vespro · versione 5
Importazione da Sites fad3d41. Piazza e interni 3D, quattro compagni articolati con fallback, terreno in rilievo su aree solide, avvio duello nella pagina principale. Controlli geometrici eseguiti. Da verificare visivamente e su Safari, inclusa una partita completa.

## Vespro 6
Radura 2880×1920, quattro corti, riallineamento dei salvataggi v7, compagni illustrati animati. Menu con versione e controllo aggiornamenti. Test statici e percorsi su griglia. Verifica iOS da completare.

## 2027-01-01 · Vespro 7 · prima integrazione sperimentale
Base c3094f4, backup backup/vespro6-c3094f4. Codice 822f910f29fb3a892dffaeeeb974b23f04f2aaa6. Ramo dev/nekrovahl-realismo-01. Nessuna migrazione dei salvataggi.
1. Analisi parziale. GitHub ha Three r170, piazza ortografica a colori precalcolati, mappe illustrate, controlli su griglia, residenti sprite, duello WebGL separato e carte fisiche. Sites V4 ha regole ridotte. Conservati motore e dati GitHub, coordinate 2880×1920 e accessi. Nessun port UE.
2–3. Direzione pietra grigia, bronzo e cristallo. Recuperati il Custode e l’atlante originali di Sites, generato il selciato con Image Generation, convertiti in WebP. Blender 4.3.2 ha prodotto il petalo della Fonte (528 vertici, 1052 triangoli), istanziato sette volte. Nessuna spesa Meshy.
4–7. Radura e interni WebGL. Caricamento asincrono, modello articolato e mantello a molle, modello ridotto sotto 900 px, accelerazione, sette gruppi di materiali, luci vicine e ombre. Il fallback conserva gli sprite. Nessuna convalida visiva definitiva. Le altre regioni e gli NPC restano da convertire. Verificare anche la leggibilità del comando grafica su schermi piccoli, occlusione, appoggio dei piedi, ripresa dai salvataggi e costo delle ombre.
8. Chiostro con archi instanziati e luce transitoria sugli impatti. Nessuna modifica intenzionale alle regole. Creature e arene restano da rifinire.
9–10. Quattro profili per densità pixel, luci e ombre. Nessun benchmark GPU. Test locale node tests/vespro7.mjs con fetch locale, renderer simulato e senza decodifica immagini: 180 frame, sette gruppi e 395 rettangoli di collisione enumerati. qa, statuses, opening, conditions passati. effects interrotto per arte assente nella copia locale, rieseguita solo la logica (720 casi). audit non eseguito, esbuild assente. Mancano confronto gameplay, console browser, duello completo e test su dispositivi. Nessun risultato FPS dichiarato.
11. Integrazione limitata al ramo. Non promuovere a main prima dei test grafici e funzionali.

## Chiostro · seconda iterazione Vespro 7
Riferimenti visivi: chiostro al crepuscolo e invocazione ravvicinata. Integrazione nel duello cimitero predefinito. Due Custodi con lo stesso modello provvisorio, stendardi deformabili, cerchi di ottone, selciato, luci calde, mano a ventaglio e camera di evocazione. Regole, dati e posizione degli slot invariati. Inquadratura tattica orizzontale mantenuta.
QA locale: node tests/chiostro.mjs, 94 mesh su 120 frame senza valori non finiti, senza decodifica immagini né GPU. Test qa, condizioni, stati e 720 casi logici senza asserzione arte. Restano da verificare resa WebGL, partita intera, Safari, costi e visibilità. Mostri e NPC da ricostruire. Nessun credito Meshy utilizzato.

## 2027-01-01 · Anteprima pubblica e vegetazione ramificata
Il deploy GitHub Pages e640c70 è riuscito. L'intero ramo è stato copiato sotto /anteprima/ con storage isolato e manifest dedicato; tutti i 20 elementi della radice stabile hanno gli stessi SHA precedenti. Verificato nel browser: filmato, menu, personalizzazione, prologo, patto con il Lupo, mazzo dell'Alba, Radura, movimento. Il browser non offre WebGL 2 e ha mostrato il rasterizzatore software; non costituisce una verifica di PBR o rigging. Nessun errore di gioco rilevato nel percorso, solo avvisi dell'estensione del browser. Un tentativo di test con Chromium locale non è partito perché il binario installato è assente.
- Cinque varianti originali di conifere: tronchi curvi rastremati, rami distribuiti a spirale, fronde a volume con forcelle. Rimosse le corone coniche dalla Radura. Sostituzione geometrica, nessuna immagine a cartellone. Compromesso di dettaglio: 322740 triangoli complessivi, contro 153636 precedenti; serve misurazione su GPU e LOD per i telefoni.
- Hash di tutti i 395 ostacoli uguale al ramo precedente. Tests conifere, vespro7, chiostro passati con ambiente senza GPU. Corretto inoltre il rilascio dei materiali multipli all'uscita dagli interni. Questo fix non è ancora testato su WebGL.
- I mostri evocati, gli abitanti e molti altri oggetti sono ancora quelli precedenti. Il riferimento cinematografico resta un obiettivo, non un risultato raggiunto.
- Controllo della prima iterazione via gameplay reale: sagoma delle conifere troppo rada. Seconda iterazione con fronde più ampie e distribuite su più piani, bracci secondari e colorazione verde naturale. Conteggio complessivo 417588 triangoli, verificato limite 450000, hash collisioni invariato. Render accelerato e prestazioni mobili ancora da misurare.

## Vespro 7.3 • Radura
- Texture anche nel rendering software, normali corrette con scala non uniforme, UV e albedo separati dalla luce. Archi ogivali e cristallo meno saturo.
- Custode articolato nel percorso software e Lupo d'Ombra in entrambi i renderer. Modello Blender originale, texture generata con Image Generation. Nessun credito Meshy speso.
- Test conifere, vespro7, chiostro e lupo superati in Node. 419608 triangoli, 395 ostacoli invariati, matrici del lupo finite per 120 fotogrammi. Mancano misure su telefono e validazione visiva completa. NPC e duelli invariati.

Verifica Chrome della 7.3 pubblicata con salvataggio, Radura e lupo in software-texture. Ridotto rumore del mantello e schiarito il pelo dopo ispezione. Seconda passata da verificare.

## Vespro 7.4 — Bestiario
Cinque evocazioni 3D nel duello. Cervo, Falco e Corvo con superfici a sezioni, due lupi con scheletro condiviso. Test Node su entrambi i lati, 120 frame ciascuno, rimozione e fallback, qa.cjs sui tre mazzi. Test effects.cjs fallito su Vornakil. Mancano collaudo visivo WebGL e partita completa. Altre carte invariate.
