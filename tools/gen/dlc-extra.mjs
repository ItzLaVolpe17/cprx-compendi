// Generates src/packs/dlc-extra.json: items from the official free DLC downloaded from
// needgames.it (Italian) and rtalsoriangames.com (English only), added in December 2026.
// Descriptions are our own summaries with the page; stats as in the DLC.
// Run from the module root: node tools/gen/dlc-extra.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const items = [];
const add = (book, e) => items.push({ book, ...e });

// ------------------------------------------------------------ La Temibile Punkorazzata (IT)
{
  const B = "DLC La Temibile Punkorazzata";
  add(B, {
    name: "Punkorazzata (Nucleo)",
    type: "vehicle",
    page: 6,
    price: 0,
    folder: "Veicoli Terrestri",
    img: "systems/cyberpunk-red-core/icons/compendium/default/Default_Vehicle.svg",
    desc: "Veicolo da gang costruito saldando un bus o un camion a quattro motori di AV: non si compra, si assembla (regole nel Journal del DLC). Statistiche del solo Nucleo, da modificare con i Pezzi aggiunti. Hovercraft: galleggia a circa un metro da terra, quindi è immune a Bande Chiodate e simili. Sperona senza subire danni e senza Colpo di Frusta per chi è a bordo. Non accetta i normali upgrade per veicoli. Per guidarla senza Prove serve Guidare (Base) superiore a 10 e FIS superiore a 5, +1 a entrambi per ogni Telaio Aggiuntivo. Funziona per un numero limitato di ore, poi fa Tiri della Morte con la TEC del Capocantiere.",
    system: {
      sdp: 60, seats: 20, speedCombat: 15, speedNarrative: "97 km/h",
      installedItems: { allowed: false, allowedTypes: ["itemUpgrade"], slots: 0 },
    },
  });
}

// ------------------------------------------------------------ Stickball (IT)
{
  const B = "DLC Stickball";
  const rubber = (name, base) => add(B, {
    name: `Munizioni in Gomma Regolamentari (${name})`, base: `core_ammo/${base}`, page: 4, price: 10,
    folder: "Munizioni",
    desc: "Munizioni in Gomma modificate da un Tecnico per le partite di Stickball, 10 E$ ogni 10. Non possono causare Colpi Critici; se il danno porterebbe il bersaglio sotto 0 PF, resta invece a 1 PF e Privo di Sensi.",
  });
  rubber("Frecce", "Arrow (Rubber)");
  rubber("Pistola Media", "Medium Pistol (Rubber)");
  rubber("Pistola Pesante", "Heavy Pistol (Rubber)");
  rubber("Pistola Molto Pesante", "Very Heavy Pistol (Rubber)");
  rubber("Fucile", "Rifle (Rubber)");
  rubber("Slug", "Shotgun Slug (Rubber)");
  add(B, {
    name: "Bastone da Stickball", base: "core_weapons/Light Melee", page: 4, price: 100,
    folder: "Armi",
    system: { concealable: { concealable: false } },
    desc: "Bastone da lacrosse tutto in metallo con un potente elettromagnete aggiunto da un Tecnico. Arma da Mischia Leggera a una mano, non occultabile. Non causa Colpi Critici; se il danno porterebbe il bersaglio sotto 0 PF, resta invece a 1 PF e Privo di Sensi. In partita il danno sale di 1d6 per ogni palla elettrificata che trasporta (massimo 3d6). Non si può usare con Veleno, Biotossina e simili.",
  });
}

// ------------------------------------------------------------ Inseguendo il Bianconiglio (IT)
{
  const B = "DLC Inseguendo il Bianconiglio";
  add(B, {
    name: "Pattini da Roller Derby", base: "dlc_spinning-your-wheels/Inline Skates", page: 9, price: 50,
    folder: "Equipaggiamento",
    desc: "Pattini con due rotelle davanti, due dietro e un freno. Con l'Azione Corsa la velocità aumenta di 4 m. Metterli o toglierli costa un'Azione; mentre li si indossa le opzioni montate nelle gambe non sono disponibili. A discrezione del GM le azioni che richiedono molto equilibrio contano come Complesse (-2, CPRED pag. 130), mai durante un jam.",
  });
  for (const [loc, base] of [["Corpo", "Leathers (Body)"], ["Testa", "Leathers (Head)"]]) {
    add(B, {
      name: `Protezioni da Roller Derby (${loc})`, base: `core_armor/${base}`, page: 9, price: 50,
      folder: "Armature",
      system: loc === "Corpo" ? { bodyLocation: { sp: 7 } } : { headLocation: { sp: 7 } },
      desc: "Protezioni omologate dalla Night City Wonderland League, sempre nei colori della squadra. PA 7; testa e corpo si comprano a parte.",
    });
  }
}

