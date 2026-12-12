// Genera src/packs/cprx-tabelle.json (RollTable dei DLC).
// Testi riassunti con parole mie; numeri e VD come nei manuali.
// Uso: node tools/gen/tabelle.mjs (dalla radice del modulo)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { extra } from "./tabelle-extra.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

// t(nome, formula, cartella, descrizione, righe): righe = array di testi (range 1..n) o di [range, testo]
const tables = [];
function t(name, formula, folder, desc, rows) {
  const results = rows.map((r, i) => (Array.isArray(r) ? { range: r[0], text: r[1] } : { range: [i + 1, i + 1], text: r }));
  tables.push({ name, formula, folder, desc, results });
}

// ---------------------------------------------------------------- Quando la tua Roba si Rompe (pagg. 6-10)
const RR = "Quando la tua Roba si Rompe";
const rrDesc = (p) => `Malfunzionamento di un oggetto Danneggiato. DLC Quando la tua Roba si Rompe, pag. ${p}.`;
t("Malfunzionamenti: Armature", "1d6", RR, rrDesc(6), [
  "Fibre allentate o piastre deboli: per un giorno ogni ablazione toglie 1 PA in più.",
  "Cinghie usurate: per un giorno, con una Ferita Critica l'armatura di quella parte del corpo si stacca.",
  "Crepe e strappi: per un giorno ogni attacco a segno fa 1 danno diretto ai PF e abla di 1, anche se non supera il PA.",
  "Bilanciamento sbagliato: per un giorno la penalità dell'armatura sale di 1 (anche se era 0).",
  "L'armatura si sposta e lascia zone scoperte: per un minuto il PA è dimezzato contro armi da fuoco ed esplosivi.",
  "Difetto invisibile: per un giorno ogni ablazione toglie 2 PA in più.",
]);
t("Malfunzionamenti: Cyberdeck", "1d6", RR, rrDesc(7), [
  "Dati letti male: un programma scelto dal GM che dà un bonus a Interfaccia, al prossimo uso dà invece una penalità uguale.",
  "Feedback: la prima volta che il Netrunner si scollega, un programma a caso viene Distrutto.",
  "Bug: un Black ICE a caso del deck, per un Round dopo l'attivazione, attacca il Netrunner. Senza Black ICE, un programma a caso si blocca per un minuto.",
  "Porta del Connettore allentata: al prossimo danno in un'Architettura serve Elettronica e Sicurezza VD 15 per non essere scollegati a forza.",
  "Falso allarme: al prossimo Collegamento il deck emette un forte bip per un minuto (a meno di distruggerlo).",
  "Deck da ottimizzare: per un minuto dopo il Collegamento, un'Azione NET in meno (minimo 1).",
]);
t("Malfunzionamenti: Cyberarti e Borgware", "1d6", RR, rrDesc(7), [
  "Un'opzione del cyberarto si spegne per un minuto; se era estratta (es. arma popup) non rientra per un minuto.",
  "Tic che tradisce le intenzioni: -2 alle Prove sociali per un minuto.",
  "Glitch motorio: Concentrazione VD 15 per non lasciar cadere ciò che si impugna (braccio) o non cadere Proni (gamba).",
  "Microfratture: per un'ora un 10 naturale in una Prova col cyberarto causa la Ferita Critica Strappo Muscolare.",
  "Troppa forza: il personaggio colpisce il bersaglio più vicino (attacco di Rissa).",
  "Articolazioni bloccate per un minuto: il braccio non prende né lascia nulla, la gamba dà -1 VEL (minimo 1).",
]);
t("Malfunzionamenti: Cyberottiche e Cyberudito", "1d6", RR, rrDesc(7), [
  "Dati spazzatura nei sensi: -1 alle Prove di vista o udito per un minuto o finché non si spende un'Azione per pulire.",
  "Percezione distorta: -1 per un minuto alle Prove di prospettiva (occhi) o equilibrio (udito).",
  "Definizione sballata: per un'ora visione monocroma o fischio continuo. Da interpretare.",
  "Circuito usurato: per un'ora nessun collegamento wireless con dispositivi esterni (Agent, tracciatori, ecc.).",
  "Un'opzione si accende da sola per un Round: -2 alle Prove di vista o udito.",
  "Per un'ora non si riconoscono le persone dal volto (occhi) o dalla voce (udito).",
]);
t("Malfunzionamenti: Impianti Esterni, Interni e Fashionware", "1d6", RR, rrDesc(8), [
  "Tossine nel sangue: nausea per un giorno, -2 a Resistere a Tortura/Droghe.",
  "Surriscaldamento: 5 danni diretti ai PF, ignorando l'armatura.",
  "Ronzii e cattivo odore: per un'ora niente bonus a Guardaroba e Stile e -2 alle Prove sociali.",
  "Dolore acuto: per un Round ogni Prova richiede prima Concentrazione VD 13, altrimenti l'azione fallisce.",
  "Glitch per un giorno: il Laccio Osseo-Muscolare dà i bonus ma +1 ai Tiri della Morte; le armature funzionano ma non si riparano da sole; gli altri impianti si spengono.",
  "Infezione: per un giorno ogni Colpo Critico su quella parte del corpo toglie 5 PF in più.",
]);
t("Malfunzionamenti: Neuralware", "1d6", RR, rrDesc(8), [
  "Rumore nei dati: -4 alla Concentrazione per un giorno.",
  "Sovraccarico: un'opzione attiva a caso si spegne (o una spenta si accende); cambiarla costa un'Azione.",
  "Fitta al cranio: per un Round ogni Prova richiede prima Concentrazione VD 13, altrimenti l'azione fallisce.",
  "Euforia improvvisa: -2 a tutte le Prove per un minuto.",
  "Mente annebbiata: -1 alle Prove basate su INT per un'ora.",
  "Centri del linguaggio in tilt: per un minuto si dicono solo frasi senza senso.",
]);
t("Malfunzionamenti: Droni", "1d6", RR, rrDesc(8), [
  "Riconoscimento bersagli guasto: il prossimo attacco del drone va contro un alleato.",
  "Riconoscimento completamente guasto: per un'ora tutti sono alleati o tutti nemici (sceglie il GM).",
  "Ricevitore difettoso: per un'ora il drone si spegne se va oltre 2 m dal trasmettitore.",
  "Backdoor: per un giorno disattivare il drone con Elettronica e Sicurezza richiede un'Azione invece di 5 minuti.",
  "Un pezzo della dotazione smette di funzionare per un minuto.",
  "Locomozione inceppata: VEL dimezzata (per eccesso) per un'ora.",
]);
t("Malfunzionamenti: Equipaggiamento Generico ed Elettronico", "1d6", RR, rrDesc(9), [
  "Funziona male: per un giorno niente bonus e -1 alle Prove con l'oggetto.",
  "Incidente (scossa, taglio, urto): 5 danni diretti ai PF.",
  "Agli sgoccioli: dopo il prossimo uso l'oggetto è Distrutto.",
  "Attrezzo pessimo: per un minuto niente bonus e -2 alle Prove con l'oggetto.",
  "Per un'ora l'oggetto non esegue una funzione scelta dal GM.",
  "Guasto nascosto: all'inizio del mese l'oggetto conta come senza manutenzione, anche se coperto o se la Prova riesce.",
]);
t("Malfunzionamenti: Telai Lineari e Cyberchair", "1d6", RR, rrDesc(9), [
  "Attuatori fuori sincrono: per un minuto dopo ogni Movimento il GM sposta il personaggio di 2 m a destra o sinistra.",
  "Corto circuito: 5 danni diretti ai PF, ignorando l'armatura.",
  "Telaio Lineare: per un'ora non aumenta il FIS (PF, Soglia e Tiro della Morte restano invariati). Cyberchair: -1 VEL per un'ora.",
  "Giunti bloccati: -1 alle Prove di DES e RIF per un minuto.",
  "Pistone rumoroso: -2 a Furtività per un'ora, salvo restare immobili.",
  "Perdita di fluido. Telaio innestato: nausea per un giorno, -2 a Resistere a Tortura/Droghe. Telaio esterno o Cyberchair: scia puzzolente da interpretare.",
]);
t("Malfunzionamenti: Veicoli", "1d6", RR, rrDesc(9), [
  "Motore che tossisce: per un giorno l'avviamento richiede Tecnologia dei Veicoli VD 15, altrimenti l'Azione è sprecata.",
  "Caos: per un minuto radio, luci, clacson e tergicristalli si attivano a caso.",
  "Fumo dal motore: velocità (combattimento e narrativa) dimezzata per eccesso per un'ora.",
  "Ingolfato: durante il giorno il GM può chiedere Tecnologia dei Veicoli VD 15; se fallisce il veicolo si ferma e serve un'Azione per ripartire.",
  "Comandi poco reattivi: -2 alle Prove di guida per un'ora.",
  "Microfratture nel telaio: per un'ora ogni colpo fa danni raddoppiati come su un punto debole.",
]);
t("Malfunzionamenti: Armi ed Esplosivi", "1d6", RR, rrDesc(10), [
  "Filo smussato o canna sporca: -1d6 ai danni per un minuto.",
  "Incidente. A distanza: il prossimo attacco colpisce un alleato entro 6 m dal bersaglio. Mischia: l'arma cade. Granata: cade ai piedi del lanciatore ed esplode (la Prova d'Attacco fissa il VD per schivare).",
  "Mira imprecisa: -2 alla prossima Prova d'Attacco.",
  "Efficacia ridotta: per un minuto niente Ferite Critiche con l'arma.",
  "Inceppamento dopo il prossimo attacco, qualunque sia la Qualità. Granata: cade senza esplodere, si può raccogliere e riprovare.",
  "Armi da fuoco: tutte le munizioni caricate sono Completamente Distrutte. Mischia o archi: per un minuto Bassa Qualità (se già lo erano, Distrutte). Granata: Completamente Distrutta.",
]);

