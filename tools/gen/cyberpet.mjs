// Genera src/packs/dlc-cyberpet.json (DLC "Il Tuo Nuovo Migliore Amico").
// I Cyberpet sono oggetti "gear" con il profilo da PNG nella descrizione (il modulo non contiene Actor).
// Il cyberware ristampato da Black Chrome va nei pack bc-*; qui solo quello di manuali che non sono fra i PDF.
import fs from "node:fs";
const OUT = new URL("../../src/packs/dlc-cyberpet.json", import.meta.url);
const STAT = ["INT", "RF", "DES", "TEC", "CAR", "VOL", "VEL", "FIS", "EMP"];
function block(p) {
  const st = STAT.map((k, i) => `<td>${p.stat[i]}</td>`).join("");
  const w = p.armi.map(([n, bc, cf, dmg, arm]) => `<tr><td>${n}</td><td>${bc}</td><td>${cf}</td><td>${dmg}</td><td>${arm}</td></tr>`).join("");
  return [
    `<p><strong>Costo:</strong> ${p.costo}. <strong>Stile di Vita richiesto:</strong> ${p.vita} (va pagato ogni mese, oltre al proprio; CPRED pag. 377). <strong>Slot cyberware liberi:</strong> ${p.slot}. <strong>Spazio nell'alloggio:</strong> ${p.letti}.</p>`,
    `<p>${p.intro}</p>`,
    `<h3>Profilo — ${p.livello}</h3>`,
    `<p><strong>PF</strong> ${p.pf} • <strong>Ferito Gravemente</strong> ${p.fg} • <strong>Tiro della Morte</strong> ${p.tdm}</p>`,
    `<table><tr>${STAT.map(k => `<th>${k}</th>`).join("")}</tr><tr>${st}</tr></table>`,
    `<table><tr><th>Attacco</th><th>BC</th><th>CF</th><th>Danno</th><th>Armatura (PA corpo/testa)</th></tr>${w}</table>`,
    `<p><strong>Basi d'Abilità:</strong> ${p.abilita}</p>`,
    `<p><strong>Cyberware di serie:</strong> ${p.cyber}</p>`,
    ...(p.capacita || []).map(c => `<p>${c}</p>`),
    `<p><em>BC = Base di Combattimento da sommare al d10 negli attacchi. Obbedisce solo se INT + Allevamento del padrone è almeno 10 e se è stato accudito; vedi il Journal delle regole del DLC.</em></p>`
  ].join("\n");
}
const PETS = [
  { name: "Datarabbit™", page: 4, price: 1000, costo: "1.000 E$ (Molto Oneroso)", vita: "Prepak Generico", slot: 2, letti: "nessun letto (Scagnozzo)", livello: "Scagnozzo",
    intro: "Coniglio corriere: l'occhio è un contenitore schermato contro gli EMP per chip con dati sensibili. Si lascia libero di nascondersi e si ritrova grazie al tracciatore integrato.",
    pf: 10, fg: 5, tdm: 5, stat: [2, 8, 8, 2, 2, 2, 10, 3, 2],
    armi: [["Denti", 8, 2, "2d6", "Subdermale PA 11"], ["Rissa", 8, 2, "1d6", "Subdermale PA 11"]],
    abilita: "Atletica 10 • Elusione 12 • Furtività 10 • Percezione 10 • Sensibilità 8 • Survivalismo 10 • Tempra 8",
    cyber: "Armatura Subdermale • Cyberdito Tracciatore modificato (innesto indipendente) • Cyberocchio modificato (+1 slot) con Schermatura per Cyberocchio e Scomparto Chipware" },
  { name: "Forever Turtle™", page: 5, price: 2000, costo: "2.000 E$ (Molto Oneroso)", vita: "Prepak di Qualità", slot: 2, letti: "nessun letto (Scagnozzo)", livello: "Scagnozzo Potenziato",
    intro: "Uno dei Cyberpet originali: ibrido di più specie di testuggine, reso longevo da una Nanomatrice di Risposta al Trauma.",
    pf: 15, fg: 7, tdm: 2, stat: [2, 2, 3, 2, 3, 4, 3, 2, 2],
    armi: [["Mascella da Combattimento", 8, 1, "4d6", "—"], ["Rissa", 5, 2, "1d6", "Guscio Rinforzato PA 11 (solo corpo)"]],
    abilita: "Armi da Mischia 8 • Atletica 5 • Elusione 12 • Furtività 10 • Percezione 10 • Rissa 5 • Sensibilità 8 • Survivalismo 10",
    cyber: "Guscio Rinforzato (Armatura Subdermale) • Mascella da Combattimento • Nanomatrice di Risposta al Trauma",
    capacita: ["<strong>Protezione:</strong> ritraendo testa e zampe nel guscio, il Guscio Rinforzato protegge anche la Testa, che non può più essere bersaglio di Colpi Mirati."] },
  { name: "Neon Newt™", page: 6, price: 2000, costo: "2.000 E$ (Molto Oneroso)", vita: "Prepak di Qualità", slot: 1, letti: "nessun letto (Scagnozzo)", livello: "Scagnozzo Potenziato",
    intro: "Salamandra dai colori neon con pelle acida, che sputa fiamme se strizzata o innervosita.",
    pf: 20, fg: 10, tdm: 3, stat: [1, 4, 5, 2, 3, 2, 5, 2, 2],
    armi: [["Soffio di Fuoco", 8, 2, "1d6", "—"], ["Secrezione Acida", 5, 2, "—", "—"]],
    abilita: "Armi da Mischia 7 • Armi Pesanti 7 • Atletica 5 • Contorsionismo 12 • Elusione 12 • Furtività 10 • Percezione 12 • Rissa 5 • Sensibilità 4 • Survivalismo 10",
    cyber: "nessuno",
    capacita: ["<strong>Secrezione Acida:</strong> se l'attacco riesce non fa danno, ma riduce di 1 il PA di tutte le armature indossate dal bersaglio.", "<strong>Soffio di Fuoco:</strong> funziona come un Lanciafiamme (CPRED pag. 348), ma non si può usare se è già stato usato nel Turno precedente del Newt."] },
  { name: "Obsidian Ocelot™", page: 7, price: 4000, costo: "4.000 E$ (Lussuoso)", vita: "Cibo Fresco", slot: 3, letti: "1 letto (Luogotenente)", livello: "Luogotenente Potenziato",
    intro: "Felino da compagnia per una clientela d'élite: ornamento di lusso e, se addestrato, killer silenzioso.",
    pf: 40, fg: 20, tdm: 5, stat: [3, 9, 8, 2, 2, 4, 8, 5, 2],
    armi: [["Mascella da Combattimento", 15, 1, "4d6", "Subdermale modificata PA 12"], ["Artigli Felini", 15, 2, "3d6", "Subdermale modificata PA 12"]],
    abilita: "Atletica 16 • Elusione 15 • Furtività 15 • Percezione 12 • Rissa 13 • Seguire Tracce 13 • Sensibilità 8 • Survivalismo 10 • Tattica 12 • Tempra 8",
    cyber: "Armatura Subdermale modificata (+1 PA) • Copertura Camaleonte • Mascella da Combattimento",
    capacita: ["<strong>Sensi da Combattimento:</strong> agisce come se avesse la Capacità Sensi da Combattimento di grado 5 (CPRED pag. 146)."] },
  { name: "Cyberbear™", page: 8, price: 20000, costo: "20.000 E$ (Superlussuoso)", vita: "Cibo Fresco ×2", slot: 3, letti: "2 letti (Mini-Boss)", livello: "Mini-Boss (linea Cyberpet+)",
    intro: "Orso potenziato fatto per una sola cosa: fare a pezzi la gente. Si dice che le procedure gli abbiano lasciato tumori al cervello che lo rendono feroce.",
    pf: 55, fg: 28, tdm: 10, stat: [3, 8, 8, 6, 5, 8, 6, 10, 5],
    armi: [["Artigli d'Orso", 16, 2, "3d6", "Subdermale modificata PA 13"], ["Mascella da Combattimento", 16, 1, "4d6", "Subdermale modificata PA 13"]],
    abilita: "Arti Marziali (Cyberbear) 10 • Armi da Mischia 16 • Atletica 14 • Concentrazione 10 • Elusione 10 • Furtività 10 • Percezione 11 • Persuasione 7 • Resistere a Tortura/Droghe 15 • Rissa 16 • Sensibilità 7 • Survivalismo 14",
    cyber: "Armatura Subdermale modificata (+2 PA, richiede FIS 10) • Collegamento Neurale con Alveolo e Antidolorifico • Laccio Osseo-Muscolare • Mascella da Combattimento",
    capacita: ["<strong>Arti Marziali (Cyberbear):</strong> stile innato, impossibile da imparare o imitare, con due Mosse Speciali.",
      "<strong>Recupero</strong> (se è prono): quando si Alza può fare una Risoluzione di Arti Marziali VD 13; se riesce, Alzarsi non gli costa l'Azione.",
      "<strong>Colpo a Tre Zampe</strong> (ha colpito lo stesso bersaglio con due Artigli in questo Turno, una volta per Turno): Risoluzione di Arti Marziali VD 15. Se riesce sceglie un effetto: iniziare o terminare una Lotta col bersaglio; un attacco extra con Artiglio o Mascella; una Ferita Critica casuale al Corpo (CPRED pag. 187); -4 al PA di tutte le armature del bersaglio. Se fallisce, il tumore gli infligge 5 danni diretti ai PF."] },
  { name: "Cyberboa™", page: 9, price: 4000, costo: "4.000 E$ (Lussuoso)", vita: "Cibo Fresco", slot: 3, letti: "1 letto (Luogotenente)", livello: "Luogotenente Potenziato (linea Cyberpet+)",
    intro: "Venduto come unità di ricerca e soccorso, in realtà unisce il DNA dei serpenti più pericolosi.",
    pf: 40, fg: 20, tdm: 7, stat: [3, 5, 9, 3, 4, 4, 4, 7, 1],
    armi: [["Zanne Vampiriche modificate (Aerodermica)", 15, 2, "1d6", "Subdermale modificata PA 12"], ["Rissa", 16, 2, "3d6", "Subdermale modificata PA 12"]],
    abilita: "Armi da Mischia 15 • Atletica 11 • Contorsionismo 11 • Elusione 14 • Furtività 13 • Percezione 10 • Rissa 16 • Seguire Tracce 10 • Sensibilità 4 • Survivalismo 12 • Tempra 8",
    cyber: "Armatura Subdermale modificata (+1 PA) • Collegamento Neurale con Alveolo e Antidolorifico • Flashbulb modificato (innesto “terzo occhio”) • Zanne Vampiriche modificate (Aerodermica)",
    capacita: ["<strong>Zanne Vampiriche Aerodermiche:</strong> quando colpisce con le Zanne, anche senza fare danno, inietta una dose della sostanza caricata. Il serbatoio in bocca contiene fino a 5 dosi di una sola Biotossina, Veleno o Droga di Strada."] },
  { name: "Cyberrat™", page: 10, price: 1000, costo: "1.000 E$ (Molto Oneroso)", vita: "Prepak di Qualità", slot: 2, letti: "nessun letto (Scagnozzo)", livello: "Scagnozzo (linea Cyberpet+)",
    intro: "Ratto velenoso bioingegnerizzato per lo spionaggio corporativo, con cyberware di sorveglianza e Skin Weave.",
    pf: 10, fg: 5, tdm: 5, stat: [3, 6, 8, 3, 2, 4, 9, 3, 2],
    armi: [["Zanne/Artigli Avvelenati", 12, 2, "1d6", "Skin Weave PA 7"], ["Rissa", 5, 2, "1d6", "Skin Weave PA 7"]],
    abilita: "Armi da Mischia 12 • Atletica 10 • Concentrazione 8 • Elusione 12 • Furtività 15 • Percezione 10 • Rissa 5 • Sensibilità 8 • Survivalismo 10 • Tempra 6",
    cyber: "Collegamento Neurale con Alveolo e Chip di Memoria • Cyberocchio con MicroVideo • Skin Weave • Sistema Cyberudito con Registratore Audio",
    capacita: ["<strong>Zanne/Artigli Avvelenati:</strong> quando colpisce, anche senza fare danno, il bersaglio deve superare una Prova di Resistere a Tortura/Droghe VD 13 o subire 1d6 danni diretti ai PF.", "La Base di Rissa inferiore alla DES è voluta: rappresenta le dimensioni ridotte."] },
  { name: "Cyberwolf™", page: 11, price: 4000, costo: "4.000 E$ (Lussuoso)", vita: "Prepak di Qualità", slot: 3, letti: "1 letto (Luogotenente)", livello: "Luogotenente Potenziato (linea Cyberpet+)",
    intro: "Predatore da branco potenziato per la sicurezza, con mascelle idrauliche. Viene fornito con una Corazza Leggera su misura.",
    pf: 40, fg: 20, tdm: 5, stat: [3, 7, 8, 2, 2, 4, 7, 5, 2],
    armi: [["Mascella da Combattimento modificata", 12, 1, "4d6 (+1d6 contro chi trattiene in Lotta)", "—"], ["Artigli", 12, 2, "2d6", "Corazza Leggera PA 11"]],
    abilita: "Armi da Mischia 12 • Atletica 13 • Concentrazione 6 • Elusione 13 • Furtività 10 • Percezione 10 • Rissa 14 • Seguire Tracce 16 • Sensibilità 8 • Survivalismo 12 • Tattica 14 • Tempra 8",
    cyber: "Cyberocchio con Chyron e Mirino • Mascella da Combattimento modificata (+1d6 danni contro un bersaglio che trattiene in Lotta) • Sistema Cyberudito con Agent Interno",
    capacita: ["<strong>Sensi da Combattimento di branco:</strong> entro 20 m da un altro membro del branco agisce come se avesse la Capacità Sensi da Combattimento di grado 5 (CPRED pag. 146)."] }
];
const items = PETS.map(p => ({ name: p.name, type: "gear", page: p.page, price: p.price, brand: "Biotechnica", folder: "Cyberpet", desc: block(p) }));
items.push(
  { name: "Copertura Camaleonte", type: "cyberware", page: 12, price: 1000, folder: "Cyberware",
    desc: "Impianto esterno che richiede una Conversione Corporea Completa.\n\nDopo 1 minuto (20 Round) da fermo, il Personaggio può attivare senza Azioni un occultamento visivo totale, anche a Bassa Luminosità/Infrarosso/UV, a meno che chi lo cerca superi una Prova di Percezione VD 17. Si disattiva se si muove di più di 2 m (1 quadretto) in un Round.\n\nUna seconda installazione porta il tempo di attivazione a 10 Round, una terza a 3 Round; oltre non ha effetto.\n\nRistampato nel DLC da un altro supplemento.",
    system: { type: "cyberwareExternal", installLocation: "hospital", humanityLoss: { static: 7, roll: "2d6" }, size: 1 } },
  { name: "Mascella da Combattimento", base: "dlc_exotics-of-2045/Combat Jaw", page: 12, price: 500, folder: "Cyberware",
    desc: "Impianto esterno, occupa 2 slot. Sostituisce la mascella con una idraulica più grossa, con due file di denti rinforzati: conta come Arma da Mischia Molto Pesante.\n\nRistampata nel DLC da Interface RED." },
  { name: "Scomparto Chipware", base: "dlc_micro-chrome/Chipware Compartment", page: 12, price: 100, folder: "Cyberware",
    desc: "Opzione Cyberocchio, occupa 3 slot. Nasconde fino a quattro chipware senza bisogno di tiri; per recuperarli si ruota il bulbo nell'orbita con un'Azione.\n\nRistampato nel DLC da Micro Chrome." }
);
const pack = { label: "Il Tuo Nuovo Migliore Amico (Cyberpet)", group: "dlc", book: "DLC Il Tuo Nuovo Migliore Amico", items };
fs.writeFileSync(OUT, JSON.stringify(pack, null, 2) + "\n");
console.log(items.length, "oggetti");
