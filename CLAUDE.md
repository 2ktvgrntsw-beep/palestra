# Istruzioni per Claude Code

- Rispondi in italiano. Testi dell'app in italiano.
- Niente build, bundler o dipendenze esterne: HTML, CSS e JavaScript semplici, percorsi sempre relativi.
- Il primo uso è su telefono, a dito e in verticale, spesso con poca rete. Deve funzionare anche su PC.
- **Il repository è pubblico: nessun dato personale.** Scheda, carichi, peso, test e sedute non vanno mai nei file, nemmeno come esempio.

## Struttura
- `index.html`: tutta l'app. Le regole di progressione stanno tra `/*CORE*/` e `/*END*/`.
- `sw.js`: uso senza rete. Se aggiungi un file, mettilo in `FILE` e aumenta la versione della cache.
- Dopo ogni modifica alla progressione: `node test/progressione.js`; alla spesa (tra `/*SPESA` e `/*FINE*/`): `node test/spesa.js`.
- A ogni modifica visibile aumenta `VERSIONE` in `index.html` e la cache in `sw.js`.

## Dati (localStorage, chiave `palestra1`)
- `piano.attuale`: sedute A/B/C. Esercizio: `id, n, s, lo, hi, kg, t, rpe, rec, m`; facoltativi `note, sic, video, lato, u, ss, da, cicli, fermo, rt, rip, dmax, come`. `come`: elenco di passi dell'esecuzione. `rip`: ripetizioni da cui ripartire dopo un aumento di carico; `dmax`: disco più grande usabile al landmine.
  `t`: `bil` bilanciere, `man` manubri, `car` carrucola, `land` landmine, `zav` zavorra, `cl` corpo libero, `ela` elastico. `m`: muscolo = 1 diretto, 0,5 in aiuto. `cicli`: `d` dispari, `p` pari.
