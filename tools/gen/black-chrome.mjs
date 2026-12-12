// Generates src/packs/bc-*.json: Black Chrome in Italian, built on the system's black-chrome_* documents.
// Run from the module root: node tools/gen/black-chrome.mjs
// Names and pages follow the Italian edition (lists at pag. 157-168); stats come from the system documents.
// Every base keeps its active effects (keepEffects), since the system's Black Chrome effects are the item's rules.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const CACHE = path.join(ROOT, "tools/.cache/sysjson");
const BOOK = "Black Chrome";

function sysDoc(pack, name) {
  const dir = path.join(CACHE, pack);
  for (const f of fs.readdirSync(dir)) {
    const j = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    if (j.name === name) return j;
  }
  throw new Error(`missing ${pack}/${name}`);
}

// [pack, system name, italian name, page, folder, description, extra]
// extra: { price } when the Italian edition differs from the system.
const W = "black-chrome_weapons", A = "black-chrome_ammo", R = "black-chrome_armor", C = "black-chrome_clothing",
  Y = "black-chrome_cyberware", G = "black-chrome_gear", U = "black-chrome_upgrades", V = "black-chrome_vehicles";

const ARMI = [
  // Esplosivi
  [W, "TR-4 Detonator Fluid", "Fluido Detonatore TR-4", 90, "Esplosivi", "Esplosivo da versare nel serbatoio di un veicolo: 6d6 Perforante che colpisce automaticamente un Punto Debole del veicolo, ignorando l'armatura."],
  [A, "Grenade (Arachnid)", "Granata Arachnid", 86, "Esplosivi", "Ricopre il bersaglio di una ragnatela collosa che lo immobilizza. Per liberarlo bisogna distruggerla o strapparla con una Prova di Rissa VD 15 (chiunque sia in mischia)."],
  [A, "Grenade (Shuriken Tornado)", "Granata Shuriken Tornado", 87, "Esplosivi", "Esplosione di shuriken: 6d6 Perforante, danno tirato separatamente per ogni bersaglio; può causare una doppia Ferita Critica."],
  [A, "Grenade (KTech Security)", "Granata di Sicurezza KTech", 89, "Esplosivi", "Granata Perforante da 5d6 che non danneggia le Coperture."],
  [W, "GunMart Door Cracker", "GunMart Door Cracker", 87, "Esplosivi", "Carica economica da posizionare: 6d6, danneggia solo ciò a cui è attaccata."],
  [W, "KillChip 100 Micro-Bomb", "Micro-bomba KillChip 100", 88, "Esplosivi", "Sembra un chip di memoria; inserita in un Alveolo esplode: 6d6 direttamente ai PF e Commozione Cerebrale."],
  [W, "Micro Hydrogen Combustor", "Micro Combustore a Idrogeno", 88, "Esplosivi", "Esplode dopo essere stato immerso in un liquido: 6d6 Perforante e una grande cortina fumogena."],
  [W, "OUTLet Explosive", "OUTLet", 89, "Esplosivi", "Esplosivo da posizionare che sembra un adattatore di corrente: 6d6 Perforante."],
  // Mischia
  [W, "Arasaka Weeping Reaver Katana", "Arasaka Weeping Reaver Katana", 91, "Armi da Mischia", "Arma da Mischia Molto Pesante Insolita di Qualità Eccellente, a due mani (4d6). Contiene tre dosi di fluido per la lama: Arasaka Fire (incendia), Arasaka Acid (ablazione) e Arasaka Wound Salt (seconda Ferita Critica)."],
  [A, "Arasaka Acid", "Arasaka Acid", 91, "Armi da Mischia", "Fluido solo per la Weeping Reaver: migliora l'ablazione dell'armatura (Perforante)."],
  [A, "Arasaka Fire", "Arasaka Fire", 91, "Armi da Mischia", "Fluido solo per la Weeping Reaver: incendia il bersaglio. Effetti multipli non si sommano."],
  [A, "Arasaka Wound Salt", "Arasaka Wound Salt", 91, "Armi da Mischia", "Fluido solo per la Weeping Reaver: può causare una seconda Ferita Critica, senza danno aggiuntivo."],
  [W, "Faisal's Magna Knuckles", "Faisal's Magna Knuckles", 96, "Armi da Mischia", "Arma da Mischia Media Insolita a una mano (2d6), a batteria. Se colpisce due volte lo stesso bersaglio può disattivarne il cyberware con un effetto EMP."],
  [W, "Kendachi Mono-Guard", "Kendachi Mono-Guard", 96, "Armi da Mischia", "Monofilamento: Arma da Mischia Pesante Insolita a una mano (3d6), occultabile. Può causare una doppia Ferita Critica."],
  [W, "Kendachi Mono-Katana", "Kendachi Mono-Katana", 92, "Armi da Mischia", "Arma da Mischia Molto Pesante Insolita a due mani (4d6). Nelle mani giuste ignora le armature con PA 7 o meno."],
  [W, "Kendachi Mono-Wakizashi", "Kendachi Mono-Wakizashi", 93, "Armi da Mischia", "Arma da Mischia Pesante Insolita a una mano (3d6). Nelle mani giuste ignora le armature con PA 7 o meno."],
  [W, "Solo Wolf and Bot Mono-Katana", "Mono-Katana \"Solo Wolf e Bot\"", 92, "Armi da Mischia", "Imitazione economica: Arma da Mischia Molto Pesante Insolita di Qualità Scadente. Non è una vera Mono-Katana; per accorgersene serve Percezione o Tecnologia delle Armi VD 13."],
  [W, "Pursuit Security Bouncer", "Pursuit Security Bouncer", 97, "Armi da Mischia", "Guanto a batteria che combina Storditore e Microwaver."],
  [W, "Rostović Kleaver", "Rostović Kleaver", 94, "Armi da Mischia", "Arma da Mischia Molto Pesante Insolita a due mani (4d6); serve FIS 11+. Con la batteria inserita il danno sale a 5d6, incendia i bersagli e ignora le armature con PA 11 o meno."],
  [W, "SlamDance FangFist", "SlamDance FangFist", 98, "Armi da Mischia", "Guanto con lama retrattile: Arma da Mischia Media Insolita di Qualità Eccellente. Nel Turno in cui la lama esce agisce come un'Arma da Mischia Molto Pesante."],
  [W, "SlamDance Tasmanskiy Klô", "SlamDance Tasmanskiy Klô", 99, "Armi da Mischia", "Grandi lame retrattili in un Guanto da Battaglia con 1 Slot libero: Arma da Mischia Molto Pesante Insolita di Qualità Eccellente. Usata per minacciare dà +2 alle Prove di Interrogatorio."],
  [W, "White Hornet Tanto", "White Hornet Tanto", 93, "Armi da Mischia", "Arma da Mischia Media Insolita a una mano (2d6), occultabile. Può stordire invece di uccidere."],
  [W, "Zhirafa Rhinocefist", "Zhirafa Rhinocefist", 95, "Armi da Mischia", "Guanto da demolizione corazzato dalla mano alla spalla; richiede Connettore d'Interfaccia. Porta il danno da Rissa a 4d6 oppure funziona come Arma da Mischia Molto Pesante di Qualità Eccellente."],
  // Lancio
  [W, "Kendachi Mono-Star", "Kendachi Mono-Shuriken", 101, "Armi da Lancio", "Shuriken vibrante di Qualità Eccellente, da mischia o da lancio (2d6). Dimezza i PA anche se lanciato e può causare una doppia Ferita Critica."],
  [W, "Ranger Combat Boomerang", "Boomerang da Combattimento Ranger", 100, "Armi da Lancio", "Si lancia con Atletica (3d6), non si usa in mischia. Dimezza i PA anche se lanciato e può tornare a chi lo ha tirato grazie alla guida integrata."],
  [W, "Utility Tomahawk", "Tomahawk Utility", 101, "Armi da Lancio", "Piccozza in acciaio e composito, da mischia o da lancio (3d6), utile anche per arrampicarsi sul ghiaccio. Dimezza i PA anche se lanciato."],
  // Fuoco
  [W, "Overlord Handcannon", "Cannone a Mano Overlord", 106, "Armi da Fuoco", "Pistola Pesante Insolita di Qualità Scadente con CF 1. +1 in Faccia-a-Faccia finché l'avversario non si accorge di cosa è."],
  [W, "E-TACK Public Defender", "E-TACK Public Defender", 115, "Armi da Fuoco", "Pistola Pesante Insolita di Qualità Scadente con Collegamento Smartgun (da aggiungere a mano); serve una Presa Sottocutanea per usarla. Spara in modalità letale o non letale."],
  [W, "Eagletech Survivalist", "Eagletech Survivalist", 103, "Armi da Fuoco", "Combinazione di balestra e Fucile d'Assalto, senza Fuoco Automatico. Mirino Telescopico integrato (da aggiungere a mano). Può usare munizioni non Base."],
  [W, "Faisal's Dead or Alive", "Faisal's Dead or Alive", 104, "Armi da Fuoco", "Shotgun Insolito di Qualità Scadente con Lanciarete di Qualità Scadente integrato (2 reti)."],
  [W, "Federated Arms Pepper Shaker", "Federated Arms Pepper Shaker", 105, "Armi da Fuoco", "Mitra Insolito solo in Fuoco Automatico (3) o Fuoco di Soppressione: niente Colpo Singolo né Colpi Mirati. In Fuoco Automatico consuma solo 6 colpi. Può usare munizioni non Base."],
  [W, "Sternmeyer M-04 Variable Assault", "Fucile d'Assalto Variabile Sternmeyer M-04", 119, "Armi da Fuoco", "Fucile d'Assalto Insolito di Qualità Scadente con lanciagranate sottocanna (da aggiungere a mano). Fuoco Automatico (4) e di Soppressione; un inceppamento blocca entrambe le modalità. Accetta granate non Base."],
  [W, "Georgia Arms Matchmaker", "Georgia Arms Matchmaker", 105, "Armi da Fuoco", "Shotgun Insolito di Qualità Scadente a un solo colpo. Può usare munizioni non Base."],
  [W, "GunMart Bubba Buster", "GunMart Bubba Buster", 106, "Armi da Fuoco", "Shotgun Insolito di Qualità Scadente. Si distrugge se spara più di 3 volte in un minuto."],
  [W, "GunMart Smart Special", "GunMart Smart Special", 108, "Armi da Fuoco", "Pistola Pesante Insolita di Qualità Scadente con Collegamento Smartgun (da aggiungere a mano). Con un Disastro viene Completamente Distrutta."],
  [W, "GunMart Special", "GunMart Special", 108, "Armi da Fuoco", "Pistola Pesante Insolita di Qualità Scadente. Con un Disastro viene Completamente Distrutta."],
  [W, "KTech TechHammer", "KTech TechHammer", 110, "Armi da Fuoco", "Combinazione Insolita di Shotgun e Lanciarazzi: Slug, Cartucce a Pallini o Razzi Smart, che non richiedono il cyberware Mirino."],
  [W, "GunMart Engage Rocket Launcher", "Lanciarazzi GunMart Engage", 107, "Armi da Fuoco", "Lanciarazzi Insolito di Qualità Scadente venduto già carico. Esplode con un Disastro o se si prova a togliere il razzo."],
  [W, "Militech Mastiff SMG", "Militech Mastiff SMG", 113, "Armi da Fuoco", "Mitra Insolito a due mani con Shotgun sottocanna (da aggiungere a mano come upgrade). Fuoco Automatico (3) e di Soppressione."],
  [W, "Militech Perseus", "Militech Perseus", 112, "Armi da Fuoco", "Pistola Molto Pesante Insolita di Qualità Eccellente. Se usata nel Round precedente la CF sale a 2."],
  [W, "ModFire 10X (Pistol)", "ModFire 10X (Pistola)", 114, "Armi da Fuoco", "Arma modulare Insolita: in un minuto passa da Pistola Pesante a Mitra o Fucile d'Assalto (ogni configurazione è un oggetto separato). Fuoco Automatico e di Soppressione nelle modalità Mitra e Fucile."],
  [W, "ModFire 10X (SMG)", "ModFire 10X (Mitra)", 114, "Armi da Fuoco", "Configurazione Mitra del ModFire 10X: Fuoco Automatico (3) e di Soppressione. Si converte in un minuto."],
  [W, "ModFire 10X (Rifle)", "ModFire 10X (Fucile)", 114, "Armi da Fuoco", "Configurazione Fucile d'Assalto del ModFire 10X: Fuoco Automatico (4) e di Soppressione. Si converte in un minuto."],
  [W, "Nomad Rocker", "Nomad Rocker", 115, "Armi da Fuoco", "Pistola Insolita di Qualità Scadente (4d6) che spara sassi invece di cartucce; rapida e facile da riparare."],
  [A, "Rocks", "Sassi", 115, "Munizioni", "Munizioni per il Nomad Rocker: gratis, se nella zona ci sono sassi abbastanza piccoli."],
  [W, "Militech Fox Dual Ammo Pistol", "Pistola a Doppio Munizionamento Militech Fox", 113, "Armi da Fuoco", "Pistola Pesante Insolita con due caricatori da 10, ognuno con un tipo di munizione diverso. Può usare munizioni non Base."],
  [W, "Sanroo Hello Cutie Ultra-K8 Assault Pistol", "Pistola d'Assalto Sanroo Hello Cutie Ultra-K8", 118, "Armi da Fuoco", "Pistola Molto Pesante Insolita di Qualità Eccellente; con un'Azione diventa un Mitra Pesante (Fuoco Automatico 3 e di Soppressione). +2 a Guardaroba e Stile, effetti sonori anime."],
  [W, "Arasaka Prototype Variable Assault Rifle", "Prototipo di Fucile d'Assalto Variabile Arasaka", 102, "Armi da Fuoco", "Fucile d'Assalto Insolito di Qualità Eccellente, Fuoco Automatico (4) e di Soppressione. Con tutti i pezzi ha una modalità Cannone a Rotaia che ignora le armature con PA 7 o meno, solo a Colpo Singolo e senza Colpi Mirati."],
  [W, "Pursuit Security Incorporated Crowd Buster", "Pursuit Security Inc. Crowd Buster", 116, "Armi da Fuoco", "Fucile d'Assalto Insolito con Fuoco Automatico (4) e di Soppressione, più un attacco sonico che causa la Ferita Critica Orecchio Danneggiato. Include protezioni auricolari (da aggiungere a mano)."],
  [W, "Rostović Ulični Uništitelj (aka the Street Destroyer)", "Rostović Ulični Uništitelj", 117, "Armi da Fuoco", "Lo \"Street Destroyer\": Shotgun Insolito di Qualità Scadente da 3 colpi, solo Cartucce a Pallini. Con un'Azione si caricano detriti metallici nelle canne per portare a 4d6 l'attacco successivo."],
  [W, "Hades Multipurpose Assault Shotgun", "Shotgun d'Assalto Multiruolo Hades", 109, "Armi da Fuoco", "Shotgun Insolito con caricatore da 16 che accetta un misto di cinque tipi di munizioni insieme, anche non Base."],
  [W, "Midnight Arms Beast Shotgun", "Shotgun Midnight Arms Beast", 111, "Armi da Fuoco", "Shotgun Insolito con caricatore da 40. Senza FIS 10+ o un supporto, sparare causa la Ferita Critica Braccio Rotto. Ricaricare costa 2 Azioni."],
  [W, "Superchrome® Glam Rifle", "Superchrome® Glam Rifle", 120, "Armi da Fuoco", "Fucile d'Assalto Insolito, Fuoco Automatico (4) e di Soppressione. +2 a Guardaroba e Stile (gli effetti Superchrome non si sommano). Può usare munizioni non Base."],
  [W, "Superchrome® Javelin", "Superchrome® Javelin", 120, "Armi da Fuoco", "Fucile di Precisione Insolito. +2 a Guardaroba e Stile (gli effetti Superchrome non si sommano). Può usare munizioni non Base."],
  [W, "Superchrome® Sidearm", "Superchrome® Sidearm", 121, "Armi da Fuoco", "Pistola Molto Pesante Insolita. +2 a Guardaroba e Stile (gli effetti Superchrome non si sommano). Può usare munizioni non Base."],
  [W, "Techtronika Russia BMG-500", "Techtronika Russia BMG-500", 122, "Armi da Fuoco", "Arma pesante Insolita con caricatore da 500 e bipiede integrato; Fuoco Automatico (4) e di Soppressione. Serve FIS 11+ o un supporto."],
  [W, "Tommyknocker", "Tommyknocker", 123, "Armi da Fuoco", "Combinazione di Pistola Molto Pesante Insolita e Shotgun di Qualità Scadente. Senza FIS 10+ va impugnata a due mani, altrimenti sparando cade a terra."],
  [W, "Westwood", "Westwood", 121, "Armi da Fuoco", "Pistola Molto Pesante da 6 colpi, il caricatore non si può potenziare. Display a scomparsa con film precaricati; varie lunghezze di canna."],
  [A, "Net", "Rete", 20, "Munizioni", "Rete per lanciarete. Se colpisce, il bersaglio è in Lotta; si libera con Contorsionismo VD 13 (solo la vittima) o Rissa VD 13 (chiunque). La rete si può anche distruggere."],
  [A, "Doberman 500 Marking Scent", "Marcatore Olfattivo Doberman 500", 44, "Munizioni", "Munizione speciale per pistola ad aria che marchia il bersaglio con un odore che il KTech Doberman 500 sa seguire."],
];