// ------------------------------------------------------------ Segotari Power (solo inglese)
{
  const B = "DLC Segotari Power (solo inglese)";
  const g = (name, price, page, desc) => add(B, { name, type: "gear", page, price, folder: "Elettronica e Intrattenimento", img: "systems/cyberpunk-red-core/icons/compendium/default/Default_Gear.svg", desc });
  g("Segotari RUSH (usata)", 100, 12, "La prima console Segotari per la virtualità domestica (2018), rimasta sul mercato fino al 2040. Ingombrante ma maneggevole con il giusto cuscino da collo (pag. 4).");
  g("Cabinato Segotari VRIcade", 1000, 12, "Cabinato da sala giochi per la virtualità (dal 2014): si vede tutto ma non si sente il tatto (pag. 2).");
  g("Gioco per RUSH Revolution", 50, 12, "Costo medio di un gioco per Segotari RUSH Revolution; il prezzo può variare.");
  g("Gioco Segotari Agent", 20, 12, "Costo medio di un gioco Segotari Agent per qualsiasi Agent; il prezzo può variare.");
  g("Chip Segotari Mindgames", 50, 12, "Chipware del 2020 che trasforma il Neuralware in una console portatile: il gioco si sovrappone alla vista. Oggi girano molte copie pirata nei mercati (pag. 8).");
  g("Gioco per RUSH (usato)", 20, 12, "Costo medio di un gioco usato per la vecchia Segotari RUSH; il prezzo può variare.");
}

