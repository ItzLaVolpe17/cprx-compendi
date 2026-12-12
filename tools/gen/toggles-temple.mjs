// Genera src/packs/dlc-toggles-temple.json dalla tabella dell armeria (uso: node gen/toggles-temple.mjs <testo pdftotext> <file json>).
// Le armi gia presenti nel Manuale Base (pack di sistema core_weapons-branded) vengono saltate.
import fs from "node:fs";
const TXT = process.argv[2], OUT = process.argv[3];
const lines = fs.readFileSync(TXT, "utf8").split(/\r?\n/);
// pagina = primo numero isolato dopo la riga "▶ nome"
function pageOf(name) {
  const key = name.replace(/'/g, "’");
  const norm = s => s.replace(/^▶[\s\u2000-\u200b]*/u, "").trim(); const i = lines.findIndex(l => l.startsWith("▶") && (norm(l) === key || norm(l) === name));
  if (i < 0) throw new Error("pagina non trovata: " + name);
  for (let j = i; j < lines.length; j++) if (/^\d{1,2}$/.test(lines[j].trim())) return Number(lines[j].trim());
}
const CLS = {
  MP: ["Medium Pistol", "Pistola Media", "Pistole Medie"], HP: ["Heavy Pistol", "Pistola Pesante", "Pistole Pesanti"],
  VHP: ["Very Heavy Pistol", "Pistola Molto Pesante", "Pistole Molto Pesanti"], SMG: ["SMG", "Mitra", "Mitra"],
  HSMG: ["Heavy SMG", "Mitra Pesante", "Mitra Pesanti"], SG: ["Shotgun", "Shotgun", "Shotgun"],
  AR: ["Assault Rifle", "Fucile d'Assalto", "Fucili d'Assalto"], SR: ["Sniper Rifle", "Fucile da Cecchino", "Fucili da Cecchino"],
  BOW: ["Bow", "Arco", "Archi"], XB: ["Crossbow", "Balestra", "Balestre"], GL: ["Grenade Launcher", "Lanciagranate", "Lanciagranate"],
  RL: ["Rocket Launcher", "Lanciarazzi", "Lanciarazzi"]
};
const Q = { B: ["Poor", "poor", "Bassa"], S: [null, "standard", "Standard"], A: ["Excellent", "excellent", "Alta"] };
const SMART = "Collegamento Smartgun di serie: con un'interfaccia neurale e un Sottodermico/cyberware di collegamento dà +1 alle Prove d'Attacco (non è conteggiato automaticamente nella scheda).";
const MAGNOTE = "Incompatibile con gli Accessori che modificano il caricatore.";
const N = {
  ext: "Caricatore Esteso di serie (già incluso nella capienza).",
  drum: "Caricatore a Tamburo di serie (già incluso nella capienza).",
  ir: "Mirino a Infrarossi di serie: permette di vedere nell'oscurità e ignorare le penalità di fumo e buio come da Mirino a Infrarossi/Visore Notturno (CPRED pag. 344).",
  sil: "Silenziatore di serie (vedi l'accessorio Silenziatore di questo compendio).",
  aero: "Baionetta Aerodermica di serie (vedi l'accessorio di questo compendio).",
  rampino: "Spara-rampino di serie: può essere usata come Pistola con Rampino (CPRED pag. 354), ma in quel caso non attacca.",
  gl: "Lanciagranate sottocanna di serie (CPRED pag. 345).",
  snipe: "Mirino di Precisione di serie (CPRED pag. 345).",
  dual: "Può essere caricato con due tipi diversi di munizioni: a ogni colpo il Personaggio sceglie quale sparare. " + MAGNOTE,
  fold: "Pieghevole: da chiuso è occultabile; aprirlo o chiuderlo non richiede Azioni.",
  explo: "Arma Esplosiva."
};
// [nome, classe, qualità, caricatore|null, occultabile, slot, prezzo, marca, note[], extra system]
const W = [
  [".357 Magnum dei Nomadi", "MP", "S", 18, false, 2, 150, "Nomadi", ["Revolver artigianale dei nomadi, spesso tenuto nel cruscotto.", N.ext]],
  ["Dai Lung Streetmaster", "MP", "B", null, true, 3, 20, "Dai Lung", ["Pistola da quattro soldi venduta in ogni bodega."]],
  ["Faisal's Escape Plan", "MP", "B", null, true, 3, 60, "Faisal's", ["Strappando la linguetta (senza Azione) smette di essere una pistola e diventa una Granata Fumogena, da lanciare entro la fine del Turno. All'esplosione Accessori e munizioni rimaste sono Completamente Distrutti."]],
  ["Federated Arms X-9mm", "MP", "S", null, true, 3, 50, "Federated Arms", ["Pistola di riserva robusta, adatta a una fondina alla caviglia."]],
  ["Militech Avenger", "MP", "A", null, true, 3, 100, "Militech", ["Ancora in dotazione agli ufficiali delle forze armate statunitensi."]],
  ["Towa Type-12 Pistola di Ordinanza", "MP", "A", 6, true, 1, 550, "Towa", ["Revolver d'ordinanza della polizia di Tokyo, 6 colpi.", SMART, MAGNOTE]],
  ["Dai Lung Magnum", "HP", "B", null, true, 3, 50, "Dai Lung", []],
  ["GunMart Midnight Defender", "HP", "B", null, true, 2, 550, "GunMart", ["Pensata per sparare al buio… quando non si inceppa.", N.ir]],
  ["Militech Sheriff", "HP", "A", 6, true, 3, 200, "Militech", ["Revolver a 6 colpi.", MAGNOTE]],
  ["Mustang Arms Mark II", "HP", "A", 14, false, 2, 600, "Mustang Arms", [N.ext]],
  ["Mustang Arms Mark III", "HP", "S", null, true, 3, 100, "Mustang Arms", []],
  ["Nova Cityhunter X", "HP", "A", null, true, 3, 500, "Nova Arms", ["Versione automatica del celebre Cityhunter, detta anche Nova X."]],
  ["Big Gulp dei Nomadi", "VHP", "A", 2, false, 3, 100, "Nomadi", ["Doppietta artigianale a 2 colpi.", N.dual]],
  ["Faisal's Convenience", "VHP", "S", null, false, 3, 20, "Faisal's", ["Pistola usa-e-getta venduta nei vendit: si attiva togliendo una linguetta (senza Azione), arriva già carica con un solo tipo di munizioni (il “gusto”) e non si può ricaricare; tentare di estrarre le munizioni distrugge arma e colpi. Non modificabile da un Tecnico, ma accetta gli Accessori tranne quelli al caricatore.", "Prezzo: 20 E$ (Comune) con munizioni Base o di Gomma; 50 E$ (Costosa) con munizioni a Espansione, Incendiarie o Perforanti."]],
  ["Federated Arms Super Chief Plus", "VHP", "B", null, false, 3, 50, "Federated Arms", []],
  ["Militech Boomer Buster", "VHP", "A", null, false, 3, 500, "Militech", []],
  ["Sternmeyer P-35", "VHP", "A", null, false, 3, 100, "Sternmeyer", []],
  ["Sternmeyer P-35 Covert", "VHP", "S", null, false, 2, 200, "Sternmeyer", ["Versione silenziata della Sternmeyer P-35 del Manuale Base.", N.sil]],
  ["Arasaka Minami 10", "SMG", "A", null, true, 3, 500, "Arasaka", []],
  ["Arasaka Minami 10 P/M/S", "SMG", "A", null, true, 2, 600, "Arasaka", [N.sil]],
  ["Dai Lung Cybermag 20", "SMG", "B", 50, false, 2, 550, "Dai Lung", [N.drum]],
  ["Federated Arms Tech-Assault III", "SMG", "B", null, true, 3, 50, "Federated Arms", []],
  ["Militech Mini-Gat", "SMG", "S", null, true, 3, 100, "Militech", []],
  ["Mustang Arms Rodeo", "SMG", "B", null, true, 3, 100, "Mustang Arms", ["Infligge 3d6 a Colpo Singolo. In Fuoco Automatico serve anche una Prova di Pistole VD 15 (senza Azione): se fallisce, il moltiplicatore del danno di quell'attacco scende a ×2."], { damage: "3d6" }],
  ["Chadran Arms City Reaper", "HSMG", "B", null, false, 3, 50, "Chadran Arms", []],
  ["IMI UZ 2045 Pro", "HSMG", "S", null, false, 1, 600, "IMI", [SMART]],
  ["Militech Viper", "HSMG", "A", null, false, 3, 500, "Militech", []],
  ["Sternmeyer SMG-21", "HSMG", "S", null, false, 3, 100, "Sternmeyer", []],
  ["Sanroo Hello Cutie Hidden Cougar", "HSMG", "A", 11, true, 3, 500, "Sanroo", ["Mitra pesante compatto da 11 colpi, occultabile.", MAGNOTE]],
  ["Sanroo Hello Cutie Happy Dancer", "HSMG", "A", null, false, 3, 500, "Sanroo", ["Suona un motivetto allegro durante il Fuoco Automatico (nessun effetto in gioco)."]],
  ["Arasaka Rapid Assault", "SG", "S", null, false, 3, 500, "Arasaka", ["Versione economica del modello prebellico: niente più raffica."]],
  ["Faisal's OnlyChance", "SG", "B", null, false, 3, 20, "Faisal's", ["Shotgun usa-e-getta già carico con un solo tipo di munizioni (Slug o Cartucce a Pallini, scelto all'acquisto); tentare di ricaricarlo distrugge arma e colpi. Non modificabile da un Tecnico, ma accetta gli Accessori tranne quelli al caricatore.", "Prezzo: 20 E$ (Comune) con munizioni Base o di Gomma; 50 E$ (Costoso) con munizioni a Espansione, Incendiarie o Perforanti."]],
  ["GunMart Home Defender", "SG", "B", null, false, 3, 100, "GunMart", []],
  ["Militech Bulldog", "SG", "A", null, false, 3, 1000, "Militech", []],
  ["Mustang Arms Deathstalker", "SG", "S", null, false, 2, 600, "Mustang Arms", [N.aero]],
  ["SlamDance ElectroMag", "SG", "S", null, false, 2, 500, "SlamDance", ["Accetta solo speciali Cartucce a Pallini magnetiche (Base o Incendiarie, stesso prezzo delle normali). A ogni Prova d'Attacco il Personaggio sceglie se il colpo funziona come Slug o come Cartuccia a Pallini."]],
  ["Chadran Arms Jungle Reaper", "AR", "B", null, false, 3, 100, "Chadran Arms", []],
  ["Darra Polytechnic Binary", "AR", "S", null, false, 1, 1000, "Darra Polytechnic", [N.gl]],
  ["Militech Dragon", "AR", "A", null, false, 3, 1000, "Militech", []],
  ["Militech Ronin", "AR", "S", null, false, 3, 500, "Militech", []],
  ["Militech Ronin Hyperlight Assault", "AR", "A", 35, false, 2, 600, "Militech", ["Infligge 4d6 a Colpo Singolo.", N.ext], { damage: "4d6" }],
  ["Sternmeyer M-95A4 Arma d'Assalto", "AR", "A", 45, false, 1, 1600, "Sternmeyer", [N.drum, N.snipe]],
  ["Arasaka WSS da Cecchino", "SR", "A", null, false, 3, 1000, "Arasaka", []],
  ["Everest VentureWare Kodiak Hunter", "SR", "A", 3, false, 3, 100, "Everest VentureWare", ["Otturatore girevole: dopo ogni colpo serve un'Azione per camerare il successivo.", MAGNOTE]],
  ["Fucile Lungo dei Nomadi", "SR", "S", null, false, 3, 500, "Nomadi", ["Ogni esemplare è unico, costruito dagli armaioli Aldecaldo."]],
  ["GunMart Snipe-Starr", "SR", "B", null, false, 3, 100, "GunMart", []],
  ["Militech Ninja Sniper", "SR", "A", null, false, 2, 600, "Militech", [N.sil, "Il testo lo indica di Alta Qualità, la tabella riassuntiva Standard: qui è di Alta Qualità."]],
  ["Towa Type-00-Kai", "SR", "A", null, false, 1, 1500, "Towa", [SMART]],
  ["Arasaka Origami", "BOW", "S", null, true, 3, 200, "Arasaka", [N.fold]],
  ["Eagletech Bearcat", "BOW", "A", null, false, 3, 500, "Eagletech", []],
  ["Eagletech Tigercat", "BOW", "A", null, false, 1, 1000, "Eagletech", [SMART]],
  ["Eagletech Tomcat", "BOW", "S", null, false, 3, 100, "Eagletech", []],
  ["GunMart Hawk's Eye", "BOW", "B", null, true, 3, 100, "GunMart", [N.fold]],
  ["GunMart Sherwood", "BOW", "B", null, false, 3, 50, "GunMart", []],
  ["Eagletech Arbelest", "XB", "A", null, false, 1, 1000, "Eagletech", [SMART]],
  ["Eagletech Scorpion", "XB", "A", null, false, 3, 500, "Eagletech", []],
  ["Eagletech Stryker", "XB", "S", null, false, 3, 100, "Eagletech", []],
  ["Everest VentureWare Mountaineer", "XB", "S", null, false, 2, 200, "Everest VentureWare", [N.rampino]],
  ["GunMart Hunter", "XB", "B", null, false, 3, 50, "GunMart", []],
  ["GunMart Midnight Hunter", "XB", "B", null, false, 2, 550, "GunMart", [N.ir]],
  ["GunMart Porta-Morta", "GL", "B", 6, false, 2, 600, "GunMart", [N.explo, N.drum]],
  ["Militech Mini-Granate", "GL", "S", null, false, 3, 500, "Militech", [N.explo]],
  ["Towa Manufacturing Type-G", "GL", "B", null, false, 3, 100, "Towa", [N.explo]],
  ["Towa Manufacturing Type-G*2", "GL", "S", null, false, 3, 500, "Towa", [N.explo, N.dual]],
  ["Tsunami Arms Type-18", "GL", "A", null, false, 3, 1000, "Tsunami Arms", [N.explo]],
  ["Tsunami Arms Type-18-S", "GL", "A", null, false, 1, 1500, "Tsunami Arms", [N.explo, SMART]],
  ["MetaCorp Hela Smart Launcher", "RL", "S", null, false, 1, 1000, "MetaCorp", [N.explo, SMART]],
  ["Militech Hotshot L-ATGM", "RL", "A", null, false, 3, 1000, "Militech", [N.explo]],
  ["Militech Starshot L-ATGM-N", "RL", "A", null, false, 2, 1500, "Militech", [N.explo, N.ir]],
  ["Militech Urban", "RL", "S", null, false, 3, 500, "Militech", [N.explo]],
  ["Towa Manufacturing Type-R", "RL", "B", null, false, 3, 100, "Towa", [N.explo]],
  ["Towa Manufacturing Type-R*2", "RL", "S", 2, false, 3, 500, "Towa", [N.explo, "Ricaricare richiede 2 Azioni in 2 Turni diversi.", N.dual]]
];
const BR=new URL("../.cache/sysjson/core_weapons-branded/", import.meta.url);const CORE=new Set(fs.readdirSync(BR).map(f=>JSON.parse(fs.readFileSync(new URL(f, BR))).name));const skipped=W.filter(w=>CORE.has(w[0])).map(w=>w[0]);console.log("saltate (Manuale Base):",skipped.length);
const items = W.filter(w=>!CORE.has(w[0])).map(([name, c, q, mag, conc, slots, price, brand, notes, extra]) => {
  const [baseName, clsIt, folder] = CLS[c];
  const [qSuffix, quality, qIt] = Q[q];
  const system = { quality, concealable: { concealable: conc }, installedItems: { slots }, ...(extra || {}) };
  if (mag) system.magazine = { max: mag };
  const desc = [`${clsIt} di Qualità ${qIt}. ${slots} slot per Accessori.`, ...notes].join("\n\n");
  return { name, base: `core_weapons/${baseName}${qSuffix ? ` (${qSuffix})` : ""}`, page: pageOf(name), price, brand, folder, desc, system };
});
const ACC = [
  ["Baionetta Aerodermica", "Applicabile alle armi a distanza non Insolite che usano Armi a Spalla. Se l'attacco in mischia colpisce non fa danno, ma inietta con aria compressa la dose caricata nel serbatoio (una sola dose; ricaricarla richiede un'Azione). Con un attacco fallito la dose non va persa."],
  ["Silenziatore", "Applicabile alle armi a distanza non Insolite e non Esplosive, esclusi archi e balestre. Per sentire lo sparo serve una Prova di Percezione con VD stabilita dal GM in base a calibro, distanza e rumore di fondo. Non nasconde gli effetti dell'impatto, solo il suono."],
  ["Spara-rampino", "Applicabile alle balestre non Insolite e alle armi a distanza non Insolite che usano Armi a Spalla. L'arma può essere usata come una Pistola con Rampino (CPRED pag. 354), ma intanto non può attaccare."]
];
for (const [name, desc] of ACC) items.push({ name, base: "core_upgrades/Infrared Nightvision Scope", page: pageOf(name), price: 100, folder: "Accessori", desc, system: { size: 1 } });
const pack = { label: "Armeria di Toggle's Temple", group: "dlc", book: "DLC Toggle's Temple", items };
fs.writeFileSync(OUT, JSON.stringify(pack, null, 2) + "\n");
console.log(items.length, "oggetti");