const MODA = [
  [R, "Executive Armor", "Armatura Corporativa", 34, "Armature", "Corazza Leggera (PA 11) dall'aspetto Businesswear. Ogni giorno in cui non perde PA ne recupera 1."],
  [R, "Shock Armor", "Armatura Shock", 29, "Armature", "Kevlar® (PA 7) elettrificato: chi la tiene in Lotta deve superare Resistere a Tortura/Droghe VD 15 per mantenere la presa."],
  [R, "Tactical Smart Armor", "Armatura Tattica Smart", 30, "Armature", "Corazza Media (PA 12) completa, Testa e Corpo, con Occhiali Intelligenti integrati (da aggiungere a mano). -2 a RIF, DES e VEL."],
  [R, "MechaMan Motorcycle Helmet", "Casco da Motociclista MechaMan", 37, "Armature", "Casco con Occhiali Intelligenti integrati con Chyron e Bassa Luminosità/Infrarosso/UV (da aggiungere a mano)."],
  [R, "Corporate Island", "Corporate Island", 35, "Armature", "Corazza Leggera (PA 11) dall'aspetto Businesswear."],
  [R, "Dirk Combat Jacket", "Giacca da Combattimento Dirk", 28, "Armature", "Corazza Leggera (PA 11) in stile Leisurewear; nasconde due caricatori senza bisogno di Prove."],
  [R, "Laser Light Street Jacket", "Giacca Laser Light Street", 31, "Armature", "Corazza Leggera (PA 11) in stile Urban Flash; indossata conta come un Tatuaggio Luminoso."],
  [R, "Montage Variable Clothing Line", "Linea Montage Variable", 32, "Armature", "Corazza Leggera (PA 11) che con un'Azione passa tra lo stile Generic Chic e Gang Colors. Include un colore o motivo a scelta; altri si scaricano sull'Agent a 20 E$ l'uno."],
  [R, "Lotos Netsuit", "Lotos Netsuit", 31, "Armature", "Tuta Bodyweight (PA 13) con uno Slot Hardware in più per il cyberdeck (perso se ci si toglie la tuta). Include un Cyberdeck di Qualità Eccellente (da aggiungere a mano). -2 a RIF, DES e VEL."],
  [R, "Masetto AirRider", "Masetto AirRider", 33, "Armature", "Kevlar® (PA 7) che in caso d'incidente si gonfia ed evita il Colpo di Frusta, finché la Bombola di CO2 è piena (da aggiungere a mano)."],
  [G, "CO2 Tank", "Bombola di CO2", 33, "Armature", "Ricarica per la Masetto AirRider; va sostituita dopo ogni uso."],
  [C, "Masetto Holo-Wear", "Masetto Holo-Wear", 35, "Moda", "Abiti olografici: con un'Azione cambiano stile (gli stili si comprano e scaricano). Un EMP li spegne per un minuto."],
  [R, "Skid Row Trench", "Trench SkidRow", 33, "Armature", "Antischegge (Corpo, PA 13) che sembra un trench, in cambio di meno protezione. -4 a RIF, DES e VEL."],
  [R, "Fire Brand Bunker Gear", "Tuta Fire Brand Bunker", 29, "Armature", "Antischegge (PA 15) ignifuga, Testa e Corpo, con maschera antigas e 30 minuti d'aria che si ricaricano in un'ora. -4 a RIF, DES e VEL."],
  [R, "Street Viper Riding Suit", "Tuta da Motociclista Street Viper", 36, "Armature", "Kevlar® (PA 7) con due Armi da Mischia Medie integrate (da aggiungere a mano), sempre considerate sfoderate finché la si indossa."],
  ...["Asia Pop", "Bag Lady Chic", "Bohemian", "Businesswear", "Gang Colors", "Generic Chic", "High Fashion", "Leisurewear", "Nomad Leathers", "Urban Flash"].map((s) =>
    [R, `Mimic Clothing (${s})`, `Kit Mimic (${s})`, 33, "Kit Mimic", `Corazza Leggera (PA 11) ottenuta applicando un Kit Mimic (100 E$) a un capo ${s}; il prezzo comprende il capo.`]),
];