// ------------------------------------------------------------ Invented Tech Upgrades (solo inglese)
{
  const B = "DLC Invented Tech Upgrades (solo inglese)";
  // Cost #2 is the price; Cost #1 (cost of the upgraded item) and DV go in the text
  const u = (name, target, page, vd, cost1, cost2, tech, desc) => add(B, {
    name, base: "core_upgrades/Insulated Wiring", page, price: cost2, folder: "Upgrade Inventati",
    system: { type: target, size: 0 },
    desc: `Upgrade Tecnico Inventato di ${tech}. VD Upgrade ${vd}. Costo #1: ${cost1}. Costo #2 (prezzo indicato): ${cost2} E$. Regole d'acquisto nel Journal del DLC.\n\n${desc}`,
  });
  const ITEM = "costo dell'oggetto potenziato";
  u("Doppio Chip", "cyberware", 5, 24, "costo del Chip Abilità più caro", 1000, "Android Ace",
    "Unisce due Chip Abilità (da procurarsi a parte) in un solo oggetto con Perdita di Umanità 7 (2d6). Inserito in un Connettore per Chip dà i benefici di entrambi; se i due chip sono per la stessa Abilità, quell'Abilità sale a +4 invece di +3.");
  u("Taratura di Base", "cyberware", 5, 24, ITEM, 1000, "Android Ace",
    "Si installa in un cyberware non borgware con Slot per Opzioni o che accetta Cyberdita. La depressione di Umanità (quanto si abbassa l'Umanità massima ai fini del recupero) di ogni opzione installata in quel cyberware si riduce di 1.");
  u("Rocket Runner", "cyberware", 5, 24, ITEM, 500, "Android Ace",
    "Si installa in un Piede Pattino. Con due Rocket Runner, in due Piedi Pattino su due Cybergambe diverse, +1 VEL per le Azioni di Movimento (non cumulabile con altri aumenti di VEL). Ognuno si compra e si installa a parte (per questo il Costo #2 è dimezzato). Non va su equipaggiamento equivalente come le Cyberchair.");
  u("Sottocanna Combinato", "weapon", 6, 21, "costo dell'accessorio componente più caro", 500, "Jack Sawyer",
    "Unisce due Accessori Sottocanna (da procurarsi a parte) in uno solo, che occupa gli slot del componente più ingombrante. Si sceglie quale funzione usare; le munizioni si caricano separatamente. Solo su armi che accettano entrambi.");
  u("Sistema di Contrappesi", "weapon", 6, 21, ITEM, 500, "Jack Sawyer",
    "Su un'arma: abbassa di 3 ogni requisito di FIS per impugnarla o usarne le funzioni.");
  u("Popup Ottimizzato", "cyberware", 6, 24, ITEM, 1000, "Jack Sawyer",
    "Su un Cyberbraccio: accetta un'arma popup a distanza (da procurarsi a parte) senza spendere Slot per Opzioni. L'arma non può avere accessori che occupano slot, tranne un Collegamento Smartgun; Perdita di Umanità invariata. Non va su equipaggiamento equivalente come il Battleglove.");
  u("Function Driver", "cyberdeck", 6, 17, ITEM, 500, "Lotos",
    "Su un cyberdeck: un programma da 1 slot che non sia Black ICE si installa senza occupare slot. Il programma può essere derezzato ma non distrutto dagli effetti di un programma.");
  u("Isolamento per Tuta da Rete", "armor", 7, 21, ITEM, 500, "Lotos",
    "Su una Tuta Bodyweight o armatura simile: dà i benefici del Cablaggio Isolato (CPRED pag. 208) senza occupare lo slot riservato all'hardware della tuta.");
  u("Super Slide", "cyberdeck", 7, 24, ITEM, 1000, "Lotos",
    "Si installa su un programma Speedy Gonzalvez o Worm: quando il programma è attivo, l'utente può fare Scivolare due volte per Turno.");
  u("Stun Bunny", "weapon", 7, 21, ITEM, 1000, "Never Naughty Nedd",
    "Su un'arma da fuoco: oltre alla funzione normale, può essere usata come Microonde (CPRED pag. 348) o Storditore (CPRED pag. 349), con l'Abilità dell'arma base ma la tabella di gittata delle Pistole. Le due modalità usano la stessa batteria da 8 colpi, ricaricabile in 1 ora; batterie extra 50 E$ (Costoso).");
  u("Carica Sperimentale", "weapon", 8, 21, "costo della munizione componente più cara", 500, "Never Naughty Nedd",
    "Unisce due tipi di munizioni non smart e non esplosive in una sola; il costo è per 10 colpi. -4 agli Attacchi; chi viene colpito subisce gli effetti di entrambi i tipi. L'arma deve poter sparare entrambi. Granate e razzi esclusi. (Il sistema non permette upgrade sulle munizioni: l'oggetto è registrato come accessorio per armi.)");
  u("Rivestimento Vorpal", "weapon", 8, 24, ITEM, 1000, "Never Naughty Nedd",
    "Su un'Arma da Mischia con lama: quando causa una Ferita Critica casuale, si tira due volte sulla tabella e si sceglie il risultato.");
  u("Faro Accecante", "vehicle", 8, 21, ITEM, 500, "Troy Gordon",
    "Si installa su un Telaio Pesante. Come Azione, guidatore o passeggero anteriore costringe un bersaglio entro 50 m con occhi o cyberocchi funzionanti a una Prova di Resistere a Torture/Droghe VD 15 (nessuna Prova per chi lo usa). Se fallisce subisce la Ferita Critica Occhio Danneggiato per 1 minuto. Una protezione adatta (es. Anti-Abbagliamento) lo evita.");
  u("Rivestimento MetalGear®", "vehicle", 8, 24, ITEM, 1000, "Troy Gordon",
    "Si installa su un Telaio Corazzato: VEL di combattimento del veicolo -5, PA del Telaio Corazzato +3.");
  u("Veicolo a Guida Autonoma", "vehicle", 8, 24, ITEM, 1000, "Troy Gordon",
    "Si installa su un Centro Comunicazioni: la SAAI dell'Agent di bordo può guidare il veicolo da sola, con Base di Abilità effettiva 10.");
  u("Medscanner Calibrato", "gear", 9, 21, ITEM, 500, "Tweak",
    "Su un Medscanner: guidando con esso un'iniezione di Speedheal, la FIS del paziente conta +3 per i PF recuperati.");
  u("Superscanner", "gear", 9, 21, ITEM, 500, "Tweak",
    "Su un Techscanner: guida un Microonde o arma simile in un Attacco contro un solo bersaglio, con -4. Se colpisce, è l'attaccante a scegliere quale cyberware disattivare (solo non fondamentale).");
  u("Ascia da Shred", "gear", 9, 17, ITEM, 100, "Tweak",
    "Rinforza e affila una chitarra elettrica, una keytar o uno strumento simile: diventa anche un'Arma da Mischia Pesante (Molto Pesante se montata su una KillStrom Power Chord del DLC Hope Reborn+).");
}

