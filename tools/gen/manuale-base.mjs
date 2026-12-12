// Generates src/packs/manuale-base.json and src/packs/manuale-base-tabelle.json:
// the Manuale Base items of the system (core_* packs), in Italian, built into their own
// compendia (cprx-base-*, folder "Compendi Extra: Manuale Base").
//
// Every item clones the system document (base), so stats and effects stay the system's.
// Names and descriptions come, in order, from:
//   1. tools/gen/manuale-base-it.json (our translations of what is missing or still English)
//   2. the Italian translations shipped with the system (babele/it)
//   3. the system itself (names that the Italian manual also keeps in English)
// Run from the module root or from tools/.

import fs from "node:fs";
import path from "node:path";
import { TOOLS, SRC, SYSTEM, readJSON, writeJSON, stableId } from "../lib.mjs";

const CACHE = path.join(TOOLS, ".cache", "sysjson");
const BABELE = path.join(SYSTEM, "babele", "it");
const OVERRIDES = readJSON(path.join(TOOLS, "gen", "manuale-base-it.json"));

const PACKS = [
  "core_ammo", "core_armor", "core_clothing", "core_critical-injuries-body", "core_critical-injuries-head",
  "core_cyberware", "core_drugs", "core_gear", "core_programs", "core_upgrades", "core_vehicles",
  "core_weapons", "core_weapons-branded",
];

const SOURCE = "manuale-base";
const items = [];
const byPackId = new Map(); // "<pack>.<id>" -> entry

for (const pack of PACKS) {
  const babFile = path.join(BABELE, `cyberpunk-red-core.${pack}.json`);
  const bab = fs.existsSync(babFile) ? readJSON(babFile).entries ?? {} : {};
  const docs = fs.readdirSync(path.join(CACHE, pack)).filter((f) => f.endsWith(".json"))
    .map((f) => readJSON(path.join(CACHE, pack, f)))
    .sort((a, b) => a.name.localeCompare(b.name));
  for (const d of docs) {
    const o = OVERRIDES[`${pack}/${d.name}`] ?? OVERRIDES[d.name] ?? {};
    const b = bab[d.name] ?? {};
    const name = o.name ?? (b.name && b.name.trim() ? b.name.trim() : d.name);
    const desc = o.desc ?? (b.description && b.description.trim() ? b.description.trim() : undefined);
    const e = { name, base: `${pack}/${d.name}`, page: d.system?.source?.page ?? 0 };
    if (desc !== undefined) e.desc = desc;
    if (d.effects?.length) e.keepEffects = true;
    // Items that come with others installed (Malorian Arms 3516 and its smartgun link).
    if (d.flags?.cprInstallTree?.length) {
      e.flags = { cprInstallTree: d.flags.cprInstallTree.map((x) => {
        const p = (x._stats?.compendiumSource ?? "").split(".")[2];
        const bf = p && path.join(BABELE, `cyberpunk-red-core.${p}.json`);
        const it = bf && fs.existsSync(bf) ? readJSON(bf).entries?.[x.name]?.name : undefined;
        return it ? { ...x, name: it } : x;
      }) };
    }
    items.push(e);
    byPackId.set(`${pack}.${d._id}`, e);
  }
}

// Same Italian name twice: the system has the same thing as cyberware and as gear (or as
// armor). The id comes from the name, so the cyberware and armor copies get a suffix.
const count = new Map();
for (const e of items) count.set(e.name, (count.get(e.name) ?? 0) + 1);
const SUFFIX = { core_cyberware: " (Cyberware)", core_armor: " (Armatura)" };
for (const e of items) {
  const pack = e.base.split("/")[0];
  if (count.get(e.name) > 1 && SUFFIX[pack]) e.name += SUFFIX[pack];
}
const seen = new Set();
for (const e of items) {
  if (seen.has(e.name)) throw new Error(`nome doppio: ${e.name} (${e.base})`);
  seen.add(e.name);
}

writeJSON(path.join(SRC, "packs", `${SOURCE}.json`), {
  label: "Manuale Base",
  book: "Manuale Base",
  manualeBase: true,
  items,
});

// Critical injury tables, pointing at the Italian items.
const TABLES = {
  "Critical_Injuries__Body_": ["Ferite Critiche al Corpo", "core_critical-injuries-body"],
  "Critical_Injuries__Head_": ["Ferite Critiche alla Testa", "core_critical-injuries-head"],
};
const tdir = path.join(CACHE, "internal_critical-injury-tables");
const tables = [];
for (const f of fs.readdirSync(tdir)) {
  const key = Object.keys(TABLES).find((k) => f.startsWith(k));
  if (!key) continue;
  const [tname] = TABLES[key];
  const t = readJSON(path.join(tdir, f));
  const results = t.results.slice().sort((a, b) => a.range[0] - b.range[0]).map((r) => {
    const label = byPackId.get(`${r.documentCollection.split(".").pop()}.${r.documentId}`)?.name;
    if (!label) throw new Error(`${tname}: risultato senza oggetto (${r.text})`);
    return { range: r.range, uuid: `Compendium.cprx-compendi.cprx-base-ferite.Item.${stableId(SOURCE, label)}`, label };
  });
  tables.push({
    name: tname,
    formula: t.formula,
    folder: "Ferite Critiche",
    desc: "Tabella del Manuale Base: il risultato apre la Ferita Critica da trascinare sul personaggio.",
    results,
  });
}
writeJSON(path.join(SRC, "packs", "cprx-base-tabelle.json"), {
  label: "Tabelle (Manuale Base)",
  type: "RollTable",
  manualeBase: true,
  tables,
});

console.log(`${SOURCE}: ${items.length} oggetti, ${tables.length} tabelle`);