const CYBER = [
  [Y, "Budget Chipware Socket", "Alveolo Low Cost", 17, "Cyberware", "Alveolo economico per un solo chip. Un colpo alla testa può farlo schizzare a 30 m, con il rischio di romperlo."],
  [Y, "Reflex Co-Processor", "Coprocessore Riflessi", 17, "Cyberware", "Neuralware: permette di schivare i proiettili senza avere RIF 8."],
  [Y, "Neo-Soviet Cyberarm", "Cyberbraccio Neo-Soviet", 17, "Cyberware", "Cyberbraccio economico con mano inclusa. Senza FIS 8+ dà -1 alle Prove che richiedono quel braccio."],
  [Y, "Dynalar Modular Finger Enthusiast Cyberhand", "Cybermano Dynalar Modulare per Appassionati", 18, "Cyberware", "Borgware per Cyberbraccio: una mano con otto Cyberdita (da aggiungere dopo l'installazione)."],
  [Y, "Modular Finger Cyberhand", "Cybermano Modulare", 18, "Cyberware", "Mano per Cyberbraccio con cinque attacchi per Cyberdita (da aggiungere dopo l'installazione)."],
  [Y, "Sponsored Cybereye", "Cyberocchio Sponsorizzato", 18, "Cyberware", "Cyberocchio economico con Chyron preinstallato (da aggiungere a mano) e pubblicità che compaiono a caso."],
  [Y, "Flashbulb", "Flashbulb", 18, "Cyberware", "Opzione per Cyberbraccio: un lampo che può accecare chiunque entro 25 m."],
  [Y, "Popup Net Launcher", "Lanciarete Popup", 19, "Cyberware", "Lanciarete Insolito occultabile nel Cyberbraccio. Mentre è estratto la mano non regge nulla."],
  [Y, "Heuristic Health Monitor", "Monitor Euristico della Salute", 19, "Cyberware", "Fashionware che richiede un Biomonitor: mostra i PF a colpo d'occhio."],
  [Y, "Trauma Response Nanomatrix", "Nanomatrice di Risposta al Trauma", 20, "Cyberware", "Una volta al giorno ripristina tutti i PA persi di Skinweave o Armatura Subdermale."],
  [Y, "RacerBracer", "RacerBracer", 20, "Cyberware", "Implanto interno Rocklin Augmentics: immunità alla Ferita Critica Colpo di Frusta."],
  [Y, "Hardened Shielding (Borgware)", "Schermatura Borgware", 20, "Cyberware", "Protegge dagli effetti EMP il Borgware in cui è installata."],
  [Y, "Hardened Shielding (Cybereye)", "Schermatura per Cyberocchio", 20, "Cyberware", "Protegge dagli EMP il cyberocchio e le sue opzioni."],
  [Y, "Hardened Shielding (Internal)", "Schermatura per Implanti Interni", 21, "Cyberware", "Protegge dagli EMP tutti gli implanti interni."],
  [Y, "Popup Shotgun", "Shotgun Popup", 21, "Cyberware", "Opzione per Cyberbraccio da 3 Slot: shotgun da 2 colpi occultabile senza Prove, si estrae e ritira senza Azioni. Accetta solo un Collegamento Smartgun installato nel braccio. Mentre è estratto la mano non regge nulla.", { price: 1000 }],
  [Y, "Discount Cyberaudio Suite", "Sistema Cyberudito Low Cost", 21, "Cyberware", "Interfaccia audio economica e ingombrante."],
  [Y, "Explicit Memory Stimulator", "Stimolatore di Memoria Esplicita", 21, "Cyberware", "Chipware: +2 alle Prove di Concentrazione per ricordare informazioni."],
  [Y, "Integrated Cyberdeck Upgrade", "Upgrade per Cyberdeck Integrato", 22, "Cyberware", "Richiede un Cyberdeck nel Cyberbraccio: gli aggiunge uno Slot."],
  [Y, "Extra-Jointed Cyberarm Upgrade", "Upgrade Multi-Articolare per Cyberbraccio", 22, "Cyberware", "Articolazioni extra: +2 a Contorsionismo."],
  [Y, "Extra-Jointed Cyberleg Upgrade", "Upgrade Multi-Articolare per Cybergamba", 22, "Cyberware", "Articolazioni extra: +2 a Contorsionismo."],
  [Y, "Reinforced Cyberarm Upgrade", "Upgrade di Rinforzo per Cyberbraccio", 22, "Cyberware", "Il Cyberbraccio in cui è installato non può essere rotto."],
  [Y, "Reinforced Cyberleg Upgrade", "Upgrade di Rinforzo per Cybergamba", 22, "Cyberware", "La Cybergamba in cui è installato non può essere rotta."],
  [G, "MechaMan Smart Glove", "MechaMan Guanto Smart", 37, "Cyberware", "Guanto da moto con Presa Sottocutanea preinstallata (da aggiungere a mano, occupa uno Slot) e 1 Slot opzioni per Cyberbraccio; serve un Neural Link. Mentre lo si indossa le opzioni della mano sottostante sono inaccessibili."],
  // Cyberdita: solo su Cybermano Modulare, Centro Commerciale
  [Y, "Lighter Cyberfinger", "Cyberdito Accendino", 24, "Cyberdita", "Accendino nascosto nel dito."],
  [Y, "Airhypo Cyberfinger", "Cyberdito Aerodermica", 24, "Cyberdita", "Aerodermica nascosta nel dito."],
  [Y, "Spray Paint Cyberfinger", "Cyberdito Aerografo", 24, "Cyberdita", "Il dito funziona da bomboletta spray."],
  [Y, "Bullet Storage Cyberfinger", "Cyberdito Cartuccera", 24, "Cyberdita", "Nasconde due colpi di qualsiasi tipo."],
  [Y, "One Shot Special Cyberfinger", "Cyberdito Colpo Singolo", 24, "Cyberdita", "Pistola Pesante Insolita a un colpo nascosta nel dito."],
  [Y, "Lockpick Cyberfinger", "Cyberdito Grimaldello", 25, "Cyberdita", "Set da scasso nascosto nel dito."],
  [Y, "Microphone Cyberfinger", "Cyberdito Microfono", 25, "Cyberdita", "Registratore audio nascosto nel dito."],
  [Y, "Mini Air Supply Cyberfinger", "Cyberdito Mini-Riserva d'Aria", 25, "Cyberdita", "Piccola bombola d'aria nel dito."],
  [Y, "Ballpoint Cyberfinger", "Cyberdito Penna a Sfera", 25, "Cyberdita", "Penna a sfera nel dito."],
  [Y, "Dartgun Cyberfinger", "Cyberdito Pistola a Dardi", 25, "Cyberdita", "Pistola a Dardi nascosta nel dito."],
  [Y, "Laser Pointer Cyberfinger", "Cyberdito Puntatore Laser", 25, "Cyberdita", "Puntatore laser nel dito."],
  [Y, "Squirt Cyberfinger", "Cyberdito Spruzzatore", 26, "Cyberdita", "Contiene e spruzza liquidi di vario tipo."],
  [Y, "Standard Cyberfinger", "Cyberdito Standard", 26, "Cyberdita", "Un semplice cyberdito."],
  [Y, "Wirecutter/Scissors Cyberfingers", "Cyberdita Tagliafili/Forbici", 26, "Cyberdita", "Coppia di cyberdita che fa da forbici o tagliafili."],
  [Y, "Flashlight Cyberfinger", "Cyberdito Torcia", 26, "Cyberdita", "Torcia nascosta nel dito."],
  [Y, "Homing Tracer Cyberfinger", "Cyberdito Tracciatore", 26, "Cyberdita", "Funziona come un Localizzatore."],
  // Telai Lineari impiantati
  [Y, "Implanted Fūma Kotarō Linear Frame", "Telaio Lineare Fūma Kotarō (Impiantato)", 52, "Telai Lineari", "Richiede FIS 8, 2 Muscoli e Ossa Innestati e Bone Lace. Porta il FIS a 12 (ricalcola PF, Soglia della Ferita Grave e Tiro della Morte) e dà +2 a Furtività. Le armi del telaio si estraggono senza Azioni e sono occultate senza Prove: due Armi da Mischia Pesanti Insolite di Qualità Eccellente, oppure una Leggera e una Pesante."],
  [Y, "Implanted LF-001 SWAT Linear Frame", "Telaio Lineare LF-001 SWAT (Impiantato)", 53, "Telai Lineari", "Richiede FIS 8, 2 Muscoli e Ossa Innestati e Bone Lace. Porta il FIS a 12 (ricalcola PF, Soglia della Ferita Grave e Tiro della Morte) e ignora la penalità di movimento per arrampicarsi e nuotare."],
  [Y, "Implanted Vermilion Linear Frame", "Telaio Lineare Vermilion (Impiantato)", 54, "Telai Lineari", "Richiede FIS 8, 2 Muscoli e Ossa Innestati e Bone Lace. Porta il FIS a 12 (ricalcola PF, Soglia della Ferita Grave e Tiro della Morte), nessuna penalità di movimento per saltare e funziona come un paio di Piedi Skate."],
];