// ------------------------------------------------------------ Cyberware Enhancements (Edgerunners Mission Kit DLC #2, solo inglese)
{
  const B = "DLC Cyberware Enhancements (solo inglese)";
  const e = (name, of, page, price, desc) => add(B, {
    name: `${name} (${of})`, base: "core_upgrades/Insulated Wiring", page, price, folder: "Potenziamenti Cyberware",
    system: { type: "cyberware", size: 0 },
    desc: `Potenziamento Cyberware per ${of}: si compra già pronto e lo installa un Tecnico in 1 ora, senza Prova e senza usare la Capacità Inventore. Uno solo per cyberware, solo su cyberware impiantato e del tipo indicato.\n\n${desc}`,
  });
  const G = "Braccio da Gorilla", M = "Lama da Mantide", W = "Monocavo";
  e("Pistone Idraulico", G, 2, 1000, "Contro le coperture (e solo contro quelle) aggiunge 3d6 al danno base.");
  e("Attuatori Pneumatici", G, 2, 1000, "Quando causa una Ferita Critica, il Danno Bonus della Ferita aumenta di 5.");
  e("Rinforzo in Tungsteno", G, 2, 500, "Diventa un'arma Combinata con due modalità: Arma da Mischia Pesante di Qualità Eccellente (CF 2, 3d6) o Molto Pesante di Qualità Eccellente (CF 1, 4d6). Si sceglie a ogni attacco; cambiare modalità non costa Azioni.");
  e("Doppio Filo", M, 3, 1000, "Quando causa una Ferita Critica si tira due volte sulla tabella e si sceglie il risultato.");
  e("Filo Monomolecolare", M, 3, 1000, "Ignora del tutto le armature con PA inferiore a 7 (prima di dimezzarlo); con PA 7 o più si applicano le regole normali.");
  e("Lama Alleggerita", M, 3, 1000, "Chi sta usando lo Speedware e spende almeno 1 Punto Fortuna su un attacco con quest'arma aggiunge +1 alla Prova, oltre agli altri bonus.");
  e("Filo Spinato", W, 3, 1000, "Quando causa una Ferita Critica si tira tre volte sulla tabella (invece di due) e si sceglie il risultato.");
  e("Elettroshock", W, 3, 500, "Funziona come un taser: se il danno porterebbe il bersaglio sotto 1 PF, si può lasciarlo Privo di Sensi a 1 PF.");
  e("Lame Termiche", W, 3, 1000, "Quando abla un'armatura, toglie 1 PA in più.");
}

// ------------------------------------------------------------ Hope Reborn+ (IT): only the two items, not the NPC bios or locations of the campaign
{
  const B = "DLC Hope Reborn+";
  add(B, {
    name: "Controllo Droni", base: "core_cyberware/Braindance Recorder", page: 23, price: 500,
    desc: "Opzione Neuralware (usata da Rory O'Reilly in Hope Reborn). Permette di controllare un drone con la mente, come con un Agent; bisogna comunque collegarsi al drone o hackerarlo con le regole normali. L'antenna porta la portata del collegamento a 20 m, se era inferiore.",
  });
  add(B, {
    name: "KillStrom Power Chord", base: "core_gear/Electric Guitar/Other Instrument", page: 23, price: 2500,
    desc: "Chitarra-ascia per vere rock star (usata da Grace Steel). +2 alle Prove di Musica (Chitarra), ma solo con Base di Abilità 16 o più fatta di sola STAT + Abilità (niente chip o altri modificatori); il bonus non si somma a quelli di altri strumenti e non si potenzia con la Capacità Creatore. Non può essere Distrutta né danneggiata (se non nell'aspetto) dal fuoco o da attacchi che infliggono meno di 6 dadi di danno. Chi non ha i requisiti, Rocker esclusi, e la suona per più di dieci minuti subisce la Ferita Critica Dita Schiacciate (senza danno bonus). Un Tecnico può modificarla in Arma da Mischia Molto Pesante o Lanciafiamme (vedi anche l'Ascia da Shred di Invented Tech Upgrades).",
  });
}

// ------------------------------------------------------------ Elflines Online: Magic Returns (solo inglese)
{
  const B = "DLC Elflines Online: Magic Returns (solo inglese)";
  add(B, {
    name: "Spellstone di Elflines Online", type: "gear", page: 5, price: 10, folder: "Elflines Online",
    desc: "Oggetto virtuale del negozio di Elflines Online, non scambiabile: 10 E$ l'una, 80 E$ per dieci. La prima dà la Sintonia (tre incantesimi casuali e l'Abilità Magia), le successive servono per Potenziamento ed Evoluzione. Regole nel Journal Elflines Online, pagina Magic Returns; incantesimi casuali in Tabelle Casuali.",
  });
}

fs.writeFileSync(path.join(ROOT, "src/packs/dlc-extra.json"), JSON.stringify({
  label: "DLC ufficiali aggiunti (dicembre 2026)",
  group: "dlc",
  items,
}, null, 1) + "\n");
console.log(`dlc-extra: ${items.length} oggetti`);