// ---------------------------------------------------------------- Conapt Corporativi e Monolocali (pag. 9)
const CO = "Conapt e Monolocali";
t("Conapt Corporativo Casuale", "1d10", CO, "Alloggio corporativo a caso. DLC Conapt Corporativi e Monolocali, pag. 9; descrizioni nel Journal del DLC.", [
  "Cupola Abitativa Alpha della Biotechnica (Distretto Universitario, CO1)",
  "Quartiere Verticale \"Sapori del Mondo\" della Continental Brands (Little Europe, CO2)",
  "Complesso Abitativo Danger Gal, \"Danger Zone\" (Little Europe, CO3)",
  "Alloggi Operativi Militech (Base Militare NorCal, CO4)",
  "Westbrook Private Acres della Network 54 (New Westbrook, CO5)",
  "Alloggio Temporaneo Congiunto Petrochem e SovOil (Watson Development, CO6)",
  "Innovation Hub della Rocklin Augmentics (New Westbrook, CO7)",
  "Living Center Corporativo del Trauma Team (Watson Development, CO8)",
  "Corp Terrace \"I Giardini Pensili\" della Ziggurat (Upper Marina, CO9)",
  "MicroVillage del Parco Uffici della Zhirafa (Zona Industriale di Heywood, CO10)",
]);
t("Monolocale Casuale", "1d10", CO, "Monolocale a caso. DLC Conapt Corporativi e Monolocali, pag. 9; descrizioni nel Journal del DLC.", [
  "Motel Convertito in Monolocali (Heywood/Santo Domingo, MO7)",
  "Coronado Heights (Rancho Coronado, MO2)",
  "Monolocali Molo 14 (South Night City, MO10)",
  "Glenlife Perfected (La Valle, MO3)",
  "Heywood Suites (Heywood, MO4)",
  "Marina FloatHomes (Upper Marina, MO5)",
  "Parkside Living (Distretto Universitario, MO9)",
  "Playhouse (Pacifica Playground, MO8)",
  "Silverhand Studios (South Night City, MO1)",
  "Studio Reclamato di South Night City (South Night City, MO6)",
]);

