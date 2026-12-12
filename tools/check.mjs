// Checks the source data in src/ before building.
//   node check.mjs
// Errors stop the build; warnings are printed only.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  SRC, TYPE_REFERENCE, readJSON, normalize, coreNames,
  loadCPRConfig, ensureSystemCache, loadSystemIndex, loadSourcePacks,
} from "./lib.mjs";

const ITEM_TYPES = Object.keys(TYPE_REFERENCE);
const GROUPS = ["regole", "black-chrome", "supplementi", "dlc"];

export async function runChecks() {
  const CPR = await loadCPRConfig();
  const index = loadSystemIndex(await ensureSystemCache());
  const core = coreNames();
  let errors = 0;
  let warnings = 0;
  const error = (where, msg) => { errors += 1; console.error(`ERRORE  ${where}: ${msg}`); };
  const warn = (where, msg) => { warnings += 1; console.warn(`avviso  ${where}: ${msg}`); };

  const seen = new Map(); // normalized name -> "pack"
  for (const def of loadSourcePacks()) {
    const where = def.name;
    if (!def.label) error(where, "manca label");
    if (def.group && !GROUPS.includes(def.group)) error(where, `group "${def.group}" non valido`);
    const type = def.type ?? "Item";

    if (type === "RollTable") {
      for (const t of def.tables ?? []) {
        const w = `${where} / ${t.name}`;
        if (!t.formula) error(w, "manca formula");
        const covered = new Set();
        for (const r of t.results ?? []) {
          const [a, b] = Array.isArray(r.range) ? r.range : [r.range, r.range];
          for (let n = a; n <= b; n += 1) {
            if (covered.has(n)) error(w, `valore ${n} coperto due volte`);
            covered.add(n);
          }
        }
      }
      continue;
    }

    const names = new Set();
    for (const e of def.items ?? []) {
      const w = `${where} / ${e.name ?? "(senza nome)"}`;
      if (!e.name) { error(w, "manca name"); continue; }
      if (names.has(e.name)) error(w, "nome ripetuto nello stesso pack");
      names.add(e.name);

      let baseDoc = null;
      if (e.base) {
        baseDoc = index.byKey.get(e.base);
        if (!baseDoc) error(w, `base "${e.base}" non trovata nel sistema`);
        else if (baseDoc.effects?.length && e.effects === undefined && !e.keepEffects)
          error(w, `eredita ${baseDoc.effects.length} effetti da "${e.base}" (${baseDoc.effects.map(x => x.name).join(", ")}): metti "keepEffects": true oppure "effects": []`);
      }
      const itemType = e.type ?? baseDoc?.type;
      if (!ITEM_TYPES.includes(itemType)) error(w, `type "${itemType}" non valido`);
      if (!e.base && e.page === undefined) warn(w, "manca page");
      if (!e.base && e.price === undefined && !["program"].includes(itemType)) warn(w, "manca price");
      if (!e.base && !e.desc) warn(w, "manca desc");
      if (e.base && e.desc === undefined) warn(w, "manca desc italiana (resta quella inglese del sistema)");

      const s = e.system ?? {};
      const refDoc = baseDoc ?? index.byKey.get(TYPE_REFERENCE[itemType]);
      if (refDoc) for (const k of Object.keys(s)) if (!(k in refDoc.system)) error(w, `campo system.${k} inesistente per il tipo ${itemType}`);
      if (s.weaponType !== undefined && s.weaponType !== "" && !(s.weaponType in CPR.weaponTypes)) error(w, `weaponType "${s.weaponType}"`);
      if (itemType === "weapon" && !e.base && !s.weaponType) error(w, "arma senza weaponType");
      if (itemType === "weapon" && !e.base && !s.damage) error(w, "arma senza damage");
      if (itemType === "cyberware") {
        if (s.type && !(s.type in CPR.cyberwareTypes)) error(w, `cyberware type "${s.type}"`);
        if (!e.base && !s.type) error(w, "cyberware senza type");
        if (!e.base && !s.humanityLoss) error(w, "cyberware senza humanityLoss");
        if (s.installLocation && !(s.installLocation in CPR.cyberwareInstallList)) error(w, `installLocation "${s.installLocation}"`);
      }
      if (itemType === "ammo") {
        if (s.variety && !(s.variety in CPR.ammoVarieties)) error(w, `ammo variety "${s.variety}"`);
        if (s.type && !(s.type in CPR.ammoTypes)) error(w, `ammo type "${s.type}"`);
      }
      for (const v of s.ammoVariety ?? []) if (!(v in CPR.ammoVarieties)) error(w, `ammoVariety "${v}"`);
      if (s.quality && !(s.quality in CPR.itemQuality)) error(w, `quality "${s.quality}"`);
      if (s.critFailEffect && !(s.critFailEffect in CPR.attackableCritFailEffects)) error(w, `critFailEffect "${s.critFailEffect}"`);
      if (itemType === "clothing") {
        if (s.type && !(s.type in CPR.clothingTypes)) error(w, `clothing type "${s.type}"`);
        if (s.style && !(s.style in CPR.clothingVarieties)) error(w, `clothing style "${s.style}"`);
      }
      if (itemType === "program" && s.class && !(s.class in CPR.programClassList)) error(w, `program class "${s.class}"`);
      if (e.img && e.img.startsWith("systems/") && !fs.existsSync(path.resolve(SRC, "..", "..", "..", e.img))) {
        warn(w, `icona non trovata: ${e.img}`);
      }

      const n = normalize(e.name);
      // The Manuale Base source is the system's core items in Italian: it lives in its own
      // packs, so it may share names with the core and with the other books.
      if (def.manualeBase) continue;
      if (core.has(n) && !e.allowCoreDuplicate) error(w, "nome già presente nel Manuale Base");
      if (seen.has(n) && !e.allowDuplicate) error(w, `doppione di un oggetto in ${seen.get(n)}`);
      seen.set(n, def.name);
    }
  }

  const jdir = path.join(SRC, "journal");
  if (fs.existsSync(jdir)) {
    for (const d of fs.readdirSync(jdir)) {
      const meta = path.join(jdir, d, "_entry.json");
      if (!fs.existsSync(meta)) { error(`journal/${d}`, "manca _entry.json"); continue; }
      if (!readJSON(meta).name) error(`journal/${d}`, "manca name");
      const pages = fs.readdirSync(path.join(jdir, d)).filter((f) => f.endsWith(".html"));
      if (!pages.length) error(`journal/${d}`, "nessuna pagina .html");
      for (const p of pages) {
        const html = fs.readFileSync(path.join(jdir, d, p), "utf8");
        if (!/<h1>/.test(html)) warn(`journal/${d}/${p}`, "manca <h1> (titolo pagina)");
      }
    }
  }

  console.log(`Controllo: ${errors} errori, ${warnings} avvisi.`);
  return errors;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  runChecks().then((n) => process.exit(n ? 1 : 0)).catch((err) => { console.error(err); process.exit(1); });
}
