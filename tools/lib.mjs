// Shared helpers for build.mjs and check.mjs.
// Everything here runs in Node, outside Foundry.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";
import { extractPack } from "@foundryvtt/foundryvtt-cli";

export const TOOLS = path.dirname(fileURLToPath(import.meta.url));
export const MODULE = path.resolve(TOOLS, "..");
export const SRC = path.join(MODULE, "src");
export const SYSTEM_ID = "cyberpunk-red-core";
export const SYSTEM = path.resolve(MODULE, "..", "..", "systems", SYSTEM_ID);
export const CACHE = path.join(TOOLS, ".cache");
// Migration level the system writes on its own compendium documents (v0.92.4).
// Without it the system would try to migrate our documents on import.
export const MIGRATION_LEVEL = 33;

export function readJSON(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

export function writeJSON(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
/** Stable 16-character Foundry id from any string. */
export function stableId(...parts) {
  const hash = crypto.createHash("sha256").update(parts.join("\u0000")).digest();
  let id = "";
  for (let i = 0; i < 16; i += 1) id += ALPHABET[hash[i] % ALPHABET.length];
  return id;
}

export function isObject(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

/** Deep merge: objects merge, arrays and scalars replace. Returns a new object. */
export function merge(target, source) {
  const out = structuredClone(target ?? {});
  for (const [k, v] of Object.entries(source ?? {})) {
    if (isObject(v) && isObject(out[k])) out[k] = merge(out[k], v);
    else out[k] = structuredClone(v);
  }
  return out;
}

/** The system's CPR config object (enumerations used for validation). */
export async function loadCPRConfig() {
  const file = path.join(SYSTEM, "modules", "system", "config.js");
  return (await import(pathToFileURL(file).href)).default;
}

export function systemVersion() {
  return readJSON(path.join(SYSTEM, "system.json")).version;
}

/**
 * Extracts a copy of the system packs to JSON in tools/.cache/sysjson.
 * The system's own LevelDB folders are copied first and never opened directly.
 * Re-extracts only when the system version changes.
 */
export async function ensureSystemCache() {
  const stamp = path.join(CACHE, "system-version.txt");
  const version = systemVersion();
  const out = path.join(CACHE, "sysjson");
  if (fs.existsSync(stamp) && fs.readFileSync(stamp, "utf8") === version && fs.existsSync(out)) return out;
  const copy = path.join(CACHE, "syspacks");
  fs.rmSync(copy, { recursive: true, force: true });
  fs.rmSync(out, { recursive: true, force: true });
  fs.cpSync(path.join(SYSTEM, "packs"), copy, { recursive: true });
  for (const group of fs.readdirSync(copy)) {
    for (const pack of fs.readdirSync(path.join(copy, group))) {
      const dest = path.join(out, `${group}_${pack}`);
      fs.mkdirSync(dest, { recursive: true });
      await extractPack(path.join(copy, group, pack), dest, { log: false });
    }
  }
  fs.rmSync(copy, { recursive: true, force: true });
  fs.writeFileSync(stamp, version, "utf8");
  return out;
}

/** Map "packName/Document Name" -> system document, plus a per-pack list. */
export function loadSystemIndex(sysjson) {
  const byKey = new Map();
  const byPack = new Map();
  for (const pack of fs.readdirSync(sysjson)) {
    const list = [];
    for (const f of fs.readdirSync(path.join(sysjson, pack))) {
      const doc = readJSON(path.join(sysjson, pack, f));
      if (!doc.name) continue;
      byKey.set(`${pack}/${doc.name}`, doc);
      list.push(doc);
    }
    byPack.set(pack, list);
  }
  return { byKey, byPack };
}

/** Italian names the system's Babele files give to the Core Rulebook packs. */
export function coreNames() {
  const names = new Set();
  const dir = path.join(SYSTEM, "babele", "it");
  for (const f of fs.readdirSync(dir)) {
    if (!f.startsWith(`${SYSTEM_ID}.core_`)) continue;
    const j = readJSON(path.join(dir, f));
    for (const [en, v] of Object.entries(j.entries ?? {})) {
      names.add(normalize(en));
      if (v?.name) names.add(normalize(v.name));
    }
  }
  return names;
}

export function normalize(name) {
  return String(name).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim();
}

/** All source pack definitions in src/packs/*.json, sorted by file name. */
export function loadSourcePacks() {
  const dir = path.join(SRC, "packs");
  return fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort().map((f) => {
    const def = readJSON(path.join(dir, f));
    def.name = path.basename(f, ".json");
    def.file = path.join(dir, f);
    return def;
  });
}

/** Turns plain text with blank-line paragraphs into HTML; leaves HTML untouched. */
export function toHTML(text) {
  if (!text) return "";
  const t = String(text).trim();
  if (t.startsWith("<")) return t;
  return t.split(/\n\s*\n/).map((p) => `<p>${p.replace(/\n/g, " ")}</p>`).join("\n");
}

// Reference documents: the defaults of each item type come from these system documents,
// then the source entry overrides what it needs.
export const TYPE_REFERENCE = {
  weapon: "core_weapons/Medium Pistol",
  ammo: "core_ammo/Arrow (Basic)",
  armor: "core_armor/Kevlar® (Body)",
  clothing: "core_clothing/Asia Pop Bottoms",
  cyberware: "core_cyberware/Chipware Socket",
  cyberdeck: "core_gear/Cyberdeck",
  drug: "core_drugs/Boost",
  gear: "core_gear/Flashlight",
  itemUpgrade: "black-chrome_upgrades/4Tify",
  program: "core_programs/Armor",
  vehicle: "core_vehicles/Compact Groundcar",
  criticalInjury: "core_critical-injuries-head/Concussion",
};

/** Fields reset on a type reference before use, so no stale values leak in. */
export function blankFromReference(doc) {
  const sys = structuredClone(doc.system);
  if (sys.description) sys.description.value = "";
  if (sys.source) sys.source = { book: "", page: 0 };
  if ("brand" in sys) sys.brand = "";
  if (sys.price) sys.price.market = 0;
  if (sys.installedItems) sys.installedItems.list = [];
  return { type: doc.type, img: doc.img, system: sys, effects: [] };
}