// ---------------------------------------------------------------- Meteo di Night City (pag. 3)
const ME = "Meteo di Night City";
const meDesc = "DLC Meteo di Night City, pag. 3. Tirare una volta per la Temperatura e una per le Condizioni; con Strane si tira sul Clima Bizzarro. Effetti nel Journal del DLC.";
const stagioni = [
  ["Dicembre-Febbraio",
    ["Fredda (circa 2°C)", "Fredda (circa 4°C)", "Fredda (circa 4°C)", "Fresca (circa 10°C)", "Fresca (circa 10°C)", "Fresca (circa 15°C)"],
    ["Cielo limpido", "Pioggerellina/Nevischio", "Nuvoloso", "Nuvoloso", "Pioggia battente/Grandine", "Strane: tira sul Clima Bizzarro"]],
  ["Marzo-Maggio",
    ["Fredda (circa 4°C)", "Fresca (circa 10°C)", "Fresca (circa 10°C)", "Fresca (circa 10°C)", "Mite (circa 15°C)", "Mite (circa 21°C)"],
    ["Cielo limpido", "Pioggerellina", "Nuvoloso", "Pioggerellina", "Pioggia battente", "Strane: tira sul Clima Bizzarro"]],
  ["Giugno-Agosto",
    ["Mite (circa 15°C)", "Mite (circa 21°C)", "Mite (circa 21°C)", "Calda (circa 27°C)", "Calda (circa 27°C)", "Calda (circa 32°C)"],
    ["Pioggerellina", "Cielo limpido", "Nuvoloso", "Nuvoloso", "Cielo limpido", "Strane: tira sul Clima Bizzarro"]],
  ["Settembre-Novembre",
    ["Fresca (circa 4°C)", "Mite (circa 15°C)", "Mite (circa 15°C)", "Mite (circa 15°C)", "Mite (circa 21°C)", "Calda (circa 27°C)"],
    ["Pioggerellina/Nevischio", "Cielo limpido", "Nuvoloso", "Nuvoloso", "Cielo limpido", "Strane: tira sul Clima Bizzarro"]],
];
for (const [mesi, temp, cond] of stagioni) {
  t(`Meteo ${mesi}: Temperatura`, "1d6", ME, meDesc, temp);
  t(`Meteo ${mesi}: Condizioni`, "1d6", ME, meDesc, cond);
}
t("Meteo: Clima Bizzarro", "1d10", ME, "DLC Meteo di Night City, pag. 3. Condizione e durata; effetti nel Journal del DLC.", [
  "Tempesta Radioattiva (dura 1d6×10 minuti)",
  "Tempesta di Cenere (dura 1d6×10 minuti)",
  "Inondazione (dura 1d6 giorni)",
  "Pioggia di Sangue (dura 1d6 ore)",
  "Pioggia Acida (dura 1d6 ore)",
  "Temporale Mortale (dura 1d6×10 minuti)",
  "Smog d'Inversione (dura 1d6 giorni)",
  "Ondata di Freddo se la temperatura è Fresca o Fredda, altrimenti Ondata di Caldo (dura 1d6 giorni)",
  "Tempesta di Polvere (dura 1d6×10 minuti)",
  "Blackout (dura 1d6 giorni)",
]);

