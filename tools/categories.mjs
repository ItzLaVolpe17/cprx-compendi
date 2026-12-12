// Output compendia by category. Sources in src/packs stay one file per book; the build
// sorts every item into one of these packs and a folder by kind. The book an item comes
// from stays on the item (system.source.book / page), shown in the sheet header.
//
// An entry can force its place with "category": "Folder" (same pack) or "pack:Folder".

export const CATEGORY_PACKS = {
  "cprx-armi": "Armi",
  "cprx-munizioni": "Munizioni ed Esplosivi",
  "cprx-armature": "Armature e Abbigliamento",
  "cprx-cyberware": "Cyberware",
  "cprx-equipaggiamento": "Equipaggiamento",
  "cprx-upgrade": "Upgrade, Accessori e App",
  "cprx-veicoli": "Veicoli e Droni",
  "cprx-netrunning": "Cyberdeck e Netrunning",
  "cprx-elflines": "Elflines Online",
};

// Manuale Base items (sources with "manualeBase": true) go to a twin set of packs,
// shown in their own compendium folder.
const BASE_PACKS = Object.fromEntries(Object.entries(CATEGORY_PACKS).filter(([k]) => k !== "cprx-elflines").map(([k, v]) => [
  k.replace(/^cprx-/, "cprx-base-"), `${v} (Manuale Base)`,
]));
BASE_PACKS["cprx-base-ferite"] = "Ferite Critiche (Manuale Base)";
Object.assign(CATEGORY_PACKS, BASE_PACKS);
export const isBasePack = (pack) => pack.startsWith("cprx-base-");

const WEAPON = {
  assaultRifle: "Fucili d'Assalto", bow: "Archi e Balestre", grenadeLauncher: "Lanciagranate",
  heavyMelee: "Armi da Mischia Pesanti", heavyPistol: "Pistole Pesanti", heavySmg: "Mitra Pesanti",
  lightMelee: "Armi da Mischia Leggere", martialArts: "Arti Marziali", medMelee: "Armi da Mischia Medie",
  medPistol: "Pistole Medie", rocketLauncher: "Lanciarazzi", shotgun: "Shotgun", smg: "Mitra",
  sniperRifle: "Fucili da Cecchino", thrownWeapon: "Armi da Lancio", unarmed: "Armi da Corpo a Corpo",
  vHeavyMelee: "Armi da Mischia Molto Pesanti", vHeavyPistol: "Pistole Molto Pesanti",
};

const AMMO = {
  arrow: "Frecce e Dardi", battery: "Batterie", grenade: "Granate", heavyPistol: "Pistola Pesante",
  medPistol: "Pistola Media", paintball: "Paintball", rifle: "Fucile", rocket: "Razzi",
  shotgunShell: "Cartucce a Pallini", shotgunSlug: "Cartucce a Palla", vHeavyPistol: "Pistola Molto Pesante",
  custom: "Speciali",
};

const CLOTHING = {
  bottoms: "Pantaloni e Gonne", contactLenses: "Lenti a Contatto", footwear: "Calzature", glasses: "Occhiali",
  hats: "Cappelli", jacket: "Giacche", jewelry: "Gioielli", mirrorshades: "Occhiali a Specchio", top: "Maglie e Camicie",
};

const CYBERWARE = {
  cyberAudioSuite: "Cyberaudio", cyberEye: "Cyberocchi", cyberArm: "Cyberbracci", cyberLeg: "Cybergambe",
  neuralWare: "Neuralware", cyberwareInternal: "Cyberware Interno", cyberwareExternal: "Cyberware Esterno",
  fashionware: "Fashionware", borgware: "Borgware",
};

const UPGRADE_BY_TARGET = {
  weapon: "Accessori per Armi", vehicle: "Upgrade per Veicoli", armor: "Upgrade per Armature",
  clothing: "Upgrade per Abbigliamento", cyberware: "Upgrade per Cyberware", gear: "Upgrade per Equipaggiamento",
  cyberdeck: "Hardware per Cyberdeck",
};