const EQUIP = [
  [U, "4Tify", "4Tify", 13, "App", "App per Agent: scansiona una copertura per trovarne i punti deboli; il prossimo attacco contro di essa infligge +1d6."],
  [U, "Digital Gladiator", "Digital Gladiator", 12, "App", "App per Agent: duelli tra Solitari virtuali. Regole di creazione e combattimento nel manuale."],
  [U, "NCPD Crime Database", "NCPD Database Criminale", 13, "App", "App per Agent (serve la CitiNet di Night City): consulta le fedine penali."],
  [U, "Trauma Team MedScan", "Trauma Team Medscan", 14, "App", "App per Agent (serve la CitiNet): mette in contatto con uno specialista remoto del Trauma Team; la consulenza si paga a parte, e a prezzo maggiore guida un intervento completo di 4 ore. Costi e procedure nel manuale."],
  [U, "Ziggurat City Database", "Ziggurat Database Urbano", 14, "App", "App per Agent: guida completa a una città, +1 alle Prove di Conoscenza della Zona sui suoi quartieri e comunità."],
  [G, "KillStrom Typhoid Speaker", "Altoparlante KillStrom Typhoid", 41, "Equipaggiamento", "Collegato all'Amplificatore Sonic Boom ne aumenta potenza e portata: sale la VD della Prova di Resistere a Tortura/Droghe."],
  [G, "KillStrom Sonic Boom Amp", "Amplificatore KillStrom Sonic Boom", 40, "Equipaggiamento", "Collegato a uno strumento, con un'Azione costringe tutti i vicini a una Prova di Resistere a Tortura/Droghe. Spacca i timpani, letteralmente."],
  [G, "ChipVault by SecSystems", "ChipVault", 44, "Equipaggiamento", "Custodia SecSystems per 8 chip, immuni agli EMP finché sono dentro."],
  [G, "Laser Light Electric Guitar", "Chitarra Elettrica Laser Light", 41, "Equipaggiamento", "+1 alle Prove di Musica (Chitarra); imbracciata conta come un Tatuaggio Luminoso."],
  [G, "Drink Master 3000", "Drink Master 3000", 42, "Equipaggiamento", "Prepara 10 bevande scelte da una libreria di 3.000 prima di doverlo ricaricare. Sa fare anche lo Smash."],
  [G, "Everest VentureWare AirWell 50", "Everest VentureWare AirWell 50", 48, "Equipaggiamento", "Estrae dall'aria abbastanza acqua per una persona."],
  [G, "Everest VentureWare One Touch Habitat", "Everest VentureWare One Touch Habitat", 48, "Equipaggiamento", "Tenda che si monta da sola: protegge dall'esposizione e conta come dormire all'aperto o per strada."],
  [G, "RapiDeploy Sheath", "Fondina RapiDeploy", 47, "Equipaggiamento", "+2 a Nascondere/Trovare Oggetti per occultare un'arma già occultabile."],
  [G, "Jeeves Executive Garment Bag", "Jeeves Custodia per Abiti", 43, "Equipaggiamento", "Custodia che protegge, pulisce e ripara un capo d'abbigliamento o un'armatura alla volta."],
  [G, "KTech Doberman 500", "KTech Doberman 500", 45, "Equipaggiamento", "Drone personale a forma di cane collegabile a un Agent. Sì, si può accarezzare."],
  [G, "SovOil Industrial Lubricant", "Lubrificante SovOil Industriale", 56, "Equipaggiamento", "Lubrificante industriale in una lattina di formato comodo."],
  [G, "SovOil Medical Lubricant", "Lubrificante SovOil Medico", 56, "Equipaggiamento", "Lubrificante medico in una lattina di formato comodo."],
  [G, "SovOil Personal Lubricant", "Lubrificante SovOil Personale", 56, "Equipaggiamento", "Lubrificante personale in una lattina di formato comodo."],
  [G, "KillStrom Banshee Microphone", "Microfono KillStrom Banshee", 40, "Equipaggiamento", "Microfono a cuffia senza fili: +2 a Musica (Canto), non cumulabile con altri bonus a Musica."],
  [G, "Mr. Biscuit Multi-Food Processor", "Multi-Mixer Mr. Biscuit", 49, "Equipaggiamento", "Nutre fino a 10 persone fuori città."],
  [G, "Petrochem Nitro Ultra9", "Petrochem Nitro Ultra9", 49, "Equipaggiamento", "Si versa nel serbatoio di un veicolo con un'Azione: più prestazioni a scapito della sicurezza."],
  [G, "Hydrosubsidium Universal Aqualung", "Respiratore Hydrosubsidium Aqualung", 42, "Equipaggiamento", "Permette di respirare sott'acqua entro 10 m dalla superficie."],
  [G, "Shower•in•a•Can", "Shower•in•a•Can", 38, "Equipaggiamento", "Deodorante spray che disinfetta e deodora. Un uso per bomboletta."],
  [G, "Streetcase by SecSystems", "Streetcase della SecSystem", 47, "Equipaggiamento", "Valigetta con tanti scomparti di facile accesso per tutto quello che serve a restare al sicuro."],
  [G, "Triti-Fizz", "Triti-Fizz", 124, "Equipaggiamento", "La bibita gassata preferita del Nord America."],
  [G, "WorldSat Aerial Sphere", "WorldSat Aerial Sphere", 50, "Equipaggiamento", "Una volta montata dà accesso alla CitiNet entro 80 km dalla città o da un'altra Sphere già collegata."],
  [G, "Zetatech Porta-Printer", "Zetatech Porta-Printer", 43, "Equipaggiamento", "Officina in miniatura: un Tecnico con gli attrezzi può usare le specializzazioni Upgrade e Fabbricare ovunque."],
  [G, "EL-F4-NT Linear Frame", "Telaio Lineare EL-F4-NT", 55, "Telai Lineari", "Esoscheletro da edilizia, solo esterno: porta il FIS a 12 finché è indossato (senza cambiare PF e Tiro della Morte). Ha un paio di Attrezzi da Tecnico integrati."],
  [G, "Fūma Kotarō Linear Frame", "Telaio Lineare Fūma Kotarō", 52, "Telai Lineari", "Esoscheletro che richiede 2 Connettori d'Interfaccia: porta il FIS a 12 finché è collegato (senza cambiare PF e Tiro della Morte) e dà +2 a Furtività. Armi integrate estraibili senza Azioni e occultate senza Prove: due Armi da Mischia Pesanti Insolite di Qualità Eccellente, oppure una Leggera e una Pesante."],
  [G, "LF-001 SWAT Linear Frame", "Telaio Lineare LF-001 SWAT", 53, "Telai Lineari", "Esoscheletro che richiede 2 Connettori d'Interfaccia: porta il FIS a 12 finché è collegato (senza cambiare PF e Tiro della Morte) e ignora la penalità di movimento per arrampicarsi e nuotare."],
  [G, "Vermilion Linear Frame", "Telaio Lineare Vermilion", 54, "Telai Lineari", "Esoscheletro che richiede 2 Connettori d'Interfaccia: porta il FIS a 12 finché è collegato (senza cambiare PF e Tiro della Morte), nessuna penalità per saltare e funziona come un paio di Piedi Skate."],
];