// ---------------------------------------------------------------- Toggle's Temple: Gunground (pagg. 15-18)
const TT = "Generatore di Armi (Toggle's Temple)";
const ttDesc = (p) => `DLC Toggle's Temple, "Gunground", pag. ${p}. Si tira o si sceglie; procedura nel Journal del DLC.`;
t("Arma Casuale: Produttore", "1d100", TT, ttDesc(15), [
  [[1, 10], "Tecnico locale"], [[11, 12], "Armaiolo dei nomadi"], [[13, 20], "Arasaka"],
  [[21, 23], "BudgetArms (probabilmente di Bassa Qualità)"], [[24, 25], "Centurion Essentials"],
  [[26, 27], "Chadran Arms"], [[28, 29], "Constitutional Arms"], [[30, 31], "Dai Lung (probabilmente di Bassa Qualità)"],
  [[32, 32], "Eagletech (probabilmente arco o balestra)"], [[33, 33], "Everest VentureWare (probabilmente arco, balestra o fucile)"],
  [[34, 34], "Faisal's Customs"], [[35, 37], "Federated Arms"], [[38, 38], "Georgia Arms (probabilmente di Bassa Qualità)"],
  [[39, 54], "GunMart (probabilmente di Bassa Qualità)"], [[55, 55], "IMI"], [[56, 56], "Kendachi"],
  [[57, 58], "KTech"], [[59, 60], "Magnum Opus"], [[61, 61], "Malorian Arms (probabilmente di Alta Qualità)"],
  [[62, 62], "MetaCorp"], [[63, 65], "Midnight Arms"], [[66, 76], "Militech"], [[77, 78], "Mustang Arms"],
  [[79, 80], "Nova Arms"], [[81, 82], "Pursuit Security Inc."], [[83, 85], "Rostović"],
  [[86, 86], "Sanroo Firearms di Tokyo (rendila kawaii!)"], [[87, 87], "Segotari (probabilmente un crossover con Elflines Online)"],
  [[88, 89], "Sternmeyer (raramente di Bassa Qualità)"], [[90, 91], "Stolbovoy"], [[92, 95], "Techtronika Russia"],
  [[96, 97], "Towa Manufacturing"], [[98, 98], "Tsunami Arms (probabilmente di Alta Qualità)"],
  [[99, 100], "UrbanTech (raramente di Alta Qualità)"],
]);
t("Arma Casuale: Tipo", "1d10", TT, ttDesc(16), [
  "Pistola Media (costo base 50 E$, Costosa)",
  "Pistola Pesante (100 E$, Premium)",
  "Pistola Molto Pesante (100 E$, Premium)",
  "Mitra (100 E$, Premium)",
  "Mitra Pesante (100 E$, Premium)",
  "Shotgun (500 E$, Onerosa)",
  "Fucile d'Assalto (500 E$, Onerosa)",
  "Fucile da Cecchino (500 E$, Onerosa)",
  "Tira 1d6: pari Arco, dispari Balestra (100 E$, Premium)",
  "Tira 1d6: 1-4 Lanciagranate, 5-6 Lanciarazzi (500 E$, Onerosa)",
]);
t("Arma Casuale: Qualità", "1d6", TT, ttDesc(16), [
  [[1, 3], "Bassa Qualità (costo: una Categoria in meno)"],
  [[4, 5], "Qualità Standard (costo invariato)"],
  [[6, 6], "Alta Qualità (costo: una Categoria in più)"],
]);
t("Arma Casuale: Accessorio per Pistole", "1d6", TT, ttDesc(17), [
  "Caricatore a Tamburo (+500 E$)", "Caricatore Esteso (+100 E$)", "Mirino a Infrarossi (+500 E$)",
  "Silenziatore (+100 E$)", "Collegamento Smartgun (+500 E$)", "Mirino di Precisione (+100 E$)",
]);
t("Arma Casuale: Accessorio per Armi a Spalla", "1d10", TT, ttDesc(17), [
  "Tira 1d6: 1-5 Baionetta, 6 Baionetta Aerodermica (+100 E$)", "Caricatore a Tamburo (+500 E$)",
  "Caricatore Esteso (+100 E$)", "Spara-Rampino (+100 E$)", "Lanciagranate (+500 E$)",
  "Mirino a Infrarossi (+500 E$)", "Doppietta (+500 E$)", "Silenziatore (+100 E$)",
  "Collegamento Smartgun (+500 E$)", "Mirino di Precisione (+100 E$)",
]);
t("Arma Casuale: Accessorio per Armi Pesanti", "1d6", TT, ttDesc(18), [
  "Caricatore a Tamburo (+500 E$)", "Caricatore Esteso (+100 E$)", "Mirino a Infrarossi (+500 E$)",
  "Silenziatore se applicabile, altrimenti ritira (+100 E$)", "Collegamento Smartgun (+500 E$)", "Mirino di Precisione (+100 E$)",
]);
t("Arma Casuale: Accessorio per Tiro con l'Arco", "1d6", TT, ttDesc(18), [
  [[1, 1], "Spara-Rampino se applicabile, altrimenti ritira (+100 E$)"],
  [[2, 3], "Mirino a Infrarossi (+500 E$)"],
  [[4, 4], "Collegamento Smartgun (+500 E$)"],
  [[5, 6], "Mirino di Precisione (+100 E$)"],
]);

// ---------------------------------------------------------------- Elflines Online the TCG (pag. 7)
t("ELO TCG: Carta Bottino (Jolly)", "2d6", "Elflines Online", "Oggetto di Elflines Online sbloccato dal codice di un Jolly. DLC Elflines Online the TCG, pag. 7 (prezzo della carta singola tra parentesi).", [
  [[2, 2], "Super Martello da Riparazione: riparazioni istantanee a metà prezzo in oro (100 E$)."],
  [[3, 3], "Tenda Minuscola: una per giocatore, una volta ogni 24 ore; dopo 1 minuto di montaggio (annullato se si subiscono danni) libera dal Miasma una piccola area per 10 minuti (50 E$)."],
  [[4, 4], "Bandiera del Duello: duelli consensuali fuori dal Miasma; chi perde resta a 1 PF, chi vince recupera tutti i PF (50 E$)."],
  [[5, 5], "Fiala Luminosa: monouso, l'arma brilla del colore scelto. Inutile ma ambitissima (50 E$)."],
  [[6, 6], "Cura per Malattia da Resurrezione: la rimuove senza pagare 2000 monete d'oro (20 E$)."],
  [[7, 7], "500 monete d'oro di Elflines Online (5 E$)."],
  [[8, 8], "10 Erbe Sacre per curarsi (5 E$)."],
  [[9, 9], "Lucido per Armi: monouso, l'arma diventa di Qualità Eccellente (20 E$)."],
  [[10, 10], "Elisir di Grado: monouso, il personaggio sale di Grado se non è già a 10 (20 E$)."],
  [[11, 11], "Draglin Minuscolo: un cucciolo che segue il giocatore ed esprime emozioni, nient'altro (50 E$)."],
  [[12, 12], "Pietra del Dungeon: teletrasporta te e fino a 6 giocatori all'ingresso di un dungeon già completato; 1 minuto, annullato se qualcuno subisce danni (100 E$)."],
]);

