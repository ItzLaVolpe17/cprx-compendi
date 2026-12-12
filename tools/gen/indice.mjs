// Generates src/journal/00-indice: one table that says, for every manual, how many items it
// has in each category compendium and which journal and tables cover its rules.
// Reads the last build (tools/build/cprx-*), so run: node tools/build.mjs, then this, then build again.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CATEGORY_PACKS } from "../categories.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const BUILD = path.join(ROOT, "tools/build");
const OUT = path.join(ROOT, "src/journal/00-indice");

// Manual -> [journal entries, table folders]. Keys match system.source.book of the items.
const RULES = {
  "Manuale Base": ["Regole Base (6 voci)", "Ferite Critiche (Tabelle (Manuale Base))"],
  "Black Chrome": ["Black Chrome: Regole", ""],
  "Danger Gal Dossier": ["Danger Gal Dossier: Creare i PNG (solo GM)", ""],
  "Interface RED vol. 1": ["Interface RED vol. 1: Regole; Elflines Online", ""],
  "Tales of the RED: Storie di Strada": ["Tales of the RED: Difese e Materiale Riutilizzabile", "Tales of the RED"],
  "Elflines Online the TCG": ["DLC: Elflines Online the TCG", "Elflines Online"],
  "DLC Tutto sugli Agent": ["DLC: Tutto sugli Agent (Hackerare un Agent)", ""],
  "DLC I 12 Giorni di Attrezzatale": ["", ""],
  "DLC Preparare Cocktail — Cambiare Vite": ["DLC: Preparare Cocktail — Cambiare Vite (Ubriachezza)", ""],
  "DLC Conapt Corporativi e Monolocali": ["DLC: Conapt Corporativi e Monolocali", "Conapt e Monolocali"],
  "DLC Il Tuo Nuovo Migliore Amico": ["DLC: Il Tuo Nuovo Migliore Amico (Cyberpet)", ""],
  "DLC In Silenzio": ["DLC: In Silenzio (Colpi di Fortuna e Netrunning Furtivo)", ""],
  "DLC Meteo di Night City": ["DLC: Meteo di Night City", "Meteo di Night City"],
  "DLC Mezzanotte con The Upload": ["DLC: Mezzanotte con The Upload (Cyberdeck e Hardware)", ""],
  "DLC I 12 Giorni di Rossonatale": ["", ""],
  "DLC 12 Giorni di San Valentino": ["", ""],
  "DLC Toggle's Temple": ["DLC: Toggle's Temple", "Generatore di Armi (Toggle's Temple)"],
  "DLC Tutti in Sella!": ["DLC: Tutti in Sella! (Biciclette, Roller e Skateboard)", ""],
  "Cyberpunk: Edgerunners Mission Kit (Regolamento)": ["Cyberpunk: Edgerunners Mission Kit (2070 in RED, Hacking Rapido, Umanità, Night City)", ""],
  "DLC I 12 Giorni di Veiconatale": ["DLC: I Dodici Giorni di Veiconatale", ""],
  "DLC Black Chrome+": ["Black Chrome: Regole (pagina Black Chrome+)", ""],
  "DLC La Temibile Punkorazzata": ["DLC: La Temibile Punkorazzata", "La Temibile Punkorazzata"],
  "DLC Stickball": ["DLC: Stickball", "Stickball"],
  "DLC Inseguendo il Bianconiglio": ["DLC: Inseguendo il Bianconiglio (Roller Derby)", ""],
  "DLC Hope Reborn+": ["", ""],
  "DLC Segotari Power (solo inglese)": ["DLC: Segotari Power (solo inglese)", ""],
  "DLC Invented Tech Upgrades (solo inglese)": ["DLC: Invented Tech Upgrades (solo inglese)", ""],
  "DLC Cyberware Enhancements (solo inglese)": ["DLC: Cyberware Enhancements (solo inglese)", ""],
  "DLC Elflines Online: Magic Returns (solo inglese)": ["Elflines Online (pagina Magic Returns)", "Elflines Online"],
};
// Manuals with rules or tables only, no items.
const RULES_ONLY = [
  ["DLC All'Inseguimento", "DLC: All'Inseguimento", ""],
  ["DLC Quando la tua Roba si Rompe", "DLC: Quando la tua Roba si Rompe", "Quando la tua Roba si Rompe"],
  ["DLC Non c'è Posto Come Casa", "DLC: Non c'è Posto Come Casa (le migliorie del QG si pagano in PMQG, sono in tabella nel journal)", ""],
  ["DLC Qualcuno ha Detto Omicidio?", "DLC: Qualcuno ha Detto Omicidio? (Sistema d'Indagine)", ""],
  ["DLC Rocker Index", "DLC: Rocker Index", "Rocker Index"],
  ["DLC Ascoltate! Parla JonJonTheWise", "DLC: Ascoltate! Parla JonJonTheWise (solo GM)", "Ascoltate! Parla JonJonTheWise"],
  ["DLC Aprite le Orecchie! Parla Rob Mulligan", "DLC: Aprite le Orecchie! Parla Rob Mulligan (solo GM)", "Generatore di Campagne Rapide (Rob Mulligan)"],
  ["Manuale dell'Edgerunner (Mission Kit)", "Cyberpunk: Edgerunners Mission Kit (2070 in RED, Hacking Rapido, Umanità, Night City): quartieri, fazioni, gergo", ""],
  ["Elflines Online EP1 e Guida di Daeric", "Elflines Online (Interface RED, EP1, Guida di Daeric)", "Elflines Online"],
  ["FAQ Ufficiali v1.3", "FAQ Ufficiali (v1.3)", ""],
  ["DLC Recuperi a Night City", "DLC: Recuperi a Night City", "Recuperi a Night City"],
  ["DLC Achievement e Loot Box", "DLC: Achievement e Loot Box", "Achievement e Loot Box"],
  ["DLC Appuntamenti Digitali sul Filo del Rasoio", "DLC: Appuntamenti Digitali sul Filo del Rasoio", "Appuntamenti Digitali"],
  ["DLC Robe a Caso", "DLC: Robe a Caso", "Robe a Caso"],
  ["DLC Night City Hook Book (solo inglese)", "DLC: Night City Hook Book (solo GM)", "Night City Hook Book"],
  ["DLC Screamsheet Generator (solo inglese)", "DLC: Screamsheet Generator (solo GM)", "Screamsheet Generator"],
  ["DLC Single Player Mode+ (solo inglese)", "", "Single Player Mode+"],
  ["DLC Weapon Rebalance (solo inglese)", "Errata già applicate alle armi (Arasaka WAA Bullpup, ARS-5, M-02, Pistola Multiproiettile, Militech Crusher, Tearjerker, Microcutie)", ""],
];
const NOT_INCLUDED = [
  ["Edgerunners Mission Kit: testo della missione La Giacca e PNG", "avventura; armi e cyberware sono quelli del Regolamento"],
  ["Angeli all'Inferno", "avventura: niente oggetti né regole nuove"],
  ["DLC 100 Loghi", "solo immagini di loghi, non contenute nel PDF"],
  ["All About Agents, Listen Up (PDF inglesi)", "stessi contenuti dei DLC italiani"],
  ["Hope Reborn+: biografie dei PNG, luoghi e segnalini", "materiale della campagna; inclusi solo i due oggetti"],
  ["Elflines Online: Magic Returns, bestiario dei Miasmelfi", "schede di PNG"],
  ["Tales of the RED: statistiche delle difese (pag. 174) e dei droni delle missioni", "la policy di R. Talsorian Games vieta le schede complete di difese, PNG e mostri: ci sono gli oggetti senza statistiche e la guida per aggiungerle"],
  ["DLC Night Market Index", "solo un indice degli oggetti già usciti, usato per controllare le fonti"],
  ["DLC Everyday Items (novembre 2026)", "si scarica solo con account e checkout su talsorianstore.com: da aggiungere quando c'è il PDF"],
];

