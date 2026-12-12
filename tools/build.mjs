// Builds the module's compendium packs from src/.
//   node build.mjs            check, then build every pack
//   node build.mjs --no-check build without running the checks
//
// src/packs/<pack>.json  pack definition with its documents (Item, RollTable)
// src/journal/<entry>/   one JournalEntry per folder: _entry.json + <nn>-<page>.html
// Output: build/<pack>/*.json (expanded documents) and packs/<pack>/ (LevelDB, loaded by Foundry).
// module.json "packs" and "packFolders" are rewritten from the source definitions.
import fs from "node:fs";
import path from "node:path";
import { compilePack } from "@foundryvtt/foundryvtt-cli";
import {
  MODULE, SRC, TOOLS, SYSTEM_ID, MIGRATION_LEVEL, TYPE_REFERENCE,
  readJSON, writeJSON, stableId, merge, toHTML, blankFromReference,
  ensureSystemCache, loadSystemIndex, loadSourcePacks, systemVersion,
} from "./lib.mjs";
import { runChecks } from "./check.mjs";
import { CATEGORY_PACKS, categorize, isBasePack } from "./categories.mjs";

const MODULE_ID = "cprx-compendi";
const BUILD = path.join(TOOLS, "build");
const PACKS = path.join(MODULE, "packs");

// Compendium folders shown in the sidebar, in this order.
const PACK_FOLDERS = {
  oggetti: { name: "Compendi Extra: Oggetti", sorting: "m" },
  regole: { name: "Compendi Extra: Regole e Tabelle", sorting: "m" },
  base: { name: "Compendi Extra: Manuale Base", sorting: "m" },
};

function stats() {
  return {
    coreVersion: "12.343",
    systemId: SYSTEM_ID,
    systemVersion: systemVersion(),
    createdTime: null,
    modifiedTime: null,
    lastModifiedBy: null,
    compendiumSource: null,
    duplicateSource: null,
  };
}

// A folder name like "A/B" makes folder B inside folder A (A is added if missing).
function folderDocs(packName, type, names) {
  const all = [];
  for (const n of names) {
    const parts = n.split("/");
    for (let k = 1; k <= parts.length; k++) {
      const p = parts.slice(0, k).join("/");
      if (!all.includes(p)) all.push(p);
    }
  }
  return all.map((name, i) => ({
    path: name,
    _id: stableId(packName, "folder", name),
    _key: `!folders!${stableId(packName, "folder", name)}`,
    name: name.split("/").pop(),
    type,
    folder: name.includes("/") ? stableId(packName, "folder", name.split("/").slice(0, -1).join("/")) : null,
    sorting: "a",
    sort: (i + 1) * 100000,
    color: null,
    description: "",
    flags: {},
    _stats: stats(),
  }));
}

function finishEffects(effects, itemId, packName, itemName) {
  return (effects ?? []).map((e, i) => {
    const id = e._id ?? stableId(packName, itemName, "effect", String(i));
    return merge({
      changes: [],
      description: "",
      disabled: false,
      duration: {},
      flags: {},
      img: null,
      name: itemName,
      statuses: [],
      system: {},
      transfer: true,
      type: "base",
      origin: null,
      tint: "#ffffff",
      sort: 0,
    }, { ...e, _id: id, _key: `!items.effects!${itemId}.${id}`, _stats: stats() });
  });
}

/** Shorthand "bonuses": { "concentration": 2 } -> one active effect with skill bonuses. */
function bonusEffect(bonuses, name, img) {
  const changes = Object.entries(bonuses).map(([skill, value]) => ({
    key: `bonuses.${skill}`, mode: 2, priority: null, value: String(value),
  }));
  const cats = {};
  const situational = {};
  changes.forEach((_, i) => {
    cats[i] = "skill";
    situational[i] = { isSituational: false, onByDefault: false };
  });
  return {
    name, img, changes,
    flags: { [SYSTEM_ID]: { changes: { cats, situational } } },
  };
}

