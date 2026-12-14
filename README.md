# Titoli di coda

Quando inizia davvero il film e a che ora esci dalla sala.

- Inserisci l'orario dello spettacolo, la durata del film e i minuti di pubblicità e trailer.
- Se c'è l'intervallo, aggiungi quanto dura: viene messo a metà film.
- Vedi inizio e fine reali, una linea del tempo e il totale in sala.
- "Condividi" prepara una frase da copiare e incollare.
- Ricorda gli ultimi valori inseriti, si installa come app (PWA) e funziona offline.

## Struttura

Sito statico senza build, in un solo file: `index.html` (HTML, CSS e JS), più `sw.js`, `manifest.webmanifest`, `icons/` e `fonts/`.

Font inclusi in `fonts/`: [Big Shoulders Display](https://fonts.google.com/specimen/Big+Shoulders+Display) e [Barlow](https://fonts.google.com/specimen/Barlow), licenza SIL Open Font License 1.1.

## Provarlo in locale

```sh
python3 -m http.server 8000
```

e apri http://localhost:8000.

## Pubblicazione

Ogni push su `main` pubblica il sito su GitHub Pages tramite `.github/workflows/deploy.yml`. In **Settings → Pages** la sorgente deve essere **GitHub Actions**.

Quando modifichi i file del sito, aumenta `VERSION` in `sw.js` così le app installate scaricano la versione nuova.