t("ELO: Giocatore Incontrato a Night City", "1d10", "Elflines Online", "Giocatore di ELO incontrato di persona. Interface RED vol. 1, Expansion Pass 1, pagg. 48-49 (profili riassunti).", [
  "Minnie: cameriera di un ristorante di lusso, raider fortissima; parla di ELO solo con chi porta merchandise. Guai alle Elfline rivali.",
  "Tony: pensionato che gioca per merito dei nipoti e fa le ore piccole a grindare.",
  "Hayabusa: ex tiratore mercenario in pensione e sposato, così preso dai raid che pensa di riprendere le armi nascoste.",
  "Ami: poser moe con un fucile nella custodia del violoncello; la sua gang teme la sua dipendenza dall'MMO.",
  "Ben: adolescente goffo figlio di corporativi, tra i migliori della sua classe in ELO.",
  "Montagna: inserviente gigante alla clinica From the Ember; gioca in coppia con un infermiere.",
  "Nonna Ed (Edna): influencer Segotari, guida per i novellini e ammazza-PKer di prima classe.",
  "John Doe, l'Uomo Senza Passato: Tecnico freelance che fa multiboxing con un visore modificato; il suo vero nome sarebbe nell'account.",
  "Lapin e Kirk: sposini conosciuti in ELO, rapinano banche per pagarsi mesi di gioco e riciclano col farming d'oro.",
  "Dallas: ex commesso, ora campione PvP a pagamento per una Fixer; giocatori furiosi lo cercano per un \"PK offline\".",
]);
t("ELO: Personaggio sul Server di Night City", "1d10", "Elflines Online", "Personaggio incontrato dentro ELO. Interface RED vol. 1, Expansion Pass 1, pagg. 49-50 (profili riassunti).", [
  "Nyx: Danzalama minuscola e PKer per divertimento; diverse Elfline offrono una taglia vera per lei.",
  "Bur: Viandante niubbo di Rango 2 bloccato nelle Caverne Razorfire, muore a ogni respawn. Qualcuno lo scorterà fuori?",
  "Wormwood: veterano col gambesone rosso, guida una Elfline accogliente per chi non fa raid; Maestro Arciere con una cockatrice.",
  "Tira: raccoglitrice instancabile, vive vendendo risorse; nessun bot, solo efficienza.",
  "Salmistra, Signora dei Venti: guida una Elfline di roleplayer esclusivissima e perseguita chi copia il suo stile.",
  "Jinx: Scudo di Quercia e pessimo raid leader che insulta tutti; cerca sempre nuove reclute.",
  "Moonshadow: guaritore Valoroso eccezionale conteso da tre Elfline in guerra fra loro; pensa di cambiare identità.",
  "Sorrel: Druido allegro e paziente, fratello maggiore dei novellini.",
  "xxBlackrockxx: Sangue Selvaggio ottimizzata per il massimo danno; pretende tank capaci di proteggerla.",
  "Lunchbox (Ameryssian): tank freelance con l'armatura di piastre più forte del server, mai senza elmo.",
]);

// ---------------------------------------------------------------- JonJonTheWise: Metodo dei 3 Sgherri (pagg. 4-5)
const JJ = "Ascoltate! Parla JonJonTheWise";
t("Sgherro Semplice: Cyberware", "1d6", JJ, "Cyberware dello Sgherro Semplice (Metodo dei 3 Sgherri). DLC Ascoltate! Parla JonJonTheWise, pag. 5.", [
  "Tatuaggio Luminoso", "Nocche Blindate", "Alveolo", "Chyron", "Agent Interno", "Piede Grip",
]);
t("Sgherro Medio: Cyberware", "1d6", JJ, "Cyberware dello Sgherro Medio (Metodo dei 3 Sgherri). DLC Ascoltate! Parla JonJonTheWise, pag. 5.", [
  "Piede Pattino", "Digitolame", "Antidolorifico", "Antiriflesso", "Agent Interno", "Piede Artigliato",
]);
t("Sgherro Élite: Cyberware (tirare due volte)", "1d6", JJ, "Cyberware dello Sgherro Élite: due scelte o due tiri (Metodo dei 3 Sgherri). DLC Ascoltate! Parla JonJonTheWise, pag. 5.", [
  "Piede Pattino", "Wolvers", "Antidolorifico", "Antiriflesso", "Sandevistan", "Cyberottica Bassa Luminosità/Infrarossi/UV",
]);