function buildItem(def, entry, index, folderIds) {
  let base;
  if (entry.base) {
    const src = index.byKey.get(entry.base);
    if (!src) throw new Error(`${def.name}: base "${entry.base}" not found`);
    base = { type: src.type, img: src.img, system: structuredClone(src.system), effects: structuredClone(src.effects ?? []), flags: structuredClone(src.flags ?? {}) };
    // Cloned effects get new ids below; keep their content.
    base.effects = base.effects.map(({ _id, _key, _stats, ...rest }) => rest);
  } else {
    const ref = index.byKey.get(TYPE_REFERENCE[entry.type]);
    if (!ref) throw new Error(`${def.name}: no reference for type "${entry.type}"`);
    base = blankFromReference(ref);
  }
  const type = entry.type ?? base.type;
  const id = stableId(def.name, entry.name);
  let system = base.system;
  if (entry.page !== undefined || entry.book || def.book) {
    system = merge(system, { source: { book: entry.book ?? def.book ?? "", page: entry.page ?? system.source?.page ?? 0 } });
  }
  if (entry.price !== undefined) system = merge(system, { price: { market: entry.price } });
  if (entry.brand !== undefined) system = merge(system, { brand: entry.brand });
  if (entry.desc !== undefined) system = merge(system, { description: { value: toHTML(entry.desc) } });
  system = merge(system, entry.system ?? {});

  const img = entry.img ?? base.img;
  let effects = entry.effects ?? base.effects;
  if (entry.bonuses) effects = [...effects, bonusEffect(entry.bonuses, entry.name, img)];

  return {
    _id: id,
    _key: `!items!${id}`,
    name: entry.name,
    type,
    img,
    system,
    effects: finishEffects(effects, id, def.name, entry.name),
    folder: entry.folder ? folderIds.get(entry.folder) : null,
    sort: (index.sortCounter += 100),
    ownership: { default: 0 },
    // cprInstallTree: items installed in the base (e.g. a smartgun link), created with it on an actor.
    flags: merge({ [SYSTEM_ID]: { _migration: { current: MIGRATION_LEVEL } }, ...(base.flags?.cprInstallTree ? { cprInstallTree: base.flags.cprInstallTree } : {}) }, entry.flags ?? {}),
    _stats: stats(),
  };
}

function buildTable(def, entry, folderIds) {
  const id = stableId(def.name, entry.name);
  const results = entry.results.map((r, i) => {
    const rid = stableId(def.name, entry.name, "result", String(i));
    const range = Array.isArray(r.range) ? r.range : [r.range, r.range];
    return {
      _id: rid,
      _key: `!tables.results!${id}.${rid}`,
      type: r.uuid ? 2 : 0,
      text: r.uuid ? r.label : toHTML(r.text).replace(/^<p>|<\/p>$/g, ""),
      documentCollection: r.uuid ? r.uuid.split(".").slice(1, 3).join(".") : "",
      documentId: r.uuid ? r.uuid.split(".").pop() : null,
      img: r.img ?? "icons/svg/d20-black.svg",
      weight: r.weight ?? (range[1] - range[0] + 1),
      range,
      drawn: false,
      flags: {},
      _stats: stats(),
    };
  });
  return {
    _id: id,
    _key: `!tables!${id}`,
    name: entry.name,
    img: entry.img ?? "icons/svg/d20-grey.svg",
    description: toHTML(entry.desc ?? ""),
    results,
    formula: entry.formula,
    replacement: true,
    displayRoll: true,
    folder: entry.folder ? folderIds.get(entry.folder) : null,
    sort: 0,
    ownership: { default: 0 },
    flags: {},
    _stats: stats(),
  };
}

function buildJournals(packName) {
  const dir = path.join(SRC, "journal");
  if (!fs.existsSync(dir)) return { docs: [], folders: [] };
  const entries = fs.readdirSync(dir).filter((d) => fs.statSync(path.join(dir, d)).isDirectory()).sort();
  const folderNames = [];
  const metas = entries.map((d) => {
    const meta = readJSON(path.join(dir, d, "_entry.json"));
    if (meta.folder && !folderNames.includes(meta.folder)) folderNames.push(meta.folder);
    return { d, meta };
  });
  const folders = folderDocs(packName, "JournalEntry", folderNames);
  const folderIds = new Map(folders.map((f) => [f.path, f._id]));
  const docs = metas.map(({ d, meta }, i) => {
    const id = stableId(packName, meta.name);
    const files = fs.readdirSync(path.join(dir, d)).filter((f) => f.endsWith(".html")).sort();
    const pages = files.map((f, j) => {
      const html = fs.readFileSync(path.join(dir, d, f), "utf8");
      const title = (html.match(/<h1>(.*?)<\/h1>/) ?? [])[1] ?? f.replace(/^\d+-|\.html$/g, "");
      const pid = stableId(packName, meta.name, "page", f);
      return {
        _id: pid,
        _key: `!journal.pages!${id}.${pid}`,
        name: title.replace(/<[^>]+>/g, ""),
        type: "text",
        title: { show: false, level: 1 },
        text: { format: 1, content: html.trim() },
        sort: (j + 1) * 100000,
        ownership: { default: -1 },
        flags: {},
        _stats: stats(),
      };
    });
    return {
      _id: id,
      _key: `!journal!${id}`,
      name: meta.name,
      pages,
      folder: meta.folder ? folderIds.get(meta.folder) : null,
      sort: (i + 1) * 100000,
      ownership: { default: meta.gmOnly ? 0 : 2 },
      flags: {},
      _stats: stats(),
    };
  });
  return { docs, folders };
}

async function compile(packName, docs) {
  const out = path.join(BUILD, packName);
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  for (const { path: _p, ...doc } of docs) {
    const file = `${doc.name.replace(/[^\p{L}\p{N}]+/gu, "_").slice(0, 60)}_${doc._id}.json`;
    writeJSON(path.join(out, file), doc);
  }
  const dest = path.join(PACKS, packName);
  fs.rmSync(dest, { recursive: true, force: true });
  await compilePack(out, dest, { log: false, recursive: false });
}

