// Genera src/packs/dlc-cocktail.json (DLC "Preparare Cocktail — Cambiare Vite"): tecnologia nuova e Drinkizionario.
import fs from "node:fs";
const OUT = new URL("../../src/packs/dlc-cocktail.json", import.meta.url);
const items = [
  { name: "Bioscultura Estrema", type: "cyberware", page: 15, price: 5000, folder: "Cyberware e Procedure",
    desc: "Procedura che trasforma il paziente nella copia più fedele possibile di un animale. Perdita d'Umanità 8d6 (in scheda la media, 28).\n\nPochi Meditech la eseguono: richiede una Prova di Chirurgia VD 21 e materiali per 1.000 E$. A scelta del GM il paziente subisce penalità o non può più compiere azioni che richiedono anatomia umana (per esempio senza pollici opponibili). Spesso viene abbinata a un Chip Comportamento Animale.",
    system: { type: "cyberwareExternal", installLocation: "hospital", humanityLoss: { static: 28, roll: "8d6" }, size: 0 } },
  { name: "Chip Comportamento Animale", base: "core_cyberware/Pain Editor", effects: [], page: 15, price: 1000, folder: "Cyberware e Procedure",
    desc: "Chipware basato su una specie animale: spinge l'utente a imitarne inconsciamente il comportamento il più spesso possibile, senza impedirgli di parlare o agire da umano.\n\nInstallato in un Alveolo dà +4 alle Prove di Recitare per imitare l'animale scelto (bonus non automatico). Per il corpo serve una Bioscultura Estrema.",
    system: { humanityLoss: { static: 14, roll: "4d6" } } },
  { name: "Disturbatore di Segnale", base: "core_cyberware/Internal Agent", effects: [], page: 15, price: 500, folder: "Cyberware e Procedure",
    desc: "Opzione Cyberudito (anche in versione “orecchie da gatto” a scomparsa). Proietta un campo di disturbo di 6 m di lato (3 caselle) centrato sul Personaggio: chiunque vi si trovi, lui compreso, deve usare un'Azione e superare una Prova di Elettronica e Sicurezza VD 13 per inviare o ricevere segnali wireless. Attivarlo o spegnerlo non richiede Azioni.\n\nIl manuale lo indica come Premium nonostante il costo di 500 E$.",
    system: { installLocation: "clinic", humanityLoss: { static: 3, roll: "1d6" } } },
  { name: "Drink Master 5000", type: "gear", page: 15, price: 5000, brand: "Hammered Industries", folder: "Bar",
    desc: "Unità di mixologia industriale grande come un armadietto (copertura da 30 PF): miscela, shakera, aggiunge ghiaccio e simula l'invecchiamento secondo la programmazione di un barista.\n\nUsa cinque additivi: Adelhyde (dolce), Delta in Polvere (amaro), Estratto Bronson (aspro), Flanergide (speziato) e Karmotrine (simil-alcol). Una bombola contiene circa cento unità di un additivo e sostituirla costa 100 E$.\n\nIl modello compatto Drink Master 3000 è in Black Chrome." },
  { name: "Bombola di Additivo per Drink Master", type: "gear", page: 15, price: 100, brand: "Hammered Industries", folder: "Bar",
    desc: "Ricarica da circa cento unità di uno dei cinque additivi del Drink Master 5000 (Adelhyde, Delta in Polvere, Estratto Bronson, Flanergide o Karmotrine)." },
  { name: "Dynalar Cybermano Professionale", type: "cyberware", page: 15, price: 100, brand: "Dynalar", folder: "Cyberware e Procedure",
    desc: "Opzione Cyberbraccio: cybermano standard con interfaccia wireless che permette di digitare e controllare i dispositivi compatibili senza toccarli (serve comunque averli a portata di mano), fino al 50% più veloce. Installabile come unico cyberware in un braccio organico.",
    system: { type: "cyberArm", installLocation: "clinic", humanityLoss: { static: 3, roll: "1d6" }, size: 1 } },
  { name: "Hammered Industries Cyberfegato", type: "cyberware", page: 16, price: 100, brand: "Hammered Industries", folder: "Cyberware e Procedure",
    desc: "Impianto interno che potenzia il fegato: +6 alle Prove di Resistere a Tortura/Droghe contro gli effetti dell'alcol o di sostanze simili come la karmotrine (bonus non automatico). Nessun aiuto contro l'Effetto Secondario delle droghe di strada. Più installazioni non si sommano, e il bonus non si cumula con altri bonus a Resistere a Tortura/Droghe (per esempio un Filtro Antitossine).",
    system: { type: "cyberwareInternal", installLocation: "hospital", humanityLoss: { static: 2, roll: "ceil(1d6/2)" }, size: 1 } },
  { name: "Rocklin Augmentics Mano-Pistola MIRD113", base: "core_cyberware/Popup Ranged Weapon", page: 16, price: 500, brand: "Rocklin Augmentics", folder: "Cyberware e Procedure",
    desc: "Opzione Cyberbraccio: le dita diventano una Pistola Media Insolita da cinque colpi (uno per dito). Nonostante sia Insolita può usare munizioni diverse dalle Base. Installabile come unico cyberware in un braccio organico.",
    system: { humanityLoss: { static: 7, roll: "2d6" }, magazine: { max: 5 } } },
  { name: "Shining Finger", base: "black-chrome_upgrades/4Tify", page: 16, price: 50, folder: "App",
    desc: "App porno a pagamento mensile (50 E$ al mese), compatibile con schermi, visori Virtuality e impianti come Mr. Studd o Midnight Lady." },
  { name: "VIC Disturbatore", base: "core_cyberware/Internal Agent", effects: [], page: 16, price: 100, folder: "Cyberware e Procedure",
    desc: "Opzione Cyberocchio, occupa 2 slot, non va installata in coppia. Dà +2 alle Prove di Furtività per sfuggire ai sensori ottici digitali, telecamere e cyberocchi compresi (non a chi guarda con un occhio organico). Bonus non automatico.",
    system: { type: "cyberEye", installLocation: "clinic", humanityLoss: { static: 7, roll: "2d6" }, size: 2 } }
];
// [nome, prezzo, pagina, note di gusto, formula]
const DRINKS = [
  ["Bad Touch", 20, 16, "Acido, Elegante, Vintage", "2 Delta in Polvere, 2 Estratto Bronson, 2 Flanergide, 4 Karmotrine. On the rocks. Mixed."],
  ["Birra", 10, 16, "Frizzante, Classico, Vintage", "1 Adelhyde, 1 Delta in Polvere, 2 Estratto Bronson, 2 Flanergide, 4 Karmotrine. Mixed."],
  ["Bleeding Jane", 10, 17, "Speziato, Classico, Per Smaltire la Sbornia", "3 Delta in Polvere, 1 Estratto Bronson, 3 Flanergide. Blended."],
  ["Bloom Light", 10, 17, "Speziato, Promo, Insipido", "4 Adelhyde, 1 Delta in Polvere, 2 Flanergide, 3 Karmotrine. Invecchiato. On the rocks. Mixed."],
  ["Blue Fairy", 10, 17, "Dolce, Per Ragazze, Analcolico", "4 Adelhyde, 1 Flanergide, Karmotrine opzionale. Invecchiato. Mixed."],
  ["Brandtini", 20, 17, "Dolce, Classico, Vivace", "6 Adelhyde, 3 Delta in Polvere, 1 Karmotrine. Invecchiato. Mixed."],
  ["Cobalt Velvet", 50, 17, "Frizzante, Elegante, Bruciato", "2 Adelhyde, 3 Flanergide, 5 Karmotrine. On the rocks. Mixed."],
  ["Crevice Spike", 5, 17, "Acido, Da Uomo, Per Smaltire la Sbornia", "2 Delta in Polvere, 4 Flanergide, Karmotrine opzionale. Blended."],
  ["Flaming Moai", 5, 17, "Acido, Elegante", "1 Adelhyde, 1 Estratto Bronson, 2 Delta in Polvere, 3 Flanergide, 5 Karmotrine. Mixed."],
  ["Fluffy Dream", 10, 17, "Acido, Per Ragazze, Analcolico", "3 Adelhyde, 3 Delta in Polvere, Karmotrine opzionale. Invecchiato. Mixed."],
  ["Fringe Weaver", 20, 17, "Frizzante, Elegante, Forte", "1 Adelhyde, 9 Karmotrine. Invecchiato. Mixed."],
  ["Frothy Water", 5, 17, "Frizzante, Classico, Insipido", "1 Adelhyde, 1 Delta in Polvere, 1 Estratto Bronson, 1 Flanergide. Invecchiato. Mixed."],
  ["Grizzly Temple", 10, 17, "Amaro, Promo, Insipido", "3 Adelhyde, 3 Delta in Polvere, 3 Estratto Bronson, 1 Karmotrine. Blended."],
  ["Gut Punch", 5, 17, "Amaro, Da Uomo, Forte", "5 Estratto Bronson, 1 Flanergide, Karmotrine opzionale. Invecchiato. Mixed."],
  ["Marsblast", 10, 17, "Speziato, Da Uomo, Forte", "1 Delta in Polvere, 6 Estratto Bronson, 4 Flanergide, 2 Karmotrine. Blended."],
  ["Mercuryblast", 20, 17, "Acido, Elegante, Bruciato", "1 Adelhyde, 3 Delta in Polvere, 1 Estratto Bronson, 3 Flanergide, 2 Karmotrine. On the rocks. Blended."],
  ["Moonblast", 10, 18, "Dolce, Per Ragazze, Vivace", "6 Adelhyde, 1 Delta in Polvere, 1 Flanergide, 2 Karmotrine. On the rocks. Blended."],
  ["Piano Man", 50, 18, "Acido, Promo, Forte", "2 Adelhyde, 5 Delta in Polvere, 3 Estratto Bronson, 5 Flanergide, 3 Karmotrine. On the rocks. Mixed."],
  ["Piano Woman", 50, 18, "Dolce, Promo, Vivace", "5 Adelhyde, 2 Delta in Polvere, 5 Estratto Bronson, 3 Flanergide, 3 Karmotrine. Invecchiato. Mixed."],
  ["Pile Driver", 5, 18, "Amaro, Da Uomo, Bruciato", "3 Estratto Bronson, 3 Flanergide, 4 Karmotrine. Mixed."],
  ["Smash", 10, 18, "Forte, Bruciato, Vivace", "2 Adelhyde, 2 Delta in Polvere, 1 Estratto Bronson, 5 Karmotrine. Blended."],
  ["Sparkle Star", 5, 18, "Dolce, Per Ragazze, Vivace", "2 Adelhyde, 1 Delta in Polvere, Karmotrine opzionale. Invecchiato. Mixed."],
  ["Sugar Rush", 5, 18, "Dolce, Per Ragazze, Vivace", "2 Adelhyde, 1 Delta in Polvere, Karmotrine opzionale. Mixed."],
  ["Sunshine Cloud", 5, 18, "Amaro, Per Ragazze, Analcolico", "2 Adelhyde, 2 Estratto Bronson, Karmotrine opzionale. On the rocks. Blended."],
  ["Suplex", 5, 18, "Amaro, Da Uomo, Bruciato", "4 Estratto Bronson, 3 Flanergide, 3 Karmotrine. On the rocks. Mixed."],
  ["Zen Star", 10, 18, "Acido, Promo, Insipido", "4 Adelhyde, 4 Estratto Bronson, 4 Delta in Polvere, 4 Flanergide, 4 Karmotrine. On the rocks. Mixed."]
];
for (const [name, price, page, gusto, formula] of DRINKS)
  items.push({ name: `Cocktail: ${name}`, type: "gear", page, price, folder: "Drinkizionario",
    desc: `<p><strong>Gusto:</strong> ${gusto}.</p><p><strong>Formula (Drink Master 5000):</strong> ${formula}</p><p>Regole sull'ubriachezza: vedi il Journal del DLC.</p>` });
const pack = { label: "Preparare Cocktail — Cambiare Vite", group: "dlc", book: "DLC Preparare Cocktail — Cambiare Vite", items };
fs.writeFileSync(OUT, JSON.stringify(pack, null, 2) + "\n");
console.log(items.length, "oggetti");
