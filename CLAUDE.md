# cprx-compendi — note per chi lavora su questo modulo

Modulo Foundry VTT con compendi italiani per il sistema `cyberpunk-red-core`:
oggetti dei supplementi e dei DLC, Journal di regole e RollTable.
Fatto per il gruppo di Volpe. Il repository GitHub (ItzLaVolpe17/cprx-compendi) è
**pubblico** per scelta di Volpe (dicembre 2026), per installarlo dal manifest
URL: per questo non devono mai entrarci PDF, testo estratto, trascrizioni o dati
delle filigrane. Va rispettata la Homebrew Content Policy di R. Talsorian Games:
solo riassunti con pagina, statistiche degli oggetti sì, ma **niente schede complete
di difese, PNG o mostri** (per questo le difese di Tales sono senza statistiche, con
la guida nel README), e i disclaimer RTG e CDPR in README, module.json e Indice.

## Vincoli sui contenuti

- I manuali sono copie personali con filigrana. Testi di Journal e descrizioni
  sono **riassunti scritti con parole nostre**, con il numero di pagina, mai
  trascrizioni. Le statistiche (costo, danni, PA, VD, perdita di umanità) invece
  vanno riportate esatte: niente numeri inventati.
- Le filigrane contengono nome e codice dell'acquirente (formato `Nome Cognome -
  123456`). Quando si estrae testo dai PDF va filtrato
  (`grep -vE " - [0-9]{6}"`) e nessun nome o codice deve finire nei sorgenti.
- Gli oggetti del Manuale Base stanno solo in `manuale-base.json` (generato, vedi
  sotto), con i loro compendi `cprx-base-*`; negli altri sorgenti `check.mjs`
  segnala i doppioni con `core_*`. I DLC che il sistema ha in inglese sono rifatti in italiano di
  proposito, spesso partendo dal documento del sistema (`base`).
- Niente Actor PNG e niente testo delle avventure, ma oggetti, veicoli, droni e
  regole riutilizzabili descritti dentro le avventure vanno inclusi (es. Tales of the RED).
- Inclusi anche i DLC che il sistema ha solo in inglese e che non sono tra i PDF
  (`tools/gen/sistema-dlc.mjs`), tradotti dalle descrizioni del sistema.
- Nomi italiani di Abilità, Ruoli e Capacità come nel Manuale Base italiano
  (Musica, Scaltrezza, Conoscenza della Zona, Tecnologia di Base, Meditech,
  Tecnico, Corporativo, Tutore dell'Ordine, Operatore, Garage, ecc.).

## Ambiente verificato

- Foundry VTT v12, build 12.343. Sistema `cyberpunk-red-core` 0.92.4, livello di
  migrazione 33 (`flags["cyberpunk-red-core"]._migration.current`).
- Il sistema dichiara `maximum: 12`; per V13 si alza `compatibility.verified` e
  si ricompila quando il sistema lo supporterà.

## Struttura

```
module.json               manifest; "packs" e "packFolders" li riscrive build.mjs
src/packs/<fonte>.json    un file per manuale: definizione + documenti
src/journal/<NN-nome>/    una JournalEntry per cartella
packs/<pack>/             LevelDB generati (quelli che Foundry carica)
tools/lib.mjs             percorsi, id stabili, lettura del sistema
tools/check.mjs           controlli sui sorgenti (gira anche prima del build)
tools/build.mjs           build: tools/build/<pack>/*.json e packs/<pack>/
tools/categories.mjs      in quale compendio e cartella finisce ogni oggetto
tools/extract-system.mjs  estrae i compendi del sistema in tools/.cache
tools/gen/*.mjs           generatori di alcuni src/packs (vedi sotto)
```

`tools/build`, `tools/.cache` e `tools/node_modules` sono generati.

## Compendi in uscita

I sorgenti restano divisi per manuale, ma il build smista gli oggetti in otto
compendi per categoria (`cprx-armi`, `cprx-munizioni`, `cprx-armature`,
`cprx-cyberware`, `cprx-equipaggiamento`, `cprx-upgrade`, `cprx-veicoli`,
`cprx-netrunning`) più `cprx-elflines` (tutto Elflines Online: gioco, armeria del
gioco, TCG con gadget e codici bottino, app Elftracker; regola `elflinesFolder`) secondo `tools/categories.mjs`: compendio dal tipo di
oggetto, cartella dal sottotipo (tipo d'arma, di cyberware, ecc.) o dal `folder`
del sorgente. Un oggetto può forzare il posto con `"category": "Cartella"` o
`"category": "cprx-pack:Cartella"`. Il manuale di provenienza è in
`system.source.book`/`page`, mostrato nell'intestazione della scheda. Più
`cprx-tabelle` (RollTable) e `cprx-regole` (Journal).

I sorgenti con `"manualeBase": true` (`manuale-base.json`, `cprx-base-tabelle.json`)
vanno invece nei compendi gemelli `cprx-base-*` (più `cprx-base-ferite` per le
Ferite Critiche), nella cartella "Compendi Extra: Manuale Base". Per loro
`check.mjs` non controlla i doppioni di nome. Le cartelle compendio del mondo
rimaste da layout vecchi si tolgono dal mondo (Folder di tipo Compendium vuote).

## Formato di un sorgente (`src/packs/<nome>.json`)

```json
{
  "label": "Nome mostrato",
  "book": "DLC Nome",          // source.book di ogni oggetto
  "items": [ { ... } ]          // oppure "type": "RollTable" e "tables": [ ... ]
}
```

Campi di un oggetto: `name`, `type` (se non c'è `base`), `base`
(`<pack del sistema>/<nome inglese>`, clona tipo, immagine, system ed effetti),
`page`, `book` (sostituisce quello del sorgente), `price`, `brand`, `folder`, `category`, `desc` (testo semplice, diventa HTML),
`system` (fuso sopra al resto), `img`, `effects`, `bonuses`
(`{ "abilita": n }`, diventa un effetto `bonuses.<abilita>`), `flags`.
Se `base` ha effetti attivi, `check.mjs` chiede `"keepEffects": true` (tenerli) o
`"effects": []`. L'`_id` deriva da sorgente + nome: rinominare un oggetto cambia il suo id e rompe
i link `@UUID` che lo puntano.

Tabelle: `{ name, formula, folder, desc, results: [ { range: [a, b], text } ] }`;
un risultato può anche essere `{ uuid, label }`. `check.mjs` controlla che i
range coprano tutta la formula senza buchi né doppioni.

## Generatori

Alcuni pack non vanno modificati a mano: si cambia il generatore e lo si rilancia
dalla radice del modulo.

- `tools/gen/black-chrome.mjs` -> i cinque `bc-*.json`
- `tools/gen/cyberpet.mjs`, `cocktail.mjs` -> i rispettivi pack
- `tools/gen/toggles-temple.mjs` -> `dlc-toggles-temple.json`; legge il testo del
  PDF estratto con pdftotext (argomenti: file di testo, file json di uscita)
- `tools/gen/tabelle.mjs` -> `cprx-tabelle.json` (legge anche
  `tools/gen/rocker-index-nomi.txt`; le tabelle dei DLC gratuiti del 2024-2026
  sono in `tools/gen/tabelle-extra.mjs`, che esporta `extra(t)`)
- `tools/gen/dlc-extra.mjs` -> `dlc-extra.json`: oggetti dei DLC gratuiti
  aggiunti a dicembre 2026 (Punkorazzata, Stickball, Inseguendo il Bianconiglio,
  Hope Reborn+, Segotari Power, Invented Tech Upgrades, Cyberware Enhancements,
  Magic Returns); ogni oggetto ha il suo `book`
- `tools/gen/sistema-dlc.mjs` -> `sistema-dlc.json` (DLC del sistema non tra i PDF;
  Black Chrome+ ha nomi e pagine del PDF italiano gratuito)
- `tools/gen/tales.mjs` -> `tales-of-the-red.json`
- `tools/gen/edgerunners.mjs` -> `edgerunners-mission-kit.json` (Arsenale del
  Regolamento del Mission Kit, già convertito per RED: armi, cyberware, Conversioni)
- `tools/gen/manuale-base.mjs` -> `manuale-base.json` e `cprx-base-tabelle.json`:
  ogni oggetto dei pack `core_*` del sistema, clonato (`base`), con nome e
  descrizione da `tools/gen/manuale-base-it.json` (nostre traduzioni e correzioni,
  chiave nome inglese o `<pack>/<nome>`), poi da `babele/it` del sistema, poi il
  nome del sistema (programmi, droghe e marche restano in inglese come nel
  Manuale Base italiano). Abilità, Ruoli e tabelle interne non si traducono: il
  sistema le cerca per nome inglese (`weaponSkill`, `dvTable`).
- `tools/gen/indice.mjs` -> `src/journal/00-indice` (legge l'ultimo build: va
  lanciato dopo un build e seguito da un altro build)

## Journal (`src/journal/<NN-nome>/`)

- `_entry.json`: `{ "name": "...", "folder": "Regole Base | Regole DLC", "gmOnly": true? }`.
  Con `gmOnly` i giocatori non vedono la voce.
- `NN-pagina.html`: una pagina per file, in ordine di nome. Il titolo della pagina
  è il primo `<h1>`. HTML semplice: `h1`, `h2`, `p`, `ul/ol`, `table`.
- Link agli oggetti: `@UUID[Compendium.cprx-compendi.<pack>.Item.<id>]{Testo}`;
  l'id si legge in `tools/build/<pack>/`.

## Build e verifica

```powershell
cd tools
node gen/tabelle.mjs
node gen/manuale-base.mjs
node build.mjs
node gen/indice.mjs
node build.mjs
```

Il mondo di prova (`cyberpunk-red-testing`) blocca i LevelDB: va chiuso prima
del build (`game.shutDown()` dalla console del GM), poi rilanciato. In Foundry:
aprire ogni compendio, trascinare qualche oggetto su un personaggio di prova,
aprire i Journal e controllare la console.