async function main() {
  if (!process.argv.includes("--no-check")) {
    const errors = await runChecks();
    if (errors > 0) {
      console.error(`Build stopped: ${errors} error(s).`);
      process.exit(1);
    }
  }
  const index = loadSystemIndex(await ensureSystemCache());
  index.sortCounter = 0;
  const manifestPacks = [];
  const folderPacks = Object.fromEntries(Object.keys(PACK_FOLDERS).map((k) => [k, []]));

  // Items: built per source book, then sorted into category packs.
  const buckets = new Map(Object.keys(CATEGORY_PACKS).map((k) => [k, []]));
  for (const def of loadSourcePacks()) {
    const docType = def.type ?? "Item";
    index.sortCounter = 0;
    if (docType === "Item") {
      for (const e of def.items) {
        const doc = buildItem(def, e, index, new Map());
        const { pack, folder } = categorize(doc, e, def);
        if (!buckets.has(pack)) throw new Error(`${def.name}/${e.name}: unknown pack ${pack}`);
        buckets.get(pack).push({ doc, folder });
      }
    } else if (docType === "RollTable") {
      const folderNames = [...new Set(def.tables.map((e) => e.folder).filter(Boolean))];
      const folders = folderDocs(def.name, docType, folderNames);
      const folderIds = new Map(folders.map((f) => [f.path, f._id]));
      const docs = def.tables.map((e) => buildTable(def, e, folderIds));
      await compile(def.name, [...folders, ...docs]);
      manifestPacks.push({ def, docType, count: docs.length });
      folderPacks[def.manualeBase ? "base" : "regole"].push(def.name);
      console.log(`${def.name.padEnd(32)} ${String(docs.length).padStart(4)} ${docType}`);
    } else throw new Error(`${def.name}: unsupported type ${docType}`);
  }
  for (const [packName, entries] of buckets) {
    if (!entries.length) continue;
    const folderNames = [...new Set(entries.map((x) => x.folder))].sort((a, b) => a.localeCompare(b, "it"));
    const folders = folderDocs(packName, "Item", folderNames);
    const folderIds = new Map(folders.map((f) => [f.path, f._id]));
    entries.sort((a, b) => a.doc.name.localeCompare(b.doc.name, "it"));
    const docs = entries.map(({ doc, folder }, i) => ({ ...doc, folder: folderIds.get(folder), sort: (i + 1) * 100 }));
    await compile(packName, [...folders, ...docs]);
    manifestPacks.push({ def: { name: packName, label: CATEGORY_PACKS[packName] }, docType: "Item", count: docs.length });
    folderPacks[isBasePack(packName) ? "base" : "oggetti"].push(packName);
    console.log(`${packName.padEnd(32)} ${String(docs.length).padStart(4)} Item (${folders.length} cartelle)`);
  }

  const journal = buildJournals("cprx-regole");
  if (journal.docs.length) {
    await compile("cprx-regole", [...journal.folders, ...journal.docs]);
    manifestPacks.unshift({ def: { name: "cprx-regole", label: "Regole e Riferimenti" }, docType: "JournalEntry", count: journal.docs.length });
    folderPacks.regole.unshift("cprx-regole");
    console.log(`${"cprx-regole".padEnd(32)} ${String(journal.docs.length).padStart(4)} JournalEntry`);
  }

  const manifestFile = path.join(MODULE, "module.json");
  const manifest = readJSON(manifestFile);
  manifest.packs = manifestPacks.map(({ def, docType }) => ({
    name: def.name,
    label: def.label,
    type: docType,
    path: `packs/${def.name}`,
    system: SYSTEM_ID,
    banner: def.banner ?? `systems/${SYSTEM_ID}/images/compendium-banner.webp`,
    ownership: { PLAYER: def.gmOnly ? "NONE" : "OBSERVER", ASSISTANT: "OWNER" },
    flags: {},
  }));
  manifest.packFolders = Object.entries(PACK_FOLDERS)
    .filter(([k]) => folderPacks[k].length)
    .map(([k, f]) => ({ name: f.name, sorting: f.sorting, color: "#a3000a", packs: folderPacks[k] }));
  writeJSON(manifestFile, manifest);
  // Drop packs left over from earlier layouts.
  const keep = new Set(manifest.packs.map((p) => p.name));
  for (const d of fs.readdirSync(PACKS)) if (!keep.has(d)) fs.rmSync(path.join(PACKS, d), { recursive: true, force: true });
  for (const d of fs.readdirSync(BUILD)) if (!keep.has(d)) fs.rmSync(path.join(BUILD, d), { recursive: true, force: true });
  const total = manifestPacks.reduce((n, p) => n + p.count, 0);
  console.log(`Done: ${manifestPacks.length} packs, ${total} documents.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