// Source folder -> output folder, per output pack. Unlisted folders fall back to the type rule.
const FOLDER_MAP = {
  "cprx-equipaggiamento": {
    Equipaggiamento: "Equipaggiamento Vario", Armature: "Equipaggiamento Vario", Munizioni: "Equipaggiamento Vario",
    Bar: "Drink e Bar", Drinkizionario: "Drink e Bar", "Accessori per la Casa": "Casa e Arredo", Arredo: "Casa e Arredo",
    "Attrezzatura da Infiltrazione": "Infiltrazione e Sorveglianza", Sorveglianza: "Infiltrazione e Sorveglianza",
    Agent: "Agent", "Telai Lineari": "Telai Lineari", Cyberpet: "Cyberpet", Cyberchair: "Cyberchair",
  },
  "cprx-upgrade": {
    App: "App per Agent", Accessori: "Accessori per Armi", "Upgrade per Biciclette": "Upgrade per Biciclette",
    "Upgrade per Veicoli": "Upgrade per Veicoli",
  },
  "cprx-veicoli": {
    Aeromobili: "Aeromobili", Imbarcazioni: "Imbarcazioni", "Veicoli Terrestri": "Veicoli Terrestri",
    Droni: "Droni",
  },
  "cprx-armature": { "Kit Mimic": "Kit Mimic" },
};

const PACK_BY_TYPE = {
  weapon: "cprx-armi", ammo: "cprx-munizioni", armor: "cprx-armature", clothing: "cprx-armature",
  cyberware: "cprx-cyberware", gear: "cprx-equipaggiamento", drug: "cprx-equipaggiamento",
  itemUpgrade: "cprx-upgrade", vehicle: "cprx-veicoli", cyberdeck: "cprx-netrunning", program: "cprx-netrunning",
};

// Elflines Online: the game, its in-game armory, the TCG and its gadgets, the Elftracker app.
// All in their own compendium, foldered by what they are.
const ELO_ARMORY = { weapon: "Armi", armor: "Armature e Scudi", ammo: "Frecce" };
function elflinesFolder(doc, entry, def) {
  const src = entry.folder ?? "";
  if (src === "Elflines Online/Armeria") return `Armeria del Gioco/${ELO_ARMORY[doc.type] ?? "Oggetti"}`;
  if (src.startsWith("Elflines Online") || /^Elflines Online/.test(entry.name)) return "Gioco e Accessori";
  if (def.name === "elflines-online-tcg") return `Gioco di Carte (TCG)/${src === "Gadget" ? "Gadget" : src || "Altro"}`;
  return null;
}

/** Returns { pack, folder } for a built item; def is the source it comes from. */
export function categorize(doc, entry, def = {}) {
  const elo = entry.category ? null : elflinesFolder(doc, entry, def);
  if (elo) return { pack: "cprx-elflines", folder: elo };
  const r = categorizeItem(doc, entry);
  if (def.manualeBase) r.pack = r.pack.replace(/^cprx-/, "cprx-base-");
  return r;
}

function categorizeItem(doc, entry) {
  const src = entry.folder ?? "";
  if (entry.category) {
    const [p, f] = entry.category.includes(":") ? entry.category.split(":") : [null, entry.category];
    return { pack: p ?? defaultPack(doc), folder: f };
  }
  if (doc.type === "drug") return { pack: defaultPack(doc), folder: "Droghe" };
  if (doc.type === "criticalInjury") {
    return { pack: "cprx-ferite", folder: doc.system?.location === "head" ? "Testa" : "Corpo" };
  }
  if (src === "Droni") return { pack: "cprx-veicoli", folder: "Droni" };
  const pack = defaultPack(doc);
  const mapped = FOLDER_MAP[pack]?.[src];
  if (mapped) return { pack, folder: mapped };
  const s = doc.system ?? {};
  switch (doc.type) {
    case "weapon": return { pack, folder: WEAPON[s.weaponType] ?? "Altre Armi" };
    case "ammo": return { pack, folder: AMMO[s.variety] ?? "Speciali" };
    case "armor": return { pack, folder: s.isShield ? "Scudi" : "Armature" };
    case "clothing": return { pack, folder: `Abbigliamento/${CLOTHING[s.type] ?? "Altro"}` };
    case "cyberware": return { pack, folder: CYBERWARE[s.type] ?? "Altro Cyberware" };
    case "drug": return { pack, folder: "Droghe" };
    case "gear": return { pack, folder: "Equipaggiamento Vario" };
    case "itemUpgrade": return { pack, folder: UPGRADE_BY_TARGET[s.type] ?? "Altri Upgrade" };
    case "vehicle": return { pack, folder: "Veicoli Terrestri" };
    case "cyberdeck": return { pack, folder: "Cyberdeck" };
    case "program": return { pack, folder: "Programmi" };
    default: return { pack, folder: "Altro" };
  }
}

function defaultPack(doc) {
  if (doc.type === "itemUpgrade" && doc.system?.type === "cyberdeck") return "cprx-netrunning";
  return PACK_BY_TYPE[doc.type] ?? "cprx-equipaggiamento";
}