- `piano.regole` (facoltativo): `riposo` giorni minimi tra sedute (solo per le date previste), `deloadDa` giri dopo i quali proporre il deload se la fatica è alta, `avvicinamento` quote del carico per il primo esercizio (0 = asta vuota), `settimana` sedute a settimana (calendario previsto, mai vincolante: `previste`), `minuti` durata voluta (cosa saltare: `daSaltare`). Le regole vengono dalla scheda: senza il campo la funzione è spenta.
- Superserie: stessa etichetta `ss` (o esercizi vicini con `ss` se il primo ha `rec` 0). I numeri 1, 2, 3A, 3B sono calcolati da `sigle`, non salvati.
- `piano.archivio`: esercizi `{id: esercizio}` delle schede precedenti, riempito all'importazione: serve allo storico. Per leggere lo storico usa `catTutti`, non `catalogo`.
- `stato.app`: blocco, ciclo (0 = deload iniziale, oltre `piano.cicli` = deload e test), prossima, `del` (deload scelto a mano, fino alla seduta C; non consuma il giro), `delDa` (solo dopo "Carichi normali" in un deload della scheda: ciclo a cui tornare se si rimette il deload prima di chiudere una seduta). A schermo non si nominano blocchi e cicli.
- `stato.attrezzi`: `{bar, ez, dischi:{peso: coppie}, ...}`. L'asta si ricava dal nome dell'esercizio ("EZ"): niente tasto per cambiarla; `usa` è dei dati vecchi e non si legge. Se impostato, i carichi `bil` (totali, asta compresa) sono solo quelli montabili a coppie. `land` conta solo i dischi, su una sola estremità, senza bilanciere; `land`, `car` e `zav` vanno di 2,5 in 2,5. Non c'è un menu: arriva da un backup, da `stato.attrezzi` in un file scheda o da un file `tipo:"attrezzi"` (solo quello), mai dal repository.
- `stato.tecnica`: `{id: [{d, v:[{e: errore, c: correzione}], ok}]}`, dai video analizzati fuori dall'app; arriva da un file `tipo:"tecnica"` con `tecnica` nella stessa forma e si unisce per data.
- `sedute.<id>`: `serie.<id esercizio>` = elenco di `{kg, r, rpe, t}`, più `a:'ez'` se fatta con l'EZ; `fine` nullo = seduta aperta.
- Seduta chiusa: si apre da Progressi, Calendario (`ui.pr` resta `sedute`, `ui.vs`); la modifica lavora su una bozza (`ui.bz`) e non tocca `prossima` né il ciclo.
- `palestra1-backup`: istante dell'ultimo backup riuscito su questo dispositivo, file o "Copia per Claude". Si legge solo in Altro: niente avvisi di backup né di riposo in Oggi o a fine seduta, per scelta. Chiusa la seduta, Oggi passa subito alla prossima senza pagina di riepilogo.
- Se il carico previsto non si monta e il più vicino è molto più leggero, non si abbassa: `manca` e avviso sui dischi.
- La progressione guarda solo le sedute dello stesso `blocco`: in un blocco nuovo valgono i `kg` della scheda, o un carico più alto già retto nel deload dello stesso blocco (`partenza`).
- `test.<data>`, `misure.<data>`.
- `cardio.<id>` (id = `c` + istante): `{d, t:'corsa'|'camminata', min, km, fc, f:'facile'|'media'|'dura'}`, scritto a mano dai numeri dell'orologio (un'app web non legge Salute). Non conta nella progressione; una corsa dura oggi o ieri dà solo un avviso (`corsaDura`). `ui.cf` = modulo aperto.
- `dieta.attuale`: piano del nutrizionista, solo da consultare: struttura descritta sopra `vDieta`. Arriva da un file `tipo:"dieta"`, mai dal repository. Quantità e alimenti si copiano dal piano, non si inventano né si correggono. `dieta.attuale.spesa` (facoltativo, senza il campo si vede solo il piano): piatti costruiti sul piano, con ingredienti `[nome, quantità, unità, reparto]`; ciò che nel piano non c'è ha `nuovo:1`, si vede "da confermare" (dal nutrizionista). Dieta mostra solo i piatti possibili per pasto e la spesa di quelli scelti con +: niente pianificazione della settimana, per scelta (`tot` e `vari` non si leggono più). `dieta.spesa`: scelte, spunte e porzioni (`p`, 1 = solo io) dell'utente, non si tocca importando una dieta. Un file `tipo:"dieta"` con solo `attuale.spesa`, senza `pasti`, aggiunge i piatti al piano esistente. Muscoli non è nella barra: si apre da Progressi, Corpo (`#muscoli`).
- File importabili: `{"app":"palestra","tipo":"scheda"|"backup"|"attrezzi"|"tecnica"|"dieta", ...}`.

## Regole da non rompere
- Non rinominare le chiavi `palestra1*` né gli `id` degli esercizi: lo storico è legato a quelli. Mantieni leggibili i dati vecchi.
- L'origine github.io è condivisa con le altre app dell'account: non usare `localStorage.clear()` e non cancellare cache senza il prefisso `palestra-`.
- Niente contatori di giorni consecutivi: la scheda prevede giorni di recupero.
- La pagina Scheda contiene solo la scheda: impostazioni, dati, regole e versione stanno in Altro.
- I test sono dati reali e vengono prima; i massimali vanno sempre indicati come stime.
- Manubri: si scrive solo il peso di uno ("15 kg"), mai "2 × 15 kg".
- Interfaccia essenziale: spiegazioni, note, sicurezza e video dell'esercizio stanno in "Come si esegue", chiuso. In Oggi ogni riga in più va giustificata. Testi minimi in tutta l'app: niente frasi che spiegano ciò che si vede già; restano sicurezza e avvisi sui dati.
- Nell'ultima serie di ogni esercizio l'RPE non è preselezionato e va scelto (`vuoleRpe`), tranne nel deload.