// [system name, italian name, type, nomad access, notes, folder]
const VEICOLI = [
  ["SH-45 Patroller", "Dayton SH-45 Patroller", "Girocottero", 2, "Vetri Antiproiettile. Incompatibile con alcuni upgrade.", "Aeromobili"],
  ["SH-45 Patroller Law", "Dayton SH-45 Patroller Law", "Girocottero", 4, "Mitragliatrice, Vetri Antiproiettile ×2. Incompatibile con alcuni upgrade.", "Aeromobili"],
  ["Dayton TDT 004", "Dayton TDT 004", "Elicottero", 7, "Sedili Migliorati ×2, Telaio Pesante.", "Aeromobili"],
  ["Tanson Bellhop", "Tanson Bellhop", "Girocottero", 1, "Si ripiega in una valigia. Incompatibile con alcuni upgrade.", "Aeromobili"],
  ["Zetatech AeroCop", "Zetatech AeroCop", "AV-4", 10, "Mitragliatrice, Telaio Corazzato, Telaio Pesante, Vetri Antiproiettile ×2.", "Aeromobili"],
  ["Zetatech AeroVox", "Zetatech AeroVox", "AV-4", 8, "Telaio Pesante.", "Aeromobili"],
  ["Zetatech Destination", "Zetatech Destination", "AV-4", 6, "Incompatibile con alcuni upgrade.", "Aeromobili"],
  ["Zetatech Herakles", "Zetatech Herakles", "AV-4", 10, "Mitragliatrice, Telaio Corazzato, Telaio Pesante, Sedili Migliorati, Supporto per Arma Pesante, Vetri Antiproiettile.", "Aeromobili"],
  ["AmeriCar EconoCompact", "AmeriCar EconoCompact", "Utilitaria", 1, "Incompatibile con alcuni upgrade.", "Veicoli Terrestri"],
  ["AmeriCar Family Star Van", "AmeriCar Family Star Van", "Utilitaria", 2, "Sedili Migliorati.", "Veicoli Terrestri"],
  ["TetraCorp America Badger Corporate Bus", "Bus Corporativo TetraCorp America Badger", "Utilitaria", 6, "Sedili Migliorati ×4, Sicurezza Migliorata, Telaio Corazzato (PA 13), Telaio Pesante, Vetri Antiproiettile ×2, equipaggiamento bonus.", "Veicoli Terrestri"],
  ["Diego Motors Chupacabra", "Diego Motors Chupacabra", "Utilitaria", 4, "NOS, Sedili Migliorati, Telaio Pesante.", "Veicoli Terrestri"],
  ["Diego Motors Range Trike", "Diego Motors Range Trike", "Motocicletta", 4, "Telaio Corazzato (PA 13), Telaio Pesante. Incompatibile con alcuni upgrade.", "Veicoli Terrestri"],
  ["Militech Gorgon Security Van", "Furgone Blindato Militech Gorgon", "Utilitaria", 4, "Sedili Migliorati, Telaio Corazzato (PA 13), Vetri Antiproiettile.", "Veicoli Terrestri"],
  ["Grundy", "Grundy", "Utilitaria", 4, "Rostro, Telaio Corazzato (PA 13), Telaio Pesante.", "Veicoli Terrestri"],
  ["Harriet 100", "Harriet 100", "Motocicletta", 2, "Upgrade da Contrabbandiere.", "Veicoli Terrestri"],
  ["Harvey 100", "Harvey 100", "Motocicletta", 1, "", "Veicoli Terrestri"],
  ["Harvey Merc", "Harvey Merc", "Motocicletta", 4, "Lanciarazzi, Mitragliatrice.", "Veicoli Terrestri"],
  ["Highway Master Artemis", "Highway Master Artemis", "Motocicletta", 5, "Telaio Corazzato (PA 13), Vetri Antiproiettile ×2, modalità Supermoto.", "Veicoli Terrestri"],
  ["Tanson JetBoy Hoverboard", "Hoverboard Tanson JetBoy", "Hoverboard", null, "Si manovra con Atletica. Incompatibile con alcuni upgrade.", "Veicoli Terrestri"],
  ["Kaukaz Volkhov", "Kaukaz Volkhov", "Utilitaria", 7, "Supporto per Arma Pesante, Telaio Corazzato (PA 13), Telaio Pesante.", "Veicoli Terrestri"],
  ["Makigai Ebi", "Makigai Ebi", "Utilitaria", 1, "Incompatibile con alcuni upgrade.", "Veicoli Terrestri"],
  ["Yang's Wheels Rickshaw", "Motorisciò Yang's Wheels", "Motocicletta", null, "Risciò staccabile, Sedili Migliorati.", "Veicoli Terrestri"],
  ["Paladin 500", "Paladin 500", "Auto Sportiva", 8, "Mitragliatrice ×2, NOS ×2, Telaio Corazzato (PA 13).", "Veicoli Terrestri"],
  ["Zacatzontli Pickup Truck", "Pickup Zacatzontli", "Utilitaria", 4, "Alloggio, Telaio Pesante, equipaggiamento bonus.", "Veicoli Terrestri"],
  ["Quadra Thunder-X", "Quadra Thunder-X", "Auto Sportiva", 8, "Telaio Corazzato (PA 13), NOS, Vetri Antiproiettile.", "Veicoli Terrestri"],
  ["TetraCorp America MegaHauler", "TetraCorp America MegaHauler", "Utilitaria", 10, "Alloggio, Centro Comunicazioni, Rostro, Sicurezza Limitata, Telaio Corazzato (PA 13), Telaio Pesante, Upgrade da Contrabbandiere ×3, Vetri Antiproiettile ×2.", "Veicoli Terrestri"],
  ["Street King Combat Vehicle", "Veicolo da Combattimento Street King", "Auto Sportiva", 10, "NOS, Sedili Migliorati, Telaio Corazzato (PA 13), Telaio Pesante, Vetri Antiproiettile ×2. Sedili un po' scomodi.", "Veicoli Terrestri"],
  ["Zonda Molly 1K", "Zonda Molly 1K", "Utilitaria", 1, "Non si guida con il Connettore d'Interfaccia. Incompatibile con alcuni upgrade.", "Veicoli Terrestri"],
  ["Zonda Parallax Cybercycle", "Zonda Parallax Cybercycle™", "Supermoto", 8, "Interfaccia per Connettori Migliorata, NOS, Telaio Corazzato (PA 13).", "Veicoli Terrestri"],
  ["Zonda Sliver", "Zonda Sliver", "Motocicletta", 4, "Centro Comunicazioni, Sicurezza Migliorata, Vetri Antiproiettile.", "Veicoli Terrestri"],
];

