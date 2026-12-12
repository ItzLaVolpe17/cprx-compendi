// Generates src/packs/edgerunners-mission-kit.json from the "Arsenale degli Edgerunner" chapter of the
// Cyberpunk: Edgerunners Mission Kit rulebook (Regolamento, pp. 30-36), which converts the kit's
// weapons, cyberware, accessories and drug to Cyberpunk RED. Base: the closest RED item, with the
// kit's magazine, quality, slots, humanity loss and price; special rules go in the description.
// Run from the module root: node tools/gen/edgerunners.mjs
import fs from "node:fs";

const OUT = new URL("../../src/packs/edgerunners-mission-kit.json", import.meta.url);
const TWO_WORD = ["Budget Arms", "Constitutional Arms", "Kang Tao", "Tsunami Arms"];

const POT = "Conversione Potenziata: quando infligge una Ferita Critica, il Danno Bonus aumenta di 5. Può far rimbalzare i colpi su una superficie per colpire un bersaglio di cui conosce la posizione ma che non ha in linea di tiro (-4 all'attacco; se è anche un Colpo Mirato si applica solo il -8). La gittata si misura in linea retta.";
const SMART = "Conversione Smart: funziona solo collegata con Link Personale (Connettore di Interfaccia) o Presa Subdermale e dà +1 all'attacco. Può usare Munizioni Smart Migliorate.";
const TEC = "Conversione Tecnologica: mirino che mostra le sagome dietro le Coperture Sottili. Rinunciando al Movimento si carica (resta carica 1 minuto o fino allo sparo); un attacco carico a CF 1 e non esplosivo attraversa le Coperture Sottili senza danneggiarle e dimezza il PA del bersaglio (per eccesso).";
const TRE = (low) => `A Colpo Singolo consuma 3 colpi per attacco; con meno di 3 colpi nel caricatore li spara tutti e fa ${low}.`;

const weapon = (name, base, page, price, system, desc) => ({
  name, base, page, price, brand: TWO_WORD.find((b) => name.startsWith(b)) ?? name.split(" ")[0], system,
  desc: `Arma Insolita. ${desc}`,
});
const cw = (name, page, price, type, hl, install, size, desc, extra = {}) => ({
  name, page, price, desc, ...extra,
  ...(extra.base ? {} : { type: "cyberware" }),
  system: {
    type, humanityLoss: { static: hl, roll: `${Math.round(hl / 3.5)}d6` }, installLocation: install, size,
    ...(extra.system ?? {}),
  },
});
const ammo = (variety, base, price, amount = 10) => ({
  name: `Munizioni Smart Migliorate (${variety})`, base, page: 31, price, system: { amount },
  desc: "Funzionano solo nelle armi con Conversione Smart, non con il Collegamento Smartgun. Ignorano le penalità per buio, fumo, nebbia e altri occultamenti. Se l'attacco fallisce di 5 o meno si può ritentare subito contro lo stesso VD tirando 14 + 1d10 al posto di STAT + Abilità (si può spendere FOR; i bonus dell'attacco originale non contano, le penalità sì).",
});

