# Istruzioni per Claude Code

- Rispondi in italiano. Testi dell'app in italiano.
- Niente build, bundler o dipendenze esterne: HTML, CSS e JavaScript semplici, percorsi sempre relativi.
- Il primo uso è su telefono, a dito e in verticale, spesso con poca rete. Deve funzionare anche su PC.
- **Il repository è pubblico: nessun dato personale.** Scheda, carichi, peso, test e sedute non vanno mai nei file, nemmeno come esempio.

## Struttura
- `index.html`: tutta l'app. Le regole di progressione stanno tra `/*CORE*/` e `/*END*/`.
- `sw.js`: uso senza rete. Se aggiungi un file, mettilo in `FILE` e aumenta la versione della cache.
- Dopo ogni modifica alla progressione: `node test/progressione.js`.
- A ogni modifica visibile aumenta `VERSIONE` in `index.html` e la cache in `sw.js`.

## Dati (localStorage, chiave `palestra1`)
- `piano.attuale`: sedute A/B/C. Esercizio: `id, n, s, lo, hi, kg, t, rpe, rec, m`; facoltativi `note, sic, video, lato, u, ss, da, cicli, fermo, rt`.
  `t`: `bil` bilanciere, `man` manubri, `car` carrucola, `land` landmine, `zav` zavorra, `cl` corpo libero, `ela` elastico. `m`: muscolo = 1 diretto, 0,5 in aiuto. `cicli`: `d` dispari, `p` pari.
- Superserie: stessa etichetta `ss` (o esercizi vicini con `ss` se il primo ha `rec` 0). I numeri 1, 2, 3A, 3B sono calcolati da `sigle`, non salvati.
- `stato.app`: blocco, ciclo (0 = deload iniziale, oltre `piano.cicli` = deload e test), prossima.
- `stato.attrezzi`: `{bar, ez, dischi:{peso: coppie}, usa:{id: 'bar'|'ez'}}`. Se impostato, i carichi `bil` e `land` (totali, asta compresa) sono solo quelli montabili a coppie; `land` usa sempre il bilanciere e mostra i dischi su una sola estremità. `car` e `zav` vanno di 2,5 in 2,5. Si imposta sul telefono, mai nel repository.
- `sedute.<id>`: `serie.<id esercizio>` = elenco di `{kg, r, rpe, t}`; `fine` nullo = seduta aperta.
- `palestra1-backup`: istante dell'ultimo backup riuscito su questo dispositivo.
- La progressione guarda solo le sedute dello stesso `blocco`: in un blocco nuovo valgono i `kg` della scheda.
- `test.<data>`, `misure.<data>`.
- File importabili: `{"app":"palestra","tipo":"scheda"|"backup", ...}`.

## Regole da non rompere
- Non rinominare le chiavi `palestra1*` né gli `id` degli esercizi: lo storico è legato a quelli. Mantieni leggibili i dati vecchi.
- L'origine github.io è condivisa con le altre app dell'account: non usare `localStorage.clear()` e non cancellare cache senza il prefisso `palestra-`.
- Niente contatori di giorni consecutivi: la scheda prevede giorni di recupero.