// ---------------------------------------------------------------- Rob Mulligan: Generatore di Campagne Rapide (pagg. 6-7)
const RM = "Generatore di Campagne Rapide (Rob Mulligan)";
const rmDesc = "DLC Aprite le Orecchie! Parla Rob Mulligan, pagg. 6-7. PERSONAGGIO: tira Personaggio e Comportamento; LUOGO: Luogo e Complicazione del Luogo; OGGETTO: Oggetto e Condizione.";
t("Campagna Rapida: Trama Base", "1d10", RM, rmDesc, [
  "Uccidere un PERSONAGGIO", "Scortare un PERSONAGGIO", "Derubare un LUOGO", "Rubare un OGGETTO",
  "Indagare su un PERSONAGGIO", "Salvare un PERSONAGGIO", "Sabotare un PERSONAGGIO", "Indagare su un LUOGO",
  "Comprare o consegnare un OGGETTO", "Reclutare o corrompere un PERSONAGGIO",
]);
t("Campagna Rapida: Complicazione di Trama", "1d10", RM, rmDesc, [
  "Un PERSONAGGIO dà la caccia alla Squadra", "Sanno che la Squadra sta arrivando", "Sicurezza stretta e ben armata",
  "La Squadra è sola", "L'area è pattugliata dalla polizia", "Nell'area si spaccia droga di continuo",
  "La Squadra non viene pagata", "Blackout nella zona", "Inondazione, temporale o nebbia fitta", "Passanti innocenti ovunque",
]);
t("Campagna Rapida: Personaggio", "1d10", RM, rmDesc, [
  "Poliziotto o Tutore dell'Ordine", "Booster o membro di una gang", "Netrunner o hacker", "Dirigente corporativo",
  "Comune cittadino o ragazzo di strada", "Celebrità", "Funzionario governativo", "Capo di una gang",
  "Mercenario, ronin o assassino", "Nomade",
]);
t("Campagna Rapida: Comportamento", "1d10", RM, rmDesc, [
  "Vuole morto un membro della Squadra", "Non gli piace la Squadra", "Non si fida della Squadra", "Freddo e professionale",
  "Neutrale", "Vede nella Squadra possibili alleati", "Si fida delle decisioni della Squadra",
  "Considera un membro della Squadra un partner", "Considera un membro della Squadra un buon amico", "Venera un membro della Squadra",
]);
t("Campagna Rapida: Luogo", "1d10", RM, rmDesc, [
  "Studio cinematografico", "Mercato o luogo pubblico affollato", "Zona corporativa o sede di una Corp", "Nightclub o bar",
  "Edificio governativo", "Stazione di polizia", "Avamposto nomade", "Covo o ritrovo di una gang", "La Rete", "Zona di Combattimento",
]);
t("Campagna Rapida: Complicazione del Luogo", "1d10", RM, rmDesc, [
  "Recinzione perimetrale pesante", "Per entrare servono ID o password", "Traffico intenso per arrivarci",
  "Derubato o vandalizzato da un PERSONAGGIO", "La sicurezza ha postazioni fortificate", "Armi vietate nella zona",
  "Scontro a fuoco fra polizia e una terza fazione", "Telecamere e forte sorveglianza della polizia",
  "Una celebrità o un concerto improvvisato", "Cantiere o incidente",
]);
t("Campagna Rapida: Oggetto", "1d10", RM, rmDesc, [
  "Denaro", "Armi", "Campioni biologici", "Droghe o contrabbando", "Cyberware", "File digitali",
  "Cibo, carburante o rifornimenti", "Veicolo", "Animale esotico", "IA, robot o drone",
]);
t("Campagna Rapida: Condizione dell'Oggetto", "1d10", RM, rmDesc, [
  "Rotto e in pezzi", "Economico e di bassa qualità", "Semplice e funzionale", "Sotto la media", "Qualità media",
  "Usato ma in buono stato", "Nuovo di zecca", "Migliorato e molto ricercato", "Da collezione, ne esistono pochi", "Unico, qualità massima",
]);

// ---------------------------------------------------------------- Rocker Index (pagg. 3-20): solo i nomi, da tools/gen/rocker-index-nomi.txt
const rockers = fs.readFileSync(path.join(ROOT, 'tools/gen/rocker-index-nomi.txt'), 'utf8').trim().split(/\r?\n/);
t('Rocker Index: Artista Casuale', `1d${rockers.length}`, 'Rocker Index', 'Cosa suona nel bar o nella suoneria dell\'Agent? Musicista o band a caso dal DLC Rocker Index; genere, storia e canzoni nel PDF.', rockers);

// ---------------------------------------------------------------- DLC del sistema non tra i PDF (tradotti dalle tabelle del sistema)
// Achievement e Loot Box: nomi e oggetti del PDF italiano (Need Games); * = oggetto di Black Chrome
const LB = "Achievement e Loot Box";
const lbDesc = (p) => `Mystery Box di Mr. Amaze: aprirla costa un'Azione, poi si tira 1d6. Le armi arrivano col caricatore pieno, munizioni scelte dal GM. DLC Achievement e Loot Box, pag. ${p}.`;
t("Loot Box: Tabella del Mistero", "1d10", LB, "Quale Mystery Box arriva quando la Squadra spende un Achievement (appare senza rumore entro 10 m, dove nessuno guarda). Poi si tira sulla tabella della scatola. DLC Achievement e Loot Box, pag. 5.", [
  "Scatola con Corda Stretta", "Scatola con la Vernice Screpolata", "Scatola Umida di Fluido", "Scatola Gelida al Tocco",
  "Scatola Avvolta con una Bella Carta da Regalo", "Scatola con una X Verde Lime", "Scatola Mezza Fusa",
  "Scatola con il Segno di un Bacio", "Scatola che Trasuda Olio", "Scatola con Segni di Riparazioni",
]);
t("Loot Box: Scatola con Corda Stretta", "1d6", LB, lbDesc(5), [
  "2 Corde da 60 m l'una", "Visore Virtuality", "Pistola Rampino",
  "Fiala di Veleno", "Gioiello Urban Flash", "Cybermatrix Gang Jazzler (DLC Cybermas)",
]);
t("Loot Box: Scatola con la Vernice Screpolata", "1d6", LB, lbDesc(5), [
  "Granata Lacrimogena", "GunMart Smart Special* (carica)", "Bicicletta (DLC Tutti in Sella)",
  "Pistola di Segnalazione e Bengala (DLC Woodchipper's Garage)", "Scudo Antiproiettile", "Militech Crusher (carico, DLC Gunmas)",
]);
t("Loot Box: Scatola Umida di Fluido", "1d6", LB, lbDesc(5), [
  "5 lattine di Smash", "Aerodermica caricata con Black Lace", "Bodyweight AutoIniettore (DLC Hornet's Pharmacy)",
  "Everest VentureWare AirWell 50*", "Granata Velenosa", "TR-4 Fluido Detonatore*",
]);
t("Loot Box: Scatola Gelida al Tocco", "1d6", LB, lbDesc(5), [
  "Occhiali a Specchio Trasandato", "Tuta da Motociclista Street Viper*", "2 Cyberocchi Sponsorizzati",
  "Trench Skidrow*", "Aerodermica caricata con Prime Time (DLC Hornet's Pharmacy)", "Giacca Laser Light Street*",
]);
t("Loot Box: Scatola Avvolta con una Bella Carta da Regalo", "1d6", LB, lbDesc(5), [
  "Binocolo", "Corazza Leggera per il Corpo", "Pistola Media d'Alta Qualità (carica)",
  "Videocamera", "NeoLingua (DLC Must-Have Cyberware Deals)", "Coprocessore Riflessi*",
]);
t("Loot Box: Scatola con una X Verde Lime", "1d6", LB, lbDesc(6), [
  "Copia fisica di Elflines Online", "2 Cellulari Usa-e-Getta", "Cybermano Modulare*",
  "Gioiello Leisureware", "Agent", "Occhiali Intelligenti",
]);
t("Loot Box: Scatola Mezza Fusa", "1d6", LB, lbDesc(6), [
  "Armatura di Recupero per il corpo (DLC Black Chrome+)", "Granata Incendiaria", "Cyberbraccio Neo-Soviet*",
  "Stolbovoy ST-5 Fucile d'Assalto (carico, DLC Gunmas)", "Everest VentureWare SurvivalMaster (carico, DLC Black Chrome+)", "Lanciafiamme (carico)",
]);
t("Loot Box: Scatola con il Segno di un Bacio", "1d6", LB, lbDesc(6), [
  "Arma da Mischia Leggera", "Impianto Sessuale Mr. Studd", "Granata Shuriken Tornado*",
  "Scarpe Asia Pop", "2 Abiti da Sopra Businesswear", "White Hornet Tanto*",
]);
t("Loot Box: Scatola che Trasuda Olio", "1d6", LB, lbDesc(6), [
  "GunMart Bubba Buster* (carico)", "Overlord Cannone a Mano* (carico)", "Scarpe Cuoio da Nomade",
  "Fucile da Cecchino di Bassa Qualità (carico)", "Mirino di Precisione", "Collegamento Smartgun",
]);
t("Loot Box: Scatola con Segni di Riparazioni", "1d6", LB, lbDesc(6), [
  "Tomahawk Utility*", "Oloproiettore da Palmo (DLC Must-Have Cyberware Deals)", "Tecnoattrezzo",
  "Registratore Audio", "Granata Perforante", "Cyberware Techscanner",
]);