const counts = {}; // book -> label -> n
for (const [pack, label] of Object.entries(CATEGORY_PACKS)) {
  const dir = path.join(BUILD, pack);
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir)) {
    const d = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    if (!d._key?.startsWith("!items!")) continue;
    const book = d.system?.source?.book || "?";
    counts[book] ??= {};
    counts[book][label] = (counts[book][label] ?? 0) + 1;
  }
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const books = Object.keys(counts).sort((a, b) => a.localeCompare(b, "it"));
const rows = books.map((b) => {
  const c = counts[b];
  const total = Object.values(c).reduce((x, y) => x + y, 0);
  const where = Object.entries(c).map(([l, n]) => `${esc(l)} ${n}`).join(", ");
  const [j, t] = RULES[b] ?? ["", ""];
  return `<tr><td>${esc(b)}</td><td>${total}</td><td>${where}</td><td>${esc(j || "—")}</td><td>${esc(t || "—")}</td></tr>`;
});
const total = books.reduce((n, b) => n + Object.values(counts[b]).reduce((x, y) => x + y, 0), 0);

const html = `<h1>Indice dei Manuali</h1>
<p>Dove trovare il contenuto di ogni manuale. Gli oggetti sono divisi per categoria; il manuale e la pagina da cui viene ogni oggetto sono scritti nell'intestazione della sua scheda. In tutto ${total} oggetti.</p>
<h2>Manuali con oggetti</h2>
<table>
<tr><th>Manuale</th><th>Oggetti</th><th>In quali compendi</th><th>Regole (Journal)</th><th>Tabelle Casuali</th></tr>
${rows.join("\n")}
</table>
<h2>Manuali con sole regole o tabelle</h2>
<table>
<tr><th>Manuale</th><th>Regole (Journal)</th><th>Tabelle Casuali</th></tr>
${RULES_ONLY.map(([m, j, t]) => `<tr><td>${esc(m)}</td><td>${esc(j)}</td><td>${esc(t || "—")}</td></tr>`).join("\n")}
</table>
<h2>Non inclusi</h2>
<ul>
${NOT_INCLUDED.map(([m, why]) => `<li><strong>${esc(m)}</strong>: ${esc(why)}.</li>`).join("\n")}
</ul>
<p>Gli oggetti del Manuale Base sono la traduzione di quelli del sistema, con le stesse statistiche ed effetti, nei compendi della cartella "Compendi Extra: Manuale Base".</p>
<p>I DLC indicati come "solo inglese" esistono solo in inglese: qui sono riassunti in italiano.</p>
<h2>Note legali</h2>
<p>Contenuto non ufficiale e gratuito: riassunti con il numero di pagina e statistiche degli oggetti, come permesso per i VTT dalla Homebrew Content Policy di R. Talsorian Games. Non sostituisce i manuali. Le statistiche complete di difese, PNG e mostri non sono incluse; per le difese di Tales of the RED il Journal "Tales of the RED: Difese e Materiale Riutilizzabile" spiega come aggiungerle dal proprio manuale.</p>
<p><em>Compendi Extra is unofficial content provided under the Homebrew Content Policy of R. Talsorian Games and is not approved or endorsed by RTG. This content references materials that are the property of R. Talsorian Games and its licensees.</em></p>
<p><em>This is an unofficial fan work and is not approved/endorsed by CD PROJEKT RED.</em></p>
`;
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, "_entry.json"), JSON.stringify({ name: "Indice dei Manuali" }, null, 1) + "\n");
fs.writeFileSync(path.join(OUT, "01-indice.html"), html);
console.log(`indice: ${books.length} manuali con oggetti, ${total} oggetti`);