function kmh(s) {
  const m = String(s ?? "").match(/(\d+)\s*KPH/i);
  return m ? `${m[1]} km/h` : String(s ?? "");
}

function entries(rows) {
  return rows.map(([pack, sys, name, page, folder, desc, extra = {}]) => {
    const doc = sysDoc(pack, sys);
    const e = { name, base: `${pack}/${sys}`, page, price: extra.price ?? doc.system.price?.market ?? 0 };
    if (doc.system.brand) e.brand = doc.system.brand;
    e.folder = folder;
    e.desc = desc;
    if (doc.effects?.length) e.keepEffects = true;
    return e;
  });
}

const vehicles = VEICOLI.map(([sys, name, type, access, notes, folder]) => {
  const doc = sysDoc(V, sys);
  const s = doc.system;
  const page = s.source?.page;
  const stat = `${type}. PS ${s.sdp}, ${s.seats} ${s.seats === 1 ? "posto" : "posti"}, Velocità di Combattimento VEL ${s.speedCombat}, Velocità Narrativa ${kmh(s.speedNarrative)}.` +
    (access != null ? ` Accesso Nomade ${access}.` : "");
  const e = { name, base: `${V}/${sys}`, page, price: s.price?.market ?? 0 };
  if (s.brand) e.brand = s.brand;
  e.folder = folder;
  e.desc = notes ? `${stat}\n\nDotazione e note: ${notes}` : stat;
  return e;
});

const PACKS = {
  "bc-armi": { label: "Black Chrome — Armi, Munizioni ed Esplosivi", items: entries(ARMI) },
  "bc-moda-armature": { label: "Black Chrome — Moda e Armature", items: entries(MODA) },
  "bc-cyberware": { label: "Black Chrome — Cyberware", items: entries(CYBER) },
  "bc-equipaggiamento": { label: "Black Chrome — Equipaggiamento, App e Telai Lineari", items: entries(EQUIP) },
  "bc-veicoli": { label: "Black Chrome — Veicoli", items: vehicles },
};

let total = 0;
for (const [name, p] of Object.entries(PACKS)) {
  const out = { label: p.label, group: "black-chrome", book: BOOK, items: p.items };
  fs.writeFileSync(path.join(ROOT, "src/packs", `${name}.json`), JSON.stringify(out, null, 2) + "\n");
  console.log(`${name}: ${p.items.length}`);
  total += p.items.length;
}
console.log(`totale ${total}`);
