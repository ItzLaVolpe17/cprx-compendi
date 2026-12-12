# Compendi Extra: compendi in italiano per Cyberpunk RED (`cprx-compendi`)

Modulo Foundry VTT per il sistema `cyberpunk-red-core`, fatto per il nostro gruppo di gioco.
Contiene, in italiano:

- **Oggetti** divisi per categoria, ognuno con cartelle per tipo: Armi, Munizioni
  ed Esplosivi, Armature e Abbigliamento, Cyberware, Equipaggiamento, Upgrade
  Accessori e App, Veicoli e Droni, Cyberdeck e Netrunning, più un compendio
  Elflines Online con tutto ciò che riguarda il gioco (armeria del gioco, TCG,
  gadget, codici bottino). Vengono da Black
  Chrome, Danger Gal Dossier, Interface RED vol. 1, Tales of the RED, Elflines
  Online TCG, Edgerunners Mission Kit, dai DLC italiani (compresi quelli gratuiti
  di Need Games, come Black Chrome+ e La Temibile Punkorazzata), dai DLC gratuiti
  inglesi di R. Talsorian (Segotari Power, Invented Tech Upgrades, Cyberware
  Enhancements, Elflines Online: Magic Returns) e dai DLC che il sistema ha solo in inglese. Il
  manuale e la pagina di ogni oggetto sono nell'intestazione della sua scheda.
- **Manuale Base**: gli oggetti del Manuale Base che il sistema ha in inglese
  (armi, munizioni, armature e abbigliamento, cyberware, equipaggiamento,
  upgrade, veicoli, programmi, Ferite Critiche), tradotti in italiano con le
  stesse statistiche ed effetti, in compendi a parte, più le tabelle delle
  Ferite Critiche. Abilità, Ruoli e tabelle interne del sistema restano quelle
  del sistema: il sistema le cerca per nome inglese.
- **Regole e Riferimenti**: Journal con il riassunto delle regole base e delle
  regole opzionali di ogni manuale, più un *Indice dei Manuali* che dice dove
  trovare il contenuto di ciascuno.
- **Tabelle Casuali**: RollTable dei DLC (guasti, meteo, generatore di armi,
  conapt, campagne rapide, loot box, tarocchi, nemici temprati, appuntamenti,
  agganci per quartiere, screamsheet, tabelle di Single Player Mode+, ecc.).

Testi e descrizioni sono riassunti, non trascrizioni: per i dettagli servono i
manuali, che il modulo non sostituisce. Non è un prodotto
ufficiale di R. Talsorian Games, CD Projekt Red o Need Games.

## Cosa non c'è, e perché

