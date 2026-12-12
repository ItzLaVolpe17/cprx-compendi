// Generates src/packs/tales-of-the-red.json: the equipment, vehicles, drones and defenses
// described in the missions of Tales of the RED: Storie di Strada (no adventure text, no NPCs).
// Run from the module root: node tools/gen/tales.mjs
import fs from "node:fs";

const OUT = new URL("../../src/packs/tales-of-the-red.json", import.meta.url);

const drone = (name, page, desc, extra = {}) => ({
  name, type: "gear", page, price: 0, category: "cprx-veicoli:Droni", desc, ...extra,
});
const defense = (name, page, desc) => ({
  name, type: "gear", page, price: 0, category: "cprx-equipaggiamento:Difese e Trappole", desc,
});

const items = [
  {
    name: "Militech Growler", base: "core_weapons/Rocket Launcher", page: 71, price: 10000, brand: "Militech",
    desc: "Lanciarazzi Insolito sperimentale per il controllo della folla. Chi ha un cervello organico nell'area d'effetto fa una Prova di Resistere a Tortura/Droghe VD 19 o subisce la Ferita Critica Commozione Cerebrale (CPRED pag. 221). Ricaricarlo richiede 2 Azioni (2 Turni). Se non è montato su un supporto serve almeno FIS 11 per usarlo.",
  },
  {
    name: "Scrambler", base: "core_weapons/Very Heavy Pistol", page: 111, price: 1000,
    desc: "Pistola Molto Pesante Insolita, prototipo unico che funziona solo contro i Biodroni comuni: invece di fare danni ne spegne il sistema e il Biodrone crolla e muore. La batteria interna basta per 8 colpi e non si cambia né si ricarica. Biodroni+, il Biodrone DJ e qualsiasi altro bersaglio sono immuni.",
  },
  {
    name: "Sottomarino Stealth Militech SSCI Garfish", base: "core_vehicles/Cabin Cruiser", page: 71, price: 0, brand: "Militech",
    category: "cprx-veicoli:Imbarcazioni",
    system: { sdp: 200, seats: 16, speedCombat: 20, speedNarrative: "97 km/h" },
    desc: "Sottomarino militare compatto e invisibile, per ricognizione, incursioni e recupero di agenti in territorio nemico. Ha poca potenza di fuoco ma un'Architettura di Rete con un Demone Balron che controlla droni subacquei e aerei. Upgrade: Centro Comunicazioni, 3 Lanciasiluri (come l'Upgrade Lanciarazzi, CPRED pag. 164), Militech Growler, Sicurezza Migliorata, Telaio Corazzato (PA 13), Telaio Pesante. Costo non indicato nel manuale.",
  },
  {
    name: "Sommergibile da Lavoro (Fife)", base: "core_vehicles/Cabin Cruiser", page: 70, price: 0,
    category: "cprx-veicoli:Imbarcazioni",
    system: { sdp: 100, seats: 8, speedCombat: 10, speedNarrative: "24 km/h" },
    desc: "Vecchio sommergibile probabilmente dell'epoca della Guerra, con ottimi sensori, buone comunicazioni e fari per sostenere una squadra di operai subacquei. Si può pilotare anche dall'esterno, dal Nodo di Controllo dell'Architettura di Rete. Upgrade: 2 Bracci Manipolatori, 2 Sedili Migliorati, Sonar. Costo non indicato nel manuale.",
  },
  {
    name: "Camion con Pianale (Trace)", base: "core_vehicles/Compact Groundcar", page: 126, price: 0,
    system: { sdp: 50, seats: 6, speedCombat: 20, speedNarrative: "161 km/h" },
    desc: "Camion malconcio con pianale aperto, usato in un inseguimento. Upgrade: 2 Sedili Migliorati. Costo non indicato nel manuale.",
  },
  drone("Drone Subacqueo RVO", 70,
    "Drone subacqueo simile a un piccolo sottomarino, a controllo diretto, con telecamera e braccio manipolatore. Pattuglia il perimetro dell'area protetta. Statistiche (dotazione, VEL, PF, Combattimento, VD e tempo per neutralizzarlo) non incluse per la policy di R. Talsorian Games: sono in Tales of the RED pag. 70. Come aggiungerle: Journal \"Tales of the RED: Difese\" o README del modulo."),
  drone("Drone Subacqueo Militech NASS-54", 70,
    "Drone semi-autonomo a siluro per sorveglianza e sabotaggio, equipaggiamento militare controllato da un'Architettura di Rete. Armato, con bracci da lavoro e sonar; segue una lista di priorità che va dagli ordini diretti al ritorno alla base. Statistiche (dotazione, VEL, PF, Combattimento, VD e tempo per neutralizzarlo) non incluse per la policy di R. Talsorian Games: sono in Tales of the RED pag. 70. Come aggiungerle: Journal \"Tales of the RED: Difese\" o README del modulo.",
    { brand: "Militech" }),
  drone("Crostacioide Classe Macrocheira", 70,
    "Enorme guardiano semi-organico legato a un luogo o a un oggetto; considera alleato chi usa i codici IFF della CINO/Arasaka della Guerra. Essendo semi-organico i Netrunner non possono riprogrammarlo, ma ha un marcatore che, trovato, permette di calmarlo. Attacca con due grandi chele chi si avvicina senza codice. Statistiche (dotazione, VEL, PF, Combattimento, VD e tempo per neutralizzarlo) non incluse per la policy di R. Talsorian Games: sono in Tales of the RED pag. 70. Come aggiungerle: Journal \"Tales of the RED: Difese\" o README del modulo."),
  drone("Drone Telecamera Volante", 126,
    "Drone volante a controllo diretto con telecamera, proiettore olografico e granate fumogene; va ovunque sia collegato alla stessa CitiNet dell'Agent di chi lo controlla. Statistiche (dotazione, VEL, PF, Combattimento, VD e tempo per neutralizzarlo) non incluse per la policy di R. Talsorian Games: sono in Tales of the RED pag. 126. Come aggiungerle: Journal \"Tales of the RED: Difese\" o README del modulo."),
  drone("Drone Aereo Grande (Difesa Attiva)", 174,
    "Difesa attiva: drone aereo grande armato, controllato dall'Architettura di Rete dell'edificio. Statistiche (dotazione, VEL, PF, Combattimento, VD e tempo per neutralizzarlo) non incluse per la policy di R. Talsorian Games: sono in Tales of the RED pag. 174. Come aggiungerle: Journal \"Tales of the RED: Difese\" o README del modulo."),
  drone("Drone Terrestre (Difesa Attiva)", 174,
    "Difesa attiva: drone terrestre armato, controllato dall'Architettura di Rete dell'edificio. Statistiche (dotazione, VEL, PF, Combattimento, VD e tempo per neutralizzarlo) non incluse per la policy di R. Talsorian Games: sono in Tales of the RED pag. 174. Come aggiungerle: Journal \"Tales of the RED: Difese\" o README del modulo."),
  drone("Mini Drone Aereo (Difesa Attiva)", 174,
    "Difesa attiva: piccolo drone aereo con un'arma o una telecamera, controllato dall'Architettura di Rete dell'edificio. Statistiche (dotazione, VEL, PF, Combattimento, VD e tempo per neutralizzarlo) non incluse per la policy di R. Talsorian Games: sono in Tales of the RED pag. 174. Come aggiungerle: Journal \"Tales of the RED: Difese\" o README del modulo."),
  drone("Sciame di Droni Aerei (Difesa Attiva)", 174,
    "Difesa attiva: sciame di piccoli droni che attacca in mischia. Statistiche (dotazione, VEL, PF, Combattimento, VD e tempo per neutralizzarlo) non incluse per la policy di R. Talsorian Games: sono in Tales of the RED pag. 174. Come aggiungerle: Journal \"Tales of the RED: Difese\" o README del modulo."),
  defense("Torretta Automatica (Difesa Fissa)", 174,
    "Difesa fissa: torretta armata montata su parete o soffitto, controllata dall'Architettura di Rete. Statistiche (dotazione, VEL, PF, Combattimento, VD e tempo per neutralizzarlo) non incluse per la policy di R. Talsorian Games: sono in Tales of the RED pag. 174. Come aggiungerle: Journal \"Tales of the RED: Difese\" o README del modulo."),
  defense("Griglia Laser (Difesa Ambientale)", 174,
    "Difesa ambientale: griglia di laser proiettata da soffitto e pareti che ferisce chi la tocca; va notata prima di farla scattare. Statistiche (dotazione, VEL, PF, Combattimento, VD e tempo per neutralizzarlo) non incluse per la policy di R. Talsorian Games: sono in Tales of the RED pag. 174. Come aggiungerle: Journal \"Tales of the RED: Difese\" o README del modulo."),
  defense("Pannello Stordente (Difesa Ambientale)", 174,
    "Difesa ambientale: pannello che, quando scatta, emette un lampo di luce e suono che acceca e assorda chi è vicino. Statistiche (dotazione, VEL, PF, Combattimento, VD e tempo per neutralizzarlo) non incluse per la policy di R. Talsorian Games: sono in Tales of the RED pag. 174. Come aggiungerle: Journal \"Tales of the RED: Difese\" o README del modulo."),
  defense("Pavimento Elettrificato (Difesa Ambientale)", 174,
    "Difesa ambientale: griglia nel pavimento che dà la scossa a chi ci sta sopra finché resta a contatto. Statistiche (dotazione, VEL, PF, Combattimento, VD e tempo per neutralizzarlo) non incluse per la policy di R. Talsorian Games: sono in Tales of the RED pag. 174. Come aggiungerle: Journal \"Tales of the RED: Difese\" o README del modulo."),
  {
    name: "Vaso di Formiche Aggressive", type: "gear", page: 79, price: 0, folder: "Equipaggiamento",
    desc: "Grande vaso di vetro con un formicaio di una specie molto aggressiva. Si lancia come una granata che non fa danni: le formiche sciamano su chi c'è vicino e i morsi danno -2 a Cura della Persona per una settimana.",
  },
];

fs.writeFileSync(OUT, JSON.stringify({
  label: "Tales of the RED: Storie di Strada",
  group: "supplementi",
  book: "Tales of the RED: Storie di Strada",
  items,
}, null, 1) + "\n");
console.log(`tales-of-the-red: ${items.length} oggetti`);