const items = [
  // Weapons (pp. 31-33)
  weapon("Arasaka HJKE-11 Yukimura", "core_weapons/SMG", 31, 500, { damage: "3d6" },
    `Mitra con Conversione Smart. ${TRE("solo 2d6 danni")} ${SMART}`),
  weapon("Arasaka HJSH-18 Masamune", "core_weapons/Assault Rifle", 31, 500, { magazine: { max: 24 } },
    `Fucile d'Assalto con Conversione Potenziata e caricatore brevettato da 24 colpi. ${TRE("solo 4d6 danni")} ${POT}`),
  weapon("Arasaka TKI-20 Shingen", "core_weapons/Heavy SMG", 32, 1000, { handsReq: 2, magazine: { max: 30 }, fireModes: { autoFire: 4 } },
    `Mitra Pesante a due mani con Conversione Smart, Fuoco Automatico (×4) e caricatore brevettato da 30 colpi. ${TRE("solo 2d6 danni")} ${SMART}`),
  weapon("Budget Arms Carnage", "core_weapons/Shotgun", 32, 100, { quality: "poor", magazine: { max: 5 } },
    `Fucile a Pompa di Bassa Qualità con Conversione Potenziata e caricatore da 5 colpi. Chi lo usa con FIS inferiore a 10 subisce la Ferita Critica Strappo Muscolare, se non l'ha già. ${POT}`),
  weapon("Constitutional Arms Unity", "core_weapons/Heavy Pistol", 32, 500, { magazine: { max: 12 } },
    `Pistola Pesante con Conversione Potenziata e caricatore da 12 colpi. Con un Colpo Mirato fa 4d6 danni. ${POT}`),
  weapon("Kang Tao L-69 Zhuo", "core_weapons/Shotgun", 32, 1000, { magazine: { max: 32 }, ammoVariety: ["shotgunShell"] },
    `Fucile a Pompa con Conversione Smart, otto canne e 32 colpi. Spara solo Cartucce a Pallini Smart Migliorate, otto per attacco, e fa 4d6 invece di 3d6; con meno di otto colpi non spara. ${SMART}`),
  weapon("Militech Crusher (circa 207X)", "dlc_the-12-days-of-gunmas/Crusher", 32, 1000, { magazine: { max: 12 } },
    `Versione degli anni '70 del Crusher: Pistola Molto Pesante con Conversione Potenziata e caricatore da 12 colpi; usa solo Cartucce a Pallini per fucile a pompa. ${POT}`),
  weapon("Militech M-10AF Lexington", "core_weapons/Heavy Pistol", 32, 1000, { magazine: { max: 21 } },
    `Pistola Pesante con Conversione Potenziata e 21 colpi, la preferita della polizia di Night City. ${POT}`),
  weapon("Militech M-76e Omaha", "core_weapons/Heavy Pistol", 32, 500, { magazine: { max: 9 } },
    `Pistola Pesante con Conversione Tecnologica e caricatore da 9 colpi. Una volta carica resta tale fino alla fine del Turno in cui spara e, carica, spara a CF 2 consumando 3 colpi per attacco (con meno di 3 colpi svuota il caricatore). ${TEC}`),
  weapon("Rostović DB-2 Satara", "core_weapons/Shotgun", 33, 500, { magazine: { max: 2 } },
    `Fucile a Pompa con Conversione Tecnologica e due colpi, uno per canna; ogni canna può avere munizioni di tipo diverso e, pur essendo Insolita, può usare munizioni non Base. ${TEC}`),
  weapon("Techtronika RT-46 Burya", "core_weapons/Very Heavy Pistol", 33, 1000, { magazine: { max: 4 } },
    `Pistola Molto Pesante con Conversione Tecnologica e caricatore da 4 colpi. Si carica senza usare il Movimento. Chi la usa senza Laccio Osseo-Muscolare o Cyberbraccio subisce la Ferita Critica Braccio Rotto, se non l'ha già. ${TEC}`),
  weapon("Techtronika SPT32 Grad", "core_weapons/Sniper Rifle", 33, 500, { quality: "excellent" },
    `Fucile di Precisione di Alta Qualità con Conversione Potenziata; pur essendo Insolito può usare munizioni non Base. Dopo ogni colpo serve un'Azione per azionare l'otturatore. ${POT}`),
  weapon("Tsunami Arms Nekomata", "core_weapons/Sniper Rifle", 33, 1000, {},
    `Fucile di Precisione con Conversione Tecnologica. Quando è carico può colpire le sagome dei bersagli dietro Coperture Sottili e anche Spesse. ${TEC}`),

  // Accessories and ammunition (pp. 30-31)
  { name: "Conversione Potenziata", base: "core_upgrades/Smartgun Link", page: 30, price: 1000, system: { size: 2 },
    desc: `Accessorio per qualsiasi arma a distanza non Insolita (su un'arma Insolita occupa il suo slot per accessori). Occupa 2 slot; montarla o toglierla richiede un'ora; una sola Conversione per arma. ${POT}` },
  { name: "Conversione Smart", base: "core_upgrades/Smartgun Link", page: 31, price: 1000, system: { size: 2 },
    desc: `Accessorio per qualsiasi arma a distanza non Insolita e senza Collegamento Smartgun. Occupa 2 slot; montarla o toglierla richiede un'ora; una sola Conversione per arma. ${SMART} Con munizioni normali resta il +1 all'attacco.` },
  { name: "Conversione Tecnologica", base: "core_upgrades/Smartgun Link", page: 31, price: 1000, system: { size: 2 },
    desc: `Accessorio per qualsiasi arma a distanza non Insolita, esclusi Lanciagranate e Lanciarazzi. Occupa 2 slot; montarla o toglierla richiede un'ora; una sola Conversione per arma. ${TEC}` },
  ammo("Pistola Media", "core_ammo/Medium Pistol (Smart)", 50),
  ammo("Pistola Pesante", "core_ammo/Heavy Pistol (Smart)", 50),
  ammo("Pistola Molto Pesante", "core_ammo/Very Heavy Pistol (Smart)", 50),
  ammo("Fucile", "core_ammo/Rifle (Smart)", 50),
  ammo("Slug", "core_ammo/Shotgun Slug (Smart)", 50),
  { ...ammo("Cartucce a Pallini", "core_ammo/Shotgun Shell (Basic)", 50), system: { amount: 10, type: "smart" } },
  ammo("Frecce", "core_ammo/Arrow (Smart)", 50),
  ammo("Razzo", "core_ammo/Rocket (Smart)", 500, 1),

  // Drug (p. 30)
  { name: "Immunosoppressori", type: "drug", page: 30, price: 100, category: "Droghe",
    desc: "Cocktail di immunosoppressori e antipsicotici per chi rischia la cyberpsicosi; non dà dipendenza. Effetto primario: recupera 2d6 Umanità, entro il massimo concesso dalla terapia (CPRED pag. 229); i punti svaniscono dopo un mese o prima, in situazioni di forte stress. Effetto secondario (VD 21): l'Umanità recuperata svanisce e per un minuto (20 Round) lievi allucinazioni danno -2 a tutte le Prove; se in quel minuto non ci si inietta altre due dosi, alla fine si perdono 4d6 Umanità (senza ridurre il massimo da terapia). Chi va sotto zero entra in Cyberpsicosi Estrema e passa al GM (che può concedere +2 a tutte le Prove), ma torna al Giocatore se l'Umanità risale sopra zero. Vicino a Umanità 0 o sotto stress il GM può richiedere dosi maggiori." },

  // Cyberware (pp. 34-36)
  cw("Auto-ICE", 34, 500, "neuralWare", 3, "hospital", 1,
    "Impianto Neurale antintrusione contro gli Hack Rapidi. Ogni installazione (massimo tre) aggiunge un Passwall alla Neuroporta e alza il VD di tutti i suoi Passwall: VD 6 con una, 8 con due, 10 con tre."),
  cw("Braccio da Gorilla", 34, 1000, "cyberArm", 14, "hospital", 2,
    "Opzione Cyberbraccio da 2 slot: pugno rinforzato usato come Arma da Mischia Pesante di Alta Qualità (+1 all'attacco). Permette di imbracciare armi come con FIS 11. Con uno per braccio si sfondano porte, si spostano Coperture Spesse e si Strangola e Lancia come con FIS 11.",
    { base: "core_cyberware/Big Knucks", system: { weaponType: "heavyMelee", damage: "3d6", attackmod: 1 } }),
  cw("Disco Ex", 34, 1000, "neuralWare", 3, "hospital", 1,
    "Impianto Neurale che richiede lo Slot Cyberdeck per Neuroporta. Ogni installazione aggiunge uno slot per Hardware da Cyberdeck, valido per ogni Cyberdeck collegato alla Neuroporta. Con due o più Dischi Ex, collegandosi direttamente a un punto d'accesso con il Link Personale si ha un'Azione NET in più per Turno."),
  cw("Impianto Berserk", 34, 1000, "neuralWare", 7, "clinic", 1,
    "Opzione Impianto Neurale. Si attiva con un'Azione: per un minuto (20 Round) si ignorano gli effetti di Ferita Grave e Moribondo, ma si fanno comunque i Tiri della Morte. Poi non si riattiva per un'ora."),
  cw("Lama da Mantide", 34, 500, "cyberArm", 14, "hospital", 2,
    "Opzione Cyberbraccio da 2 slot: lama retrattile, Arma da Mischia Pesante a una mano di Alta Qualità (+1 all'attacco), occultabile senza Prove; si estrae e si ritrae senza Azioni. Estratta, quella mano non può reggere nulla. Con una per braccio ed entrambe estratte si annulla la penalità di Movimento per arrampicarsi.",
    { base: "core_cyberware/Wolvers", system: { attackmod: 1, concealable: { concealable: true } } }),
  cw("Monocavo", 34, 1000, "cyberArm", 7, "clinic", 1,
    "Opzione Cyberbraccio: frusta monofilamento, Arma da Mischia Pesante a una mano di Alta Qualità (+1 all'attacco), occultabile senza Prove. Colpisce fino a 6 m (3 quadretti). Quando infligge una Ferita Critica si tira due volte sulla tabella e si sceglie.",
    { base: "core_cyberware/Wolvers", system: { attackmod: 1, concealable: { concealable: true } } }),
  cw("Neuroporta", 35, 1000, "neuralWare", 7, "hospital", 0,
    "Il sistema di controllo del cyberware degli anni '70, impiantato quasi a tutti fin da bambini. Comprende: Link Neurale con 5 slot liberi per Opzioni Impianto Neurale, Olotelefono controllato col pensiero, Biomonitor, Virtu (simulazioni virtuali, non braindance), HUD collegato al nervo ottico (etichette, trascrizioni, sottotitoli), due slot per shard o chipware e Link Personale (Connettore di Interfaccia) nel polso. Nel 2070 serve per installare qualsiasi cyberware non medico; alla creazione del personaggio è gratuita, con Perdita di Umanità 0 e senza ridurre l'Umanità massima (Regolamento pag. 26).",
    { base: "core_cyberware/Neural Link" }),
  cw("Slot Cyberdeck per Neuroporta", 35, 100, "neuralWare", 3, "hospital", 1,
    "Impianto Neurale sul retro del collo che richiede la Neuroporta: ospita un Cyberdeck (venduto a parte; i modelli degli anni '70 compatibili costano come quelli normali ma non montano hardware aggiuntivo). Inserirlo o toglierlo richiede un'Azione; un solo Cyberdeck alla volta. Si è sempre collegati al deck, che riceve i bonus dell'hardware di una Tuta Bodyweight. Portata: 20 m (10 quadretti) per le Architetture di Rete, 50 m (25 quadretti) per le Neuroporte; i muri bloccano il segnale.",
    { base: "core_cyberware/Cyberdeck (Hardwired)" }),
  cw("Sandevistan Sperimentale di David", 36, 250000, "neuralWare", 14, "hospital", 2,
    "Opzione Impianto Neurale, Borgware e Speedware da 2 slot (un solo Speedware alla volta). Si attiva senza Azioni, anche in combattimento, e ogni attivazione costa 2d6 Umanità. All'inizio o durante uno scontro porta in cima all'Ordine di Iniziativa; attivato nel proprio Turno dà un'Azione o un Movimento in più. Con Umanità negativa, ogni attivazione infligge ai PF danni pari alla Perdita di Umanità, ignorando l'armatura senza ablarla; e con Umanità negativa si cade in Cyberpsicosi Estrema sotto il controllo del GM.",
    { base: "core_cyberware/Sandevistan", effects: [] }),
  cw("Sistema di Lancio Proiettili", 36, 1000, "cyberArm", 14, "clinic", 2,
    "Opzione Cyberbraccio e Borgware da 2 slot: Lanciagranate/Lanciarazzi a una mano nel braccio, con un proiettile nel caricatore. Con un razzo funziona da Lanciarazzi, con una granata da Lanciagranate. Occultabile senza Prove; estratto, quella mano non può reggere nulla. Accetta solo la Conversione Smart come accessorio.",
    { base: "core_cyberware/Popup Grenade Launcher", system: { ammoVariety: ["grenade", "rocket"] } }),
];

fs.writeFileSync(OUT, JSON.stringify({
  label: "Cyberpunk: Edgerunners Mission Kit",
  book: "Cyberpunk: Edgerunners Mission Kit (Regolamento)",
  items,
}, null, 1) + "\n");
console.log(`edgerunners-mission-kit: ${items.length} oggetti`);