const HE = "Nemici Temprati (Hardened Enemies)";
t("Nemici Temprati: Tattiche del Luogotenente", "1d10", HE, "Per rendere più pericoloso un Luogotenente. DLC Hardened Enemies (solo inglese).", [
  "Il Luogotenente e i suoi alleati tendono un'imboscata alla Squadra (CPRED pag. 399).",
  "Il Luogotenente tiene in presa un ostaggio come scudo umano (CPRED pag. 184).",
  "Il Luogotenente ordina agli alleati di concentrarsi su un solo personaggio.",
  "Il Luogotenente ordina agli alleati di caricare la Squadra alla cieca.",
  "Il Luogotenente è in una posizione molto difendibile e sfrutta la copertura.",
  "Il Luogotenente ha Pronto Soccorso e Paramedico a Base 14.",
  "Prima dello scontro il Luogotenente ha piazzato una Granata Perforante come trappola (CPRED pag. 345): notarla richiede Percezione VD 15, disinnescarla Demolizioni VD 9. Esplode quando qualcuno entra nel suo quadretto.",
  "Il Luogotenente ha studiato a fondo come combatte la Squadra.",
  "Il Luogotenente ha FRE 6 e Reputazione 2 e tenta un Facedown (CPRED pag. 194) prima o all'inizio dello scontro.",
  "Il Luogotenente ha Tattica a Base 16 ed è al comando.",
]);
t("Nemici Temprati: Promozione del Mini-Boss", "1d10", HE, "Per rendere più pericoloso un Mini-Boss. DLC Hardened Enemies (solo inglese).", [
  "Una sua Base di Abilità superiore a 10 sale a 17.",
  "+10 PF.",
  "Ottiene Lavoro di Squadra 3 (CPRED pag. 153) e un Membro della Squadra a scelta del GM.",
  "Ha una Corazza Media migliorata da un Tecnico, senza penalità d'armatura.",
  "Altri 600 E$ di cyberware.",
  "Reputazione 5.",
  "Una Granata EMP (CPRED pag. 345) e Atletica a Base 16.",
  "Prima dello scontro prende una dose di Black Lace (CPRED pag. 357) o di Synthcoke (CPRED pag. 358).",
  "MOV 8 oppure Elusione a Base 18.",
  "Branchie (CPRED pag. 363) e una Bioscultura Esotica (CPRED pag. 226): squalo, arowana... decide il GM.",
]);
t("Nemici Temprati: Complicazione con gli Scagnozzi", "1d10", HE, "Per rendere più interessante uno scontro con gli Scagnozzi. DLC Hardened Enemies (solo inglese).", [
  "Uno Scagnozzo spara munizioni incendiarie (CPRED pag. 346), ma ne ha solo 10.",
  "All'inizio del 2° Round arrivano altri 2 Scagnozzi.",
  "2 Scagnozzi sono sotto l'effetto primario del Black Lace (CPRED pag. 227).",
  "Uno Scagnozzo ha una Granata Perforante (CPRED pag. 345) e Atletica a Base 12.",
  "Uno Scagnozzo indossa una Corazza Pesante (PA 13) e ha RIF, DES e MOV +2 (prima di applicare la penalità d'armatura).",
  "Gli Scagnozzi sono insolitamente organizzati: uno ha Tattica a Base 13 e una Granata Fumogena (CPRED pag. 347).",
  "Si aggiunge uno Scagnozzo di un tipo diverso.",
  "Si aggiungono 2 Scagnozzi, ognuno con una Ferita Critica alla testa.",
  "Arriva un altro Scagnozzo all'inizio dei Round 2, 3 e 4.",
  "Uno Scagnozzo ha un Mitra, Fuoco Automatico a Base 16, nessun istinto di sopravvivenza e niente armatura in testa.",
]);