Il modulo segue la [Homebrew Content Policy di R. Talsorian Games](https://rtalsoriangames.com/homebrew-content-policy/):
gratuito, solo riassunti con il numero di pagina, statistiche degli oggetti (armi,
armature, cyberware, equipaggiamento) come permesso per i VTT. La policy vieta le
schede complete di difese, PNG e mostri "in any form", quindi:

- niente attori PNG e niente schede di mostri (bestiari di Elflines Online compresi);
- le **difese di Tales of the RED** (pag. 174) e i droni delle missioni (pagg. 70 e
  126) ci sono come oggetti, ma **senza statistiche**. Sotto c'è come aggiungerle.

## Aggiungere le statistiche delle difese (Tales of the RED)

Serve il proprio Tales of the RED: Storie di Strada, aperto all'Appendice A
(pag. 174) o alle pagine dei droni (70 e 126). Gli oggetti stanno nei compendi
*Veicoli e Droni* (cartella Droni: Drone Aereo Grande, Drone Terrestre, Mini Drone
Aereo, Sciame di Droni Aerei, Drone Subacqueo RVO, Drone Subacqueo Militech NASS-54,
Crostacioide Classe Macrocheira, Drone Telecamera Volante) ed *Equipaggiamento*
(cartella Difese e Trappole: Torretta Automatica, Griglia Laser, Pannello
Stordente, Pavimento Elettrificato).

1. **Solo come promemoria (difese ambientali).** Trascinare l'oggetto dal compendio
   nella barra Oggetti del mondo, aprirlo e scrivere nella descrizione armamento o
   effetto, VEL, Punti Ferita, numero di Combattimento, VD per notarla e VD e tempo
   per neutralizzarla.
2. **Per combatterci (droni e torrette).** Nella barra Attori creare un attore di
   tipo *Recluta (PNG)* con il nome della difesa, poi:
   - impostare **Punti Ferita** (massimi e attuali) e **VEL** come nel manuale;
   - trascinare sull'attore le **armi** indicate, prese dai compendi Armi del modulo
     o del sistema, con le munizioni giuste dal compendio Munizioni; se il manuale
     dice "una (o due) a scelta" prenderne quante dice;
   - il **numero di Combattimento** si ottiene con RIF + Abilità dell'arma: lasciare
     le altre STAT basse e scegliere RIF e Abilità che diano quel totale (es.
     Combattimento 14 con una pistola = RIF 6 e Pistole 8);
   - per uno sciame che attacca "come un'Arma da Mischia Molto Pesante" dargli
     quell'arma dal compendio Armi;
   - annotare nelle note VD e tempo per neutralizzarla e quale Nodo di Controllo
     dell'Architettura di Rete la comanda.
3. **Riusarle.** Raccogliere attori e oggetti completati in un compendio del proprio
   mondo (barra Compendi, *Crea Compendio*). Restano nel proprio mondo: non vanno
   aggiunti a questo repository né condivisi pubblicamente.

La stessa guida è in Foundry, nel Journal *Tales of the RED: Difese e Materiale
Riutilizzabile*.

## Note legali

*Compendi Extra is unofficial content provided under the Homebrew Content Policy of
R. Talsorian Games and is not approved or endorsed by RTG. This content references
materials that are the property of R. Talsorian Games and its licensees.*

*This is an unofficial fan work and is not approved/endorsed by CD PROJEKT RED.*

Cyberpunk è un marchio registrato di CD Projekt Red S.A. Il materiale di
Cyberpunk: Edgerunners è © CD PROJEKT S.A. Le edizioni italiane sono di Need Games.
R. Talsorian Games può chiedere la rimozione di questo contenuto in qualsiasi
momento: in quel caso il repository va reso privato o cancellato.

## Requisiti

- Foundry VTT v12 (provato sulla build 12.343).
- Sistema Cyberpunk RED (`cyberpunk-red-core`, provato con la 0.92.4).

## Installazione

In Foundry, *Installa Modulo*, incollare come URL del manifest:

```
https://github.com/ItzLaVolpe17/cprx-compendi/releases/latest/download/module.json
```

In alternativa la cartella va copiata a mano in `Data/modules/cprx-compendi`.
Poi, nel mondo di Cyberpunk RED, *Gestisci Moduli*, attivare **Compendi Extra — Cyberpunk RED**. I compendi
compaiono nelle cartelle `Compendi Extra: Oggetti`, `Compendi Extra: Manuale Base`
e `Compendi Extra: Regole e Tabelle` della barra dei Compendi.

I giocatori vedono i compendi in sola lettura. Alcune voci dei Journal (regole
casalinghe e creazione dei PNG) sono visibili solo al GM.

## Ricostruire i compendi

Le cartelle `packs/` sono generate. I sorgenti sono in `src/`; per rigenerarle
serve Node.js 18 o più recente:

```powershell
cd tools
npm install
node gen/tabelle.mjs
node gen/manuale-base.mjs
node build.mjs
node gen/indice.mjs
node build.mjs
```

Il mondo che usa il modulo deve essere chiuso durante la compilazione, perché
Foundry tiene bloccati i file dei compendi.

Per V13: quando il sistema supporterà V13, basterà alzare
`compatibility.verified` e ricompilare dai sorgenti.

## Lavorare da un altro computer (es. Mac)

Il repository va clonato direttamente nella cartella dei moduli di Foundry, accanto
al sistema installato, perché gli strumenti leggono il sistema da
`../../systems/cyberpunk-red-core`:

```bash
cd ~/Library/"Application Support"/FoundryVTT/Data/modules
git clone https://github.com/ItzLaVolpe17/cprx-compendi.git
cd cprx-compendi/tools
npm install
node extract-system.mjs   # rigenera tools/.cache dai compendi del sistema
node check.mjs
```

Poi la sequenza di build sopra. `packs/` è già nel repository, quindi il modulo
funziona anche senza ricompilare.

## Nuova release

Alzare `version` e `download` in `module.json`, fare build e commit, poi creare
la release `v<versione>` con allegati `module.json` e `module.zip` (che contiene
`module.json`, `README.md` e `packs/`).