t("Tarocchi di Night City", "1d22", "Tarocchi di Night City", "Si tira quando un tiro dei danni fa tre 6. DLC Night City Tarot (solo inglese), pagg. 3-5.", [
  "Il Matto. Tutto il cyberware del bersaglio smette di funzionare per 1 ora; se così resta senza modo di percepire i nemici, le sue Prove hanno il modificatore Oscurità. I cyberarti contano come arti di carne amputati ma restano attaccati. Se non ha cyberware: Ferita Critica Corpo Estraneo e 3d6 di perdita di Umanità.",
  "Il Mago. Il GM sceglie un cyberware del bersaglio, che viene Distrutto; il bersaglio è inoltre in Fiamme Mortali (CPRED pag. 180).",
  "La Papessa. Ferita Critica Corpo Estraneo: quando si sposta di più di 4 m, invece del Danno Bonus fa Resistere a Tortura/Droghe VD 15 o subisce 3d6 danni diretti ai PF.",
  "L'Imperatrice. I prossimi 3 attacchi che colpiscono il bersaglio infliggono una Ferita Critica qualunque sia il tiro dei danni (non con armi che non possono causarle, tranne le Armi da Mischia Leggere).",
  "L'Imperatore. Il GM sceglie un Giocatore, che sceglie una Ferita Critica alla Testa e una al Corpo (CPRED pagg. 187-188): il bersaglio le subisce entrambe.",
  "Il Papa. Il danno (dopo armatura e modificatori) raddoppia, come un colpo mirato alla testa. Se l'attacco era con un'arma, l'arma è Distrutta Irreparabilmente.",
  "Gli Amanti. L'attacco conta come colpo mirato alla testa; se era in mischia, il bersaglio finisce anche in presa dell'attaccante.",
  "Il Carro. L'armatura colpita del bersaglio abla di altri 5 punti, anche se il danno non ne superava il PA.",
  "La Forza. L'attacco fa 25 danni in più, sommati prima di armatura e moltiplicatori.",
  "L'Eremita. Il bersaglio subisce due volte Occhio Perso ma la penalità si applica una volta sola; se resta senza modo di percepire i nemici, le sue Prove hanno il modificatore Oscurità.",
  "La Ruota della Fortuna. A distanza: il GM sceglie a caso un nuovo bersaglio. In mischia: l'attaccante cade prono e manca. L'arma usata si inceppa e serve un'Azione per sbloccarla.",
  "La Giustizia. Per 5 minuti il bersaglio ha -5 a Elusione e non può schivare gli attacchi a distanza.",
  "L'Appeso. Il bersaglio cade prono e subisce Lesione Spinale e Colpo di Frusta.",
  "La Morte. Il bersaglio fa un Tiro della Morte qualunque siano i suoi PF: se fallisce va a 0 PF e resta privo di sensi per un minuto; quando si sveglia recupera 3d6 Umanità (fino al massimo).",
  "La Temperanza. Il bersaglio sceglie un arto che subisce Arto Amputato e un altro che subisce Arto Rotto.",
  "Il Diavolo. L'attacco conta come colpo mirato alla testa; il bersaglio subisce Lesione Cerebrale e Orecchio Perso.",
  "La Torre. Cranio Fratturato, Trachea Schiacciata e Colpo di Frusta senza Danno Bonus; per 1 ora il bersaglio non sente dolore e ignora lo Stato di Ferita Gravemente Ferito.",
  "La Stella. A distanza: colpisce il bersaglio e un secondo bersaglio entro 20 m scelto dal GM (o di nuovo il primo, al corpo), con un nuovo tiro dei danni. In mischia: Costole Rotte e Polmone Collassato.",
  "La Luna. Due volte Corpo Estraneo, al corpo e alla testa. Se era un attacco con un'arma da mischia, l'arma resta conficcata e l'attaccante è disarmato.",
  "Il Sole. Se il bersaglio porta esplosivi, il GM ne sceglie uno ed esplode; altrimenti il GM sceglie un suo oggetto non arma, che è Distrutto Irreparabilmente.",
  "Il Giudizio. Una mano subisce Dita Schiacciate, l'altra Mano Amputata.",
  "Il Mondo. L'attaccante fa subito un altro Turno con +5 a tutte le Prove, ignorando lo Stato di Ferita, e non fa Tiri della Morte se è Mortalmente Ferito durante quel Turno.",
]);

t("Tales of the RED: Pericoli del Litorale", "1d6", "Tales of the RED", "Si tira quando la perlustrazione di un tratto di costa va male. Tales of the RED: Storie di Strada, pag. 55.", [
  "Una banda di ubriachi esce da una rivendita di Smash in cerca di rissa (tanti Booster quanti i personaggi). Calmarli: Persuasione VD 21 o Corrompere VD 13.",
  "Raccoglitori di rifiuti (Ganger di Strada) difendono fino alla morte il loro tratto di spiaggia; se pensano che la Squadra cerchi qualcosa di valore la seguono.",
  "Relitti instabili crollano in acqua: Atletica VD 15 per non cadere, altrimenti 1d6 danni che ignorano l'armatura. Chi resta intrappolato si libera con Atletica o Contorsionismo VD 13.",
  "Cambia la marea e un'ondata di melma oleosa macchia per sempre gli abiti (senza danneggiarli). Quel tratto resta sommerso per il resto della giornata.",
  "Uno sciame d'insetti: finché si resta in quel tratto, -1 alle Prove fuori combattimento che richiedono attenzione o concentrazione. Resta infestato tutto il giorno.",
  "Tra i rifiuti c'è un oggetto di valore (un monitor, un'arma, un bel mobile) che vale fino a 100 E$.",
]);

extra(t);

const def = {
  label: "Tabelle Casuali",
  group: "regole",
  type: "RollTable",
  tables,
};
fs.writeFileSync(path.join(ROOT, "src/packs/cprx-tabelle.json"), JSON.stringify(def, null, 2) + "\n");
console.log(`cprx-tabelle: ${tables.length} tabelle`);
