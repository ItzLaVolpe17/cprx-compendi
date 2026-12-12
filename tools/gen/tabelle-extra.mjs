// Tabelle dei DLC ufficiali aggiunti a dicembre 2026 (scaricati da needgames.it e
// rtalsoriangames.com). Le usa tabelle.mjs: extra(t) aggiunge le tabelle con la sua t().
// Testi riassunti con parole nostre; numeri e VD come nei DLC.

export function extra(t) {
  // ------------------------------------------------------------ La Temibile Punkorazzata
  t("Morte della Punkorazzata", "1d6", "La Temibile Punkorazzata",
    "Si tira quando la Punkorazzata fallisce un Tiro della Morte (fatto con la TEC del Capocantiere). In ogni caso il veicolo e tutti i suoi Pezzi finiscono Completamente Distrutti. DLC La Temibile Punkorazzata, pag. 7.", [
      "Si spegne e si ferma.",
      "Ultimo scatto a VEL massima in una direzione scelta dal GM, poi si ferma: se colpisce qualcosa è uno speronamento.",
      "Il carburante prende fuoco: chi è a bordo o sul tetto subisce un Fuoco Forte (CPRED pag. 180).",
      "Fiamme e motore impazzito: effetti 2 e 3 insieme, e tutto ciò che sperona o che sta entro 20 m prende fuoco (Fuoco Debole, CPRED pag. 180).",
      "Trema, va in cortocircuito e i bulloni schizzano ovunque: chi è a bordo subisce un colpo da Arma da Mischia Molto Pesante, impossibile da evitare.",
      "Esplode: chi è entro 6 m, dentro o sopra subisce il danno di una Granata Perforante; nemmeno chi schiva i proiettili può evitarlo.",
    ]);

  // ------------------------------------------------------------ Recuperi a Night City
  const REC = "Recuperi a Night City";
  t("Recuperi: Categoria", "1d6", REC,
    "Cosa si trova in una settimana di recupero se non si cerca nulla di preciso. DLC Recuperi a Night City, pag. 4.", [
      "Cyberware", "Armi", "Equipaggiamento Generico", "Equipaggiamento Generico", "Armature", "Cyberdeck e Programmi",
    ]);
  t("Recuperi: Pericoli", "1d6", REC,
    "Si tira con un Fallimento Critico nella Prova di Tecnologia di Base del recupero: non si trova nulla e si rischia la vita. DLC Recuperi a Night City, pag. 5.", [
      "Una struttura crolla: 6d6 danni (ridotti dall'armatura) e un tiro sulla tabella delle Ferite Critiche al Corpo.",
      "Scontro a fuoco: 6d6 danni (ridotti dall'armatura).",
      "Alto Livello di Radiazioni (CPRED pag. 181) per 1d10 Round; una Tuta Antiradiazioni lo evita.",
      "Il pavimento cede: caduta di 30 m e 6d6 danni (ridotti dall'armatura), a meno di avere Mano o Pistola Rampino o riuscire ad aggrapparsi.",
      "Gas tossico, come una fiala di Biotossina (CPRED pag. 353); Maschera Antigas o respiratore lo evitano.",
      "Cavo della corrente scoperto: folgorazione per 1 Round (CPRED pag. 180).",
    ]);

  // ------------------------------------------------------------ Stickball
  t("Escalation nello Stickball", "1d10", "Stickball",
    "Condizioni aggiuntive di una sfida a Stickball, per chi vince un Faccia-a-Faccia o risponde a una sfida. Con condizioni aggiuntive chi perde, rifiuta o non si presenta perde 2 Reputazione invece di 1. DLC Stickball, pag. 4.", [
      "Si gioca senza armature.",
      "Si gioca sul campo degli sfidanti.",
      "Si gioca in una zona interdetta.",
      "Gli sfidati possono schierare un giocatore in più.",
      "Si scommettono 100 E$.",
      "Gli sfidanti giocano con un handicap a scelta (\"con una mano legata dietro la schiena\").",
      "La partita va in streaming sul Data Pool.",
      "I tre migliori di una parte contro i tre migliori dell'altra.",
      "In palio un simbolo della gang: chi vince lo tiene come trofeo.",
      "Chi perde si rade testa e corpo.",
    ]);
  // ------------------------------------------------------------ Appuntamenti Digitali sul Filo del Rasoio (Datepath)
  const AD = "Appuntamenti Digitali";
  const adp = (p) => `DLC Appuntamenti Digitali sul Filo del Rasoio, pag. ${p}.`;
  const KW = ["A Caccia", "Adorabile", "Affascinante", "Affettuoso", "Ambizioso", "Amorevole", "Appassionato", "Atletico", "Audace", "Avventuroso",
    "Bevitore", "Buongustaio", "Coraggioso", "Corporativo", "Corridore", "Creativo", "Cuoco", "Divertente", "Elflines Online", "Escursionismo",
    "Fixer", "GdR da Tavolo", "Giardinaggio", "Gran Lavoratore", "In Forma", "Indipendente", "Intelligente", "Leale", "Media", "Meditech",
    "Modesto", "Netrunner", "Nomade", "Ottimista", "Pasticceria", "Paziente", "Perspicace", "Pesca", "Premuroso", "Razionale",
    "Rispettoso", "Rocker", "Silenzioso", "Solitario", "Speranzoso", "Spontaneo", "Sport", "Tecnico", "Tutore dell'Ordine", "Virtuoso"];
  t("Appuntamenti: Parole Chiave", "1d100", AD, "Le due Parole Chiave con cui il Garden (il match su Garden Dating della Ziggurat) si descrive nel profilo: tirare due volte. Il GM può cambiare la lista. " + adp(3),
    KW.map((k, i) => [[i * 2 + 1, i * 2 + 2], k]));
  t("Appuntamenti: Dove vi Incontrate", "1d20", AD, "Quartiere del primo appuntamento (nel DLC: pari o dispari, poi 1d10; qui 1-10 = pari, 11-20 = dispari). Poi si tira sulla tabella del quartiere. " + adp(4), [
    "Base Militare Norcal", "Watson Development", "New Westbrook", "Morro Rock", "Zona Dirigenziale", "Zona Industriale Heywood",
    "Heywood (Santo Domingo)", "Rancho Coronado", "Sobborghi (Outskirts)", "Perimetro Reclamato",
    "Little Europe", "Upper Marina", "Distretto Universitario", "Little China", "Vecchia Japantown", "La Valle",
    "Vecchia Zona di Combattimento", "South Night City", "Zona Calda", "Pacifica Playground",
  ]);
  const q = (name, p, hint, rows) => t(`Appuntamenti: ${name}`, "1d6", AD, `Che tipo di appuntamento. ${hint} ${adp(p)}`, rows);
  q("Base Militare Norcal", 4, "Il Garden è probabilmente legato alla Militech.", [
    "Poligono, per sfogare l'ansia da primo appuntamento.", "Percorso a ostacoli con le funi.", "Mensa della base, sorprendentemente buona.",
    "Assistere insieme a un'esercitazione.", "Film nel cinema della base.", "La partita di paintball più folle della tua vita."]);
  q("Watson Development", 5, "Forse legato a Petrochem o SovOil.", [
    "Festa nell'atrio di un megaedificio in costruzione.", "Museo del Petrolio della SovOil.", "Picnic aziendale nel parco vicino al Watson Central Cubelife.",
    "Izakaya a Kabuki.", "Incontro a sorpresa all'ingresso della Monorotaia ad Alta Sicurezza.", "Manifestazione del Rocker locale Lucius Rhyne."]);
  q("New Westbrook", 5, "Forse legato a Rocklin Augmentics o Network 54.", [
    "Pubblico in studio per uno show di Network 54.", "Pattinata vicino alla 1a Caserma dei Pompieri.", "Gala della Rocklin Augmentics nel suo campus.",
    "Arrampicata sulle scogliere sotto la WorldSat.", "Caccia a un furgone-ristorante sfuggente.", "Un drink al Bar dei Dirigenti."]);
  q("Morro Rock", 5, "Si prende il traghetto.", [
    "Test delle enormi porte della Catapulta Elettromagnetica Orbitale.", "Il posto migliore per i fuochi d'artificio.", "Pranzo alla mensa della Orbital Air.",
    "Dice di avere una barca ormeggiata lì.", "Uscita a quattro con un membro della sua Famiglia.", "Prima fila a un incontro illegale sotto il cantiere della Catapulta."]);
  q("Zona Dirigenziale", 6, "Garden pieno di soldi, forse un Corporativo in carriera.", [
    "Golf.", "Tennis su erba vera.", "Brunch nel suo locale preferito.",
    "Festa in piscina in una McMansion di Beaverville.", "Drink nella lounge del Country Club.", "Festa in maschera nella villa di un Corporativo morto da poco."]);
  q("Zona Industriale Heywood", 6, "Forse legato alla Zhirafa.", [
    "Ti mostra la sua ultima opera di street art.", "Laser tag nel parco uffici della Zhirafa.", "Speakeasy ricavato saldando dei container.",
    "Concerto industrial.", "Il suo posto fisso per il teriyaki.", "Combattimento tra droni (povere GRAF3)."]);
  q("Heywood (Santo Domingo)", 6, "Probabilmente ha amici tra i Nomadi.", [
    "Festa di strada.", "Sbronza di Smash al Metalstorm.", "Barbecue degli Aldecaldo.",
    "Giro in moto insieme.", "Il mole poblano di sua nonna.", "Festa all'East Cargo Village."]);
  q("Rancho Coronado", 7, "Forse un Corporativo di basso livello.", [
    "Colazione in una pancakeria.", "Al parco col suo cane, \"assolutamente vero\".", "Drink al pub del quartiere.",
    "Manicure e pedicure al mercato rionale.", "Un LARP.", "Wurstel alla grigliata aziendale."]);
  q("Sobborghi (Outskirts)", 7, "Probabilmente un Nomade.", [
    "Una camminata.", "Giro col girocottero prestato dalla Famiglia.", "A funghi (giura che è divertente).",
    "Tiro con l'arco.", "Fuoristrada nelle Badlands.", "Dice di conoscere una cascata nascosta."]);
  q("Perimetro Reclamato", 7, "Probabilmente un Reclamatore.", [
    "Bowling in un edificio abbandonato.", "Esplorazione urbana.", "Si aggregano i suoi amici più tardi.",
    "Petardi vecchi da tirare contro le auto abbandonate.", "Tacos dal furgone di un amico.", "Diner aperto ventiquattr'ore."]);
  q("Little Europe", 8, "Forse legato a Continental Brands o Danger Gal.", [
    "Corso di cucina col Kibble all'Oasis Megamart.", "Una preghiera alla Chiesa dei Santi Angeli.", "Serata pazza allo Short Circuit.",
    "Go-kart rosa shocking negli uffici della Danger Gal.", "Cena all'italiana.", "Vino nella lounge sul tetto di Camden Court."]);
  q("Upper Marina", 8, "Forse legato alla Ziggurat.", [
    "Partita allo Stadio McCartney.", "Moto d'acqua nella baia.", "Conferenza stampa e sfilata della Ziggurat.",
    "Un Johnny Silverhand all'Afterlife.", "Giro turistico in macchina (sperando che il motore regga).", "A pesca."]);
  q("Distretto Universitario", 8, "Lavora o studia all'università, o è legato alla Biotechnica.", [
    "Festa fuori campus alla University Cargo Bay.", "Passeggiata a Lake Park.", "Museo vivente della Biotechnica, l'unica serra geodetica aperta al pubblico.",
    "Ti mostra il suo progetto di ricerca.", "Sfida del Mega Kibbledog (in palio una maglietta).", "Concerto del dipartimento di musica."]);
  q("Little China", 9, "Zona di Combattimento: pronti a tutto.", [
    "Un drink al Forlorn Hope.", "Negozi e cibo di strada.", "Massaggio di coppia.",
    "Negozio dell'usato.", "Dim sum la domenica mattina.", "Mercato Notturno."]);
  q("Vecchia Japantown", 9, "Meglio venire con la corazza.", [
    "Picnic con vista sulla Zona Calda.", "\"Sushi\" sul nastro.", "Karaoke in un edificio di cemento con un'acustica ottima.",
    "Ti presenta il suo migliore amico.", "Una grande parata.", "Suo padre vuole conoscerti."]);
  q("La Valle", 9, "Probabilmente un Corporativo o un Tutore dell'Ordine.", [
    "A ballare al Club Atlantis.", "Visita guidata al municipio.", "Happy hour in un bar Eccellente.",
    "Pane fresco della panetteria del quartiere.", "Raccolta fondi per un politico.", "Serata all'opera."]);
  q("Vecchia Zona di Combattimento", 10, "Forse non è una buona idea.", [
    "Il Jesse James Kosher Deli, che vale il rischio.", "Sul tetto di un palazzo abbandonato per la vista.", "Lanciagranate contro mucchi di spazzatura.",
    "Graffiti con le bombolette.", "Sistemare il suo orto pensile abusivo.", "Girare per un centro commerciale abbandonato."]);
  q("South Night City", 10, "Forse è in una gang o ha amici in una.", [
    "Pranzo dopo che si è fatto tatuare.", "Abbronzatura in spiaggia.", "Entrare di nascosto a Playland by the Sea in barca.",
    "Ti presenta tutta la sua gang.", "Drink in un bar di vecchi Nomadi di Mare.", "Musica dal vivo in una palestra abbandonata."]);
  q("Zona Calda", 10, "Occasione per uscire con uno Scavver.", [
    "Tour storico delle rovine.", "Nottata al Totentanz.", "Esplorare un vecchio edificio corporativo.",
    "Aiutarlo a recuperare un pezzo di tecnologia d'epoca.", "Gara di auto leggermente radioattiva.", "Cena di razioni militari sotto il cielo rosso."]);
  q("Pacifica Playground", 11, "Divertimento senza uscire da Night City.", [
    "Ti fa provare la sua braindance preferita.", "Picnic nel parcheggio di Playland by the Sea.", "Dietro le quinte della Sala Concerti Holostravaganza.",
    "Conchiglie (e bossoli) in spiaggia.", "Giostre e Pineapple Madness Kibble, che c'è solo a Playland.", "Drag race sul molo."]);
  t("Appuntamenti: Com'è Andata", "1d10", AD, "Esito dell'appuntamento. " + adp(11), [
    [[1, 4], "Bell'Appuntamento: tira su Bell'Appuntamento (Inizio, Svolgimento, Fine, Solo Che...)."],
    [[5, 8], "Strano Appuntamento: tira su Strano Appuntamento (Inizio, Svolgimento, Fine)."],
    [[9, 10], "Bidone: il Garden non si presenta e non saprai mai perché. Si ricomincia o si lascia perdere per un po'."],
  ]);
  const g = (name, p, rows) => t(`Appuntamenti: ${name}`, "1d6", AD, `Il Garden... ${adp(p)}`, rows);
  g("Bell'Appuntamento (Inizio)", 11, [
    "Si apre un po': nuova Parola Chiave (ritira finché non ne esce una nuova).", "Ti parla di un amico: Tabella degli Amici (CPRED pag. 51).",
    "Ti racconta il suo lavoro da Edgerunner: Tabelle del Background del suo Ruolo (CPRED pagg. 54-69).", "Scopre subito che avete qualcosa in comune.",
    "Ha un pregio non scritto nel profilo (a tua scelta).", "È molto attraente, forse bioscolpito."]);
  g("Bell'Appuntamento (Svolgimento)", 12, [
    "Si apre ancora: nuova Parola Chiave.", "Si sfoga su un nemico: Tabella dei Nemici (CPRED pag. 51).",
    "Ti parla di una vecchia relazione: 1d10, pari finita bene, dispari Tabella della Tragica Storia d'Amore (CPRED pag. 52).",
    "Ti racconta della famiglia: Background Familiare (CPRED pag. 49).", "Ti fa un regalo da 20 E$ (Comune) scelto dal GM.", "Parla poco e ti ascolta."]);
  g("Bell'Appuntamento (Fine)", 12, [
    "Ti confida il suo scopo nella vita: Tabella dello Scopo nella Vita (CPRED pag. 53).", "Ti dà un consiglio utile scelto dal GM.",
    "Ti dice in cosa crede: Motivazioni e Rapporti (CPRED pag. 48).", "Gli piaci e vuole rivederti: vai direttamente a Il Seguito.",
    "Ti mostra un suo grande talento (un'Abilità a Base 16 scelta dal GM).", "Se ne va troppo presto per scoprire altro."]);
  t("Appuntamenti: Bell'Appuntamento (Solo Che...)", "1d10", AD, "Anche il miglior appuntamento ha un inghippo: tira un dado, se è pari non succede nulla, se è dispari tira qui. Il Garden... " + adp(13), [
    "Mangia in modo strano.", "Risponde due volte alle chiamate dei genitori.", "Parla continuamente dell'ex.",
    "Ha i vestiti sporchissimi e non gli importa.", "Riceve un sacco di chiamate sull'Agent.", "Non lascia la mancia.",
    "Ti mente su qualcosa di sé (decidi tu cosa).", "Arriva con mezz'ora di ritardo.", "All'inizio ti aveva scambiato per qualcun altro.",
    "Si stava ancora riprendendo da una ferita d'arma da fuoco."]);
  g("Strano Appuntamento (Inizio)", 13, [
    "Racconta le sue ultime tre storie finite male: tre tiri sulla Tragica Storia d'Amore (CPRED pag. 52).", "Non è la persona della foto del profilo.",
    "Si porta dietro un amico: Tabella degli Amici (CPRED pag. 51).", "È vestito in modo strano anche per Night City.",
    "È in una gang (scelta dal GM) e ne porta i colori.", "Ha tantissimo cyberware, troppo, e sembra fare scintille."]);
  g("Strano Appuntamento (Svolgimento)", 14, [
    "Va in bagno e non torna: si ricomincia o si lascia perdere per un po'.", "Scatena una rissa e la chiude in fretta (Base 16 in un'Abilità di combattimento scelta dal GM).",
    "Sta tutto il tempo sull'Agent: non scopri nulla.", "Adora lo Smash, troppo. Forse anche la Synthcoke.",
    "Ti parla dei suoi tre peggiori nemici: tre tiri sulla Tabella dei Nemici (CPRED pag. 51).", "Parla solo della famiglia: Background Familiare (CPRED pag. 49) e Crisi Familiare (CPRED pag. 50)."]);
  g("Strano Appuntamento (Fine)", 14, [
    "Gli piaci e vuole rivederti: vai direttamente a Il Seguito.", "Ti dice in cosa crede: Motivazioni e Rapporti (CPRED pag. 48).",
    "Ti mostra il suo portafortuna: Oggetto a Cui Tieni di Più (CPRED pag. 48).", "Ti dà un consiglio utile scelto dal GM.",
    "Ti regala 50 E$ di Droghe di Strada e/o munizioni, a scelta del GM.", "Se ne va troppo presto per scoprire altro."]);
  // ------------------------------------------------------------ Robe a Caso
  const KIB = ["Frizzante", "Chili Lime", "Proteine", "SportFlakes", "Pancake Extra-Morbido", "SportMix", "Fantasia di Frutta", "Popcorn", "Popcorn al Caramello", "Bacon Cheddar Dumpburger",
    "Kiwi", "Formaggio", "Limone e Zenzero", "Carne Aromatica", "Paprika", "Pizza all'Ananas", "Boost di Collagene", "Kibble XXL", "Mistero (nessuno sa che gusto abbia)", "Adobo"];
  t("Venti Sapori di Kibble", "1d100", "Robe a Caso", "Che gusto ha il Kibble trovato in tasca a un booster? DLC Robe a Caso, pag. 14.",
    KIB.map((k, i) => [[i * 5 + 1, i * 5 + 5], k]));
  // ------------------------------------------------------------ Night City Hook Book (solo inglese): 130 agganci per quartiere, riassunti
  const HK = "Night City Hook Book";
  const hk = (name, page, rows) => t(`Agganci: ${name}`, `1d${rows.length}`, HK, `Agganci per avventure nel quartiere (titolo originale tra parentesi). Molti nomi vengono dal manuale Night City 2045. DLC Night City Hook Book (solo inglese), pag. ${page}.`, rows);
  hk("Charter Hill", 2, [
    "(Cinema Verity) Un'aspirante star di braindance vuole lasciare di nascosto il suo film d'autore sulla scrivania di Magretta Cippolina, ma non sa muoversi senza farsi notare.",
    "(Cooking the Books) Il City Manager Symon Featherstonehaugh vuole materiale compromettente su un investigatore del NCPD che minaccia un controllo dei conti; oppure l'investigatore vuole vedere quei conti di nascosto.",
    "(Find Gavin) Gavin, l'host più richiesto del locale Anjelika, è stato rapito: i proprietari pagano bene per riaverlo sano e salvo.",
    "(Making a Connection) Un Media freelance vuole prove dell'appalto truccato tra il comune e l'agenzia di reclutamento Many Hands, di cui il City Manager è socio: bisogna infiltrarsi.",
    "(Seize the Light) Un uomo ha puntato i risparmi di famiglia sui corsi riservati della megachiesa Flow; il partner vuole sapere cosa succede dietro quelle porte.",
  ]);
  hk("Downtown", 2, [
    "(Be a Shame...) Un luogotenente della Famiglia Skiv vuole un grattacielo al posto del Café Bouchon; il proprietario non vende e la City Manager adora il locale. Convincerlo, o fermare gli Skiv per lei.",
    "(Chrome Shine Crimes) Dopo una lucidata al cyberarto da un lustrascarpe di strada, un PG ci trova una cimice che trasmette sulla CitiNet. Perché i ragazzini le installano?",
    "(Good Dirt) La proprietaria di Guns & Dolls ricatta un pezzo grosso della politica per pagarsi un costosissimo corpo da full borg steampunk: recuperare i dati, proteggerli o altro.",
    "(Fortune Telling) Una cartomante che consiglia il capo dell'Undertow assolda la Squadra perché un dirigente Continental Brands sia nel posto giusto al momento giusto e la \"profezia\" si avveri.",
    "(The Leak) Le Triadi hanno dirottato un carico per il Mercato di Mezzanotte di Mister K: lui sospetta una talpa e vuole qualcuno infiltrato nella sua organizzazione.",
  ]);
  hk("Zona Dirigenziale", 2, [
    "(Custody Dispute) Rogue vuole la chitarra che Johnny Silverhand le aveva promesso, ora nella villa di Kerry Eurodyne: furto pulito, nessun ferito.",
    "(Life's a Birch) Un dirigente SovOil ha piantato betulle sul confine col vicino della Petrochem, che le odia e non ha vie legali per toglierle. Vie illegali sì.",
    "(Losing to Lazarus) La Lazarus paga la Squadra per testare la sicurezza del quartiere: una settimana per entrare e mandare un video da una villa, e le guardie non sanno nulla.",
    "(The Name of the Game is Humiliation) Elezioni sporche per la presidenza del condominio dei dirigenti: due candidate vogliono aiuti negabili, ma niente violenza né grossi danni.",
    "(Valuable Garbage) La responsabile della nettezza urbana ha scoperto troppo dalla spazzatura di un dirigente che ora la vuole morta: va scortata fuori città.",
  ]);
  hk("The Glen", 3, [
    "(Best Served Cold) Il Fixer Rex Royale vuole cancellare l'esistenza ufficiale di un nemico con un virus nel database della Motorizzazione.",
    "(Corp on Corp Action) Raven Microcybernetics vuole il prototipo di nuova generazione della Rocklin e anche la sua inventrice.",
    "(Frame Job) La Squadra deve portare un \"regalo romantico\" in un consolato la notte prima di San Valentino: è una bomba, e la colpa ricadrà su di loro.",
    "(Killer Clowns) Un circo di Bozos vuole riaccendere la guerra contro i Julliard attaccando gli artisti di Night City Plaza, e assolda esterni; poi anche la Gilda Julliard cercherà protezione.",
    "(Reckoning Day) Una fazione dei Reckoner vuole far esplodere una bomba sporca nel Glen; il gran sacerdote paga per fermarli in silenzio.",
  ]);
  hk("Heywood Docks", 3, [
    "(Cube Life) Danger Gal vuole informazioni su un agente Arasaka nascosto nei box di Greenbox e cerca una Squadra abbastanza malmessa da sembrare inquilina.",
    "(Hunting for Hunter) Un piccolo pacco di valore è sparito dal molo: il portuale incaricato di cercarlo divide il compenso con chi lo aiuta.",
    "(Something Toxic This Way Comes) Un container senza proprietario si è aperto spargendo una melma che ha sciolto una guardia: la City Manager vuole sapere cos'è e da dove viene.",
    "(Submarine Heist) Uno scavver subacqueo ubriaco rivela dove sarebbe sepolto un sottomarino Hydrosubsidium d'anteguerra sul fondo del canale.",
    "(Tension on the High Seas) DT&R ha soffiato ai Thelas un contratto di trasporto Dynalar: i Thelas pagano per affondare il primo viaggio, DT&R per farlo arrivare.",
  ]);
  hk("Zona Industriale di Heywood", 4, [
    "(Diva Detail) Dopo gli incendi dolosi, le Digital Divas cercano sicurezza per il loro concerto di strada: occhio alla folla e via di fuga pronta.",
    "(Extraction) Un cybertecnico della Raven vuole passare alla Rocklin, ma la Raven non lo lascia andare: \"rapirlo\" dalla fabbrica.",
    "(Dognapping) I Toecutters hanno rubato per sbaglio anche il cane del capostazione e lo usano per ricattarlo; lui ha parecchi risparmi da spendere.",
    "(Missing Links) Le catene delle bici Yang's Wheels si rompono: Gabriel Yang sospetta un sabotaggio dell'Americar e vuole un'indagine discreta.",
    "(Skid Zone) Le Industrial Zone Skidz di roller derby sono a corto di giocatrici prima della partita contro le Unicorns: una settimana per imparare.",
  ]);
  hk("Zona Calda", 4, [
    "(700 9th Street) Chi possedeva immobili nella Zona Calda prima della bomba ne è ancora proprietario: Lucia Zskremsky vuole i registri di una vecchia agenzia immobiliare.",
    "(A Brand New Car!) Dritta di un cliente insolvente: nei sotterranei di un vecchio deposito auto un boss Maelstrom restaura da anni veicoli d'epoca.",
    "(Found Footage) Una livecaster di leggende urbane ha perso un collega entrato nella Zona Calda a filmare il \"Lurker\": trovarlo, o almeno il filmato.",
    "(The Holy Land) Il Cratere è sacro ai Reckoner, ma i Maelstrom scavano verso i sotterranei delle Torri Arasaka: entrambi pagano per aiuto.",
    "(Hot Zone Sherpas) L'urbex nella Zona Calda è di moda tra i ragazzini ricchi, che assoldano mercenari esperti per fare il lavoro pesante (e proteggerli).",
  ]);
  hk("Kabuki", 5, [
    "(Deliver with Tyger Eats) Consegne a domicilio pagate subito (e forse con qualcosa in più nel sacchetto), facendo attenzione ai Kanzaki.",
    "(Grand Theft Automated) Rubare una supercar dal deposito automatico Nakagawa: container corazzati, sistemi automatici e altro.",
    "(Kibble Wars) L'unico Oasis di Kabuki non riesce a battere la concorrenza e la Kibble Queen sceglie la violenza: lavorare per la Continental Brands o contro.",
    "(RefleKuma) I portachiavi dell'orsetto RefleKuma sono introvabili dopo che le celebrità li hanno sfoggiati: la caccia al carico è accesa.",
    "(Treason) La fazione Tyger Phoenix vorrebbe passare alla Famiglia Kanzaki; Shinobu II non può distruggerla apertamente e cerca esterni.",
  ]);
  hk("Little China", 5, [
    "(Chrome Crossed Out) Prendere l'atto di proprietà del terreno del Chrome Cross e poi distruggere il locale senza possibilità di ricostruirlo.",
    "(Finding the Finder) Ginkgo, il \"cercatore\" ufficiale di Little China, è sparito da sei giorni cercando un bambino: i mercanti del Hong Kong Market pagano per trovarlo.",
    "(It Belongs in a Library) La CEO di Hydrosubsidium ha comprato un raro commento ai Dialoghi di Confucio solo per far dispetto a un rivale: recuperarlo.",
    "(Seep Hunt) Un Gold Dragon pieno di cromo è caduto nella Seep durante un duello ed è uscito cyberpsicotico: va cacciato nelle fogne.",
    "(Virtex's Grand Opening) La sala giochi Virtex riapre, ma molti cabinati sono stati distrutti in una sparatoria: rubarne di nuovi costa meno.",
  ]);
  hk("Little Europe", 6, [
    "(Agents in Black) Padre Kevin ha accolto una ragazza fuggita da un centro di sperimentazione della Night Corp; strani agenti in nero girano intorno alla chiesa.",
    "(Drive Off the Clowns) I Bozos tormentano autisti e taxi della Red Cab: la compagnia paga per guidare i turni e fermare i pagliacci.",
    "(An Offer They Can't Refuse) Lynn Skiv, consigliera comunale, vuole distrutto il ristorante Soprano's che offende la sua famiglia, senza che si risalga a lei.",
    "(Rumors About Paradise) Qualcuno sparge voci di intossicazioni sul ristorante Paradiso Terrestre: lo chef vuole sapere chi.",
    "(Wolfnapping) Bodyweight paga per rapire, illeso, un Cyberlupo modificato della Biotechnica che fa la guardia in una riserva forestale.",
  ]);
  hk("New Westbrook", 6, [
    "(Blood Will Tell) Dopo una fuga di dati al locale Dilly's, un ricercatore di Net54 vuole sapere che fine fanno i dati genetici dei test rapidi.",
    "(Burning Down the District) Una serie di incendi ha fatto decine di morti; la City Manager promette azione e si parla di un piromane.",
    "(Retrieve the AV) Un AV della Aerocab è stato rubato: la paga dipende dalle condizioni in cui viene restituito.",
    "(Tomb Raiders) Un Rocker è sepolto a Seral Grove con un chip pieno di inediti: ex partner, familiari e altri vogliono quel tesoro.",
    "(With Friends Like These) Una serie di morti per arresto cardiaco ha un punto in comune: tutti usavano l'ultima generazione di partner SAAI della Virtual Variety.",
  ]);
  hk("Base Militare NorCal", 6, [
    "(Helping Out Henshaw) Un caporale spaccia nella base droga dei Piranhas, ma ha un problema con la fornitura e serve aiuto.",
    "(Sneaky Salvage) Un Fixer crede di sapere dove è affondata una nave da guerra Militech: arrivarci per primi vale una fortuna in armamenti.",
    "(Surplus Sale) Quando la Militech allestisce il Mercato Notturno delle eccedenze nel parcheggio, la sicurezza degli uffici si allenta (cecchini a parte).",
    "(Two Crew Job) Una Squadra famosa deve rubare un aereo d'attacco dalla base e assolda i PG come diversivo o supporto all'interno.",
    "(The Very Model) Un generale in declino vuole un impianto sperimentale della Rocklin che non è in vendita.",
  ]);
  hk("North Heywood", 7, [
    "(The Haywire Conspiracy) I robot da allenamento di una palestra sono usati per contrabbandare dati cifrati: scoprire chi c'è dietro.",
    "(Mini-Corporate War) La Dynalar sembra in difficoltà e le altre Corp girano come squali: dirigenti cercano esterni per colpi e acquisizioni ostili.",
    "(Nomad Trouble) Al Place of Rest della Famiglia Navad si parla di molestie organizzate contro i Nomadi: aiutarli vale amicizie preziose.",
    "(Secrets of Haven) Un cliente famoso della Haven Spa è sparito dopo una ricalibrazione neurale: la spa o la famiglia vogliono ritrovarlo in silenzio.",
    "(Strings Attached) Il City Manager \"Big Deal\" Delvecchio ha sempre qualche lavoretto negabile, come trovare fango sulla gang 6th Street.",
  ]);
  hk("Vecchia Zona di Combattimento", 7, [
    "(Assault on Substation 12) Gli Iron Sights vogliono far saltare l'unica sottostazione elettrica funzionante del quartiere per seminare caos.",
    "(District Beautification) Un'insegnante vuole erba sintetica Biotechnica per la Terrazza e la pagherebbe a chi la \"recupera\" da Charter Hill.",
    "(Feeding the Ashes) La clinica di Phoenix Redwyne ha sempre bisogno di qualcosa: paga, o baratta cure in cambio di forniture.",
    "(Hunt Security) I Kill Krashers vogliono rovinare la prossima caccia al cervo; Brick Coleman paga per fermarli.",
    "(Kibble Addiction) Due seguaci di Brick sono passati a lavorare al Kibble Kirkle: dietro c'è una setta che corregge alcuni sacchetti di Kibble.",
  ]);
  hk("Vecchia Japantown", 8, [
    "(Boosting the Body Lotto) Gli scontri tra gang si stanno calmando e la Corp del Body Lotto ci perde: vuole qualcuno che riaccenda la guerra.",
    "(Highway Robbery) La scorta dei camion delle fabbriche Segotari e Sanroo è sguarnita: rapinarli o proteggerli.",
    "(Golden Week) La signora Suzuki vuole personale e protezione per la sua bottega durante la Golden Week, e una Squadra costa meno.",
    "(Old Secrets) Un libro di foto storiche di Night City contiene qualcosa che imbarazza l'eredità di Richard Night: la Night Corp non vuole che esca.",
    "(Rigging the Game) Stagione di tornei del gioco di carte di Elflines Online: tenere i rivali di un partecipante lontani dal negozio.",
  ]);
  hk("Sobborghi (Outskirts)", 8, [
    "(Escort Job) Scortare un'autocisterna di CHOOH2 fino a una stazione Petrochem o SovOil, mentre tutti provano a dirottarla.",
    "(Farm to Table) La Biotechnica spia una fattoria per coglierla in violazione del contratto: contrabbandare la verdura fino ai ristoranti di lusso.",
    "(Grandmother's Ring) L'anello della nonna per la proposta di un dirigente è finito per sbaglio nella spazzatura raccolta dai camion.",
    "(Highrider Lost) Un Highrider ha perso al poker il biglietto per tornare in orbita: paga per essere imbarcato di nascosto.",
    "(Tunnel Snake) Qualcosa nelle profondità della miniera Pol-Bud uccide gli operai e rompe i macchinari: cyberpsicotico, sabotatori o peggio?",
  ]);
  hk("Pacifica Playground", 9, [
    "(Extra Flaire) Un amico (o un PG) esce dalla clinica Flaire col nuovo corpo da full borg Gemini e comincia a comportarsi in modo strano.",
    "(Gang Warfare) Piranhas e Voodoo Boys si contendono la droga: ognuno paga esterni per chiudere un laboratorio dell'altro.",
    "(Haunted House) In attesa di un lavoro la Squadra alloggia al Playhouse, dove incidenti e rumori strani fanno pensare a un fantasma.",
    "(Ticket to Paradise) Ogni martedì un drone sceglie un passante per il reality What Would You Do?!?, con prove pericolose e premi enormi.",
    "(Virus Delivery System) Un capitano Militech vuole il contratto di sicurezza di Playland: caricare un virus nei droni della concorrenza perché si schiantino sui clienti.",
  ]);
  hk("Porto di Night City", 10, [
    "(Amazing Transport) Mr. Amaze ha trovato materiale nucleare in un carico e nemmeno lui può venderlo al pubblico: serve un trasporto discreto.",
    "(Bar Fight) Più un incontro che un aggancio: il Rusty's Dive Shack è fatto apposta per una rissa da bar.",
    "(High Value Target) Recuperare un oggetto Superlussuoso in uno dei 3.000 container della nave OGV Lund, a Flotsam.",
    "(Salvage Claim) Due specialisti di carichi perduti hanno le coordinate di una nave cargo della 4a Guerra Corporativa, ma non sono gli unici.",
    "(Train Robbery) I treni merci in partenza dal porto sono prede perfette: cowboy DeadWoods, sicurezza e altri rapinatori.",
  ]);
  hk("Rancho Coronado", 10, [
    "(Blockage) Il comune ha deviato l'acqua dall'autolavaggio degli Albino Alligators: il capo Big Bruno vuole una Squadra per rimediare.",
    "(Converting the Culms) La Biotechnica vuole il bambù mutante dei Culms, ma una dirigente locale si oppone.",
    "(Factory Direct) Le maquiladoras sono al centro di guerre tra marchi di moda, criminali e produttori rivali: sabotaggi e furti di progetti.",
    "(The Old NET) Secondo Nostradamus, sotto le rovine della Digital Divinity potrebbe esserci un collegamento funzionante alla Vecchia Rete.",
    "(Steel Salvation) Forze corporative hanno razziato una carovana degli Steel Vaqueros portando via tutto il carico: perché?",
  ]);
  hk("Perimetro Reclamato", 11, [
    "(Boosters MIA) I dipendenti del Booster Bistro, ex booster in cerca di una seconda occasione, arrivano tardi o spariscono.",
    "(Election Season) Uno dei candidati City Manager chiede alla Squadra di aiutarlo a vincere.",
    "(My Kingdom for a (Steel) Horse) Misteriose razzie sui ricambi bloccano le riparazioni della NCART: Santos Dorado vuole sapere chi è.",
    "(NCART Fever) Quattro passeggeri della linea rossa si sono dati fuoco in un mese; i Dorado pensano a un piano per screditare la NCART.",
    "(Random Violence) Venerdì sera i Kill Krashers arrivano in Benko Avenue su una Punkorazzata: combattere, fuggire o guardare lo spettacolo.",
  ]);
  hk("Santo Domingo", 11, [
    "(False Wolf) Qualcuno si spaccia per un Lobo, gli élite degli Aldecaldo, per ottenere lavori; Izzy Lobo conosce tutti e non è uno di loro.",
    "(Metal Murder) All'alba, al MetalStorm, un cliente full borg seduto nell'angolo non si sveglia: è morto.",
    "(Sinking Ship) Il fratellino del capo dei Rat Kings ha rubato droga al Cartello El Norte; la gang non può reggere la vendetta.",
    "(Snakes on the Train) Il Cartello El Norte vuole contrabbandare via treno, ma i Branchi della Snake Nation che li gestiscono rifiutano: fare pressione o proteggerli.",
    "(Woodchipper's Block Party) Al Mercato Notturno di Woodchipper mancano uomini per la sicurezza: serve aiuto.",
  ]);
  hk("South Night City", 12, [
    "(Bookmobile) Dei Reclamatori hanno trovato un vecchio bibliobus pieno di libri ammuffiti: Nostradamus lo ha comprato e serve portarlo in città.",
    "(Cops vs Zoners) Il NCPD vuole un infiltrato nel movimento Zoner; oppure gli Zoner vogliono scoprire chi è la spia.",
    "(Finding Joy) Un altro City Manager ha rapito Melinda Joy, unico punto debole di Garven Haakensen, per controllarne il voto in consiglio.",
    "(Missing Persons) Spariscono residenti; sulla scena, i resti di una GunMart Smart Special e graffiti da circo.",
    "(The Slam-a-thon) Torneo senza regole allo Slammer: ogni gang e Squadra manda il suo campione.",
  ]);
  hk("Distretto Universitario", 12, [
    "(5 Minutes and 29 Seconds) I Philharmonic Vampyres vogliono dirottare tutte le frequenze dell'isola per trasmettere un suono fastidioso, come performance artistica.",
    "(Broadcast Interrupted) Un segnale pirata interrompe NCU Radio con l'audio di un famoso dirottamento del 1987 e poi sparisce.",
    "(Creeping Vines) Dopo un'esplosione al campus Biotechnica, rampicanti capaci di spaccare il cemento crescono ovunque.",
    "(Out for Justice) Una Princess of Justice non è tornata a casa: la capa Adorable chiede di cercarla, ma lei non vuole essere salvata.",
    "(Protesting the Kosmos) Una clinica di strada vuole un macchinario medico del Kosmos Hospital: il Fixer ha un piano che usa una protesta come copertura.",
  ]);
  hk("Upper Marina", 12, [
    "(Animal Collector) Un collezionista eccentrico vuole proprio la Zhirafa GRAF3 che posò l'ultima trave del Convention Center.",
    "(Bird Hunt) Una massaggiatrice ha visto una rarissima statuina Goosetopia di Kerry Eurodyne in una scultura cinetica e baratterebbe molto per averla.",
    "(Going Up/Going Down) La costruzione del Megaedificio H8 divide il quartiere tra contrari e favorevoli: entrambi pagano per sabotare o proteggere.",
    "(A Roof With a View) I tifosi costruiscono piattaforme traballanti sul tetto dei McCartney Cubes per vedere le partite; lo stadio non gradisce.",
    "(Water Wars) Un taxi acquatico WaveMo è finito a pezzi sulla riva dopo che gli Skiv hanno investito in un concorrente.",
  ]);
  hk("Watson Development", 13, [
    "(Chicken Tonight) La serata annuale del mafé di un ristorante dell'Africa occidentale è tutta prenotata e la gente pagherebbe una fortuna per un posto.",
    "(Do You Accept the Quest?) Giocatori fanatici di Elflines Online pagano una Squadra per entrare nei server del gioco e cambiare qualcosa.",
  ]);
  // ------------------------------------------------------------ Screamsheet Generator (solo inglese): frammenti d'articolo riscritti in breve
  const SS = "Screamsheet Generator";
  const ssd = (pag, what) => `${what} Si tira una volta su Introduzione, Corpo e Conclusione, poi si sceglie il titolo indicato dalla Conclusione e si riempiono i campi tra parentesi quadre con nomi della campagna. Ritirare o riscrivere ciò che non torna. DLC Screamsheet Generator (solo inglese), pag. ${pag}.`;
  t("Screamsheet: Tipo di Articolo", "1d6", SS, ssd(4, "Tabella A: tipo di articolo da generare."), [
    [[1, 2], "Notizia Flash! (violenza e incidenti): tabelle Notizia Flash"],
    [[3, 4], "Sotto le Luci al Neon! (spettacolo e gossip): tabelle Luci al Neon"],
    [[5, 6], "Cercasi! (annunci di lavoro): tabelle Cercasi"],
  ]);
  t("Screamsheet: Notizia Flash - Introduzione", "1d6", SS, ssd(5, "Tabella B1."), [
    "Ricordate [Nome 1], [ruolo] di [Gruppo 1], sparito [numero] settimane fa dopo [incidente] a [luogo]? Nonostante la taglia offerta da [Gruppo 1], nessuna novità.",
    "\"È successo tutto in un attimo!\", dicono i testimoni di quanto accaduto [giorno] [momento della giornata].",
    "\"Non potevamo prevederlo\": così il portavoce di [Gruppo 1] dopo il disastro.",
    "[Quartiere] ha più guai del solito: la battaglia tra [Gruppo 1] e [Gruppo 2] della settimana scorsa era solo l'inizio.",
    "Alla fine è successo, choomba: la rivalità tra [Gruppo 1] e [Gruppo 2] che seguiamo da settimane è esplosa.",
    "Le tensioni tra [Gruppo 1] e [Gruppo 2] sono scoppiate a [quartiere]: pochi minuti di scontro, conseguenze tragiche.",
  ]);
  t("Screamsheet: Notizia Flash - Corpo", "1d6", SS, ssd(6, "Tabella B2."), [
    "[Nome 1] è sulla bocca di tutti da settimane, grazie a [imprese].",
    "Ieri notte, dopo una sparatoria con [Gruppo 2], uomini di [Gruppo 1] hanno portato via in fretta un [professione] malconcio di nome [Nome 1]. I nostri reporter li hanno persi nel traffico.",
    "Una mezza dozzina di [membri di Gruppo 2] ha assaltato un [luogo o veicolo] sorvegliato; [membri di Gruppo 1], tra cui [ruolo] [Nome 1], hanno risposto al fuoco, ma non abbastanza in fretta da evitare gravi danni.",
    "[Luogo] è da sempre [aggettivo] e si dice che [Gruppo 1] ci faccia arrivare [cose]. [Forze dell'ordine] hanno indagato più volte senza prove; \"Non sono affari loro\", disse il portavoce di [Gruppo 1].",
    "Fonti interne: [Gruppo 1] assume [professione] da mesi, senza fare troppe domande, e ha accumulato [tipo di oggetto] in un suo [tipo di luogo] a [quartiere].",
    "Sparatoria a [luogo] tra [Gruppo 1] e [Gruppo 2]: i pochi testimoni rimasti avrebbero detto qualsiasi cosa per qualche eurodollaro e nessuno sa chi ha cominciato. Di sicuro [ruolo] [Nome 1] è rimasto ferito.",
  ]);
  t("Screamsheet: Notizia Flash - Conclusione", "1d6", SS, ssd(7, "Tabella B3; tra parentesi i titoli suggeriti."), [
    "[Gruppo 1] dice di aver portato [Nome 1] in un luogo sicuro e segreto: le sue condizioni restano un mistero, ma guarirà; nel frattempo lo sostituisce [Nome 2]. (Titolo NF1)",
    "Aggiornamento: [Nome 1] è morto, circostanze ignote. [Gruppo 1] invita chi vuole \"fare la cosa giusta\" a [luogo] stanotte: veglia o linciaggio? (Titolo NF2)",
    "Quando sono arrivate [forze dell'ordine], [membri di Gruppo 2] erano già spariti lasciando nove morti, quattro passanti. [Gruppo 1] offre una taglia: chiedere a [Nome 2] a [luogo]. (Titolo NF3)",
    "[Gruppo 1] ha riportato l'ordine da solo, rifiutando l'aiuto di [forze dell'ordine]: \"Che si facciano gli affari loro\". Seguiranno aggiornamenti. (Titolo NF3 o NF4)",
    "[Gruppo 2] stava per assaltare il [tipo di luogo] ma si è ritirato in fretta, forse per l'arrivo dei rinforzi di [Gruppo 1]. Un testimone ha visto uno di loro fuggire con una valigetta di metallo. (Titolo NF3, NF5 o NF6)",
    "Peggio ancora: un drone [aggettivo] nella base di [Gruppo 2] si è attivato e ha distrutto auto, passanti e una facciata prima che [Gruppo 3] lo fermasse. Il portavoce: \"L'innovazione comporta rischi\"; risarcimenti a chi firma le liberatorie. (Titolo NF4)",
  ]);
  t("Screamsheet: Notizia Flash - Titolo", "1d6", SS, ssd(7, "Tabella B4: titoli NF1-NF6."), [
    "NF1: [Nome 1] trovato vivo!",
    "NF2: [Nome 1] trovato morto!",
    "NF3: Sparatoria a [luogo]!",
    "NF4: Drone impazzito semina il panico a [quartiere]!",
    "NF5: Tragedia a [quartiere]!",
    "NF6: La rivalità tra [Gruppo 1] e [Gruppo 2] diventa guerra!",
  ]);
  t("Screamsheet: Luci al Neon - Introduzione", "1d6", SS, ssd(8, "Tabella C1."), [
    "[Nome 1] continua a stupirci: il nuovo progetto potrebbe essere il più grande di sempre!",
    "Siamo abituati alle provocazioni di [Nome 1], ma il nuovo [tipo di media] è il più discusso di tutti.",
    "Le frecciate tra [Nome 1] e [Nome 2], un tempo [relazione], sono diventate una faida dopo [incidente].",
    "Il vostro cronista preferito ha scavato ancora su [incidente] a [luogo], e salta fuori un legame succoso con [Nome 1]!",
    "[Nome 2] ci ripensa dopo [tipo di evento] del weekend: secondo [Nome 1], [disastro] che ha travolto [luogo] era solo uno scherzo tra le loro crew.",
    "Ieri sul Data Pool è uscito [tipo di media] con un'anteprima del nuovo lavoro di [Nome 1].",
  ]);
  t("Screamsheet: Luci al Neon - Corpo", "1d6", SS, ssd(9, "Tabella C2."), [
    "[Nome 1], famoso per [imprese], ci ha dato un'anteprima del suo prossimo colpo.",
    "I fan chiamano il nuovo [tipo di media] [aggettivo] e [aggettivo]; il critico [nome del critico] invece ha scritto che qualcuno dovrebbe far saltare [locale] prima che [Nome 1] torni in scena.",
    "[Nome 2] ha interrotto [tipo di evento] per urlare al mondo i difetti di [Nome 1], da [lamentela meschina] a [reato]. Risposta: \"Peccato che non superino quanto sono bravo\".",
    "Il [relazione] di [Nome 2] ha fatto irruzione a [evento] di [Nome 1]: due minuti e tredici secondi prima che la sicurezza lo trascinasse via, abbastanza per oscurare lo spettacolo.",
    "\"È il bizzzz, choomba\", ha detto [Nome 1] a [nome del reporter]. \"Tutta questa attenzione ti fa fare pazzie.\"",
    "Il nuovo [tipo di media] di [Nome 1] divide: \"Lo seguo da sempre, non posso credere che faccia una cosa così\", dice il fan [nome del fan].",
  ]);
  t("Screamsheet: Luci al Neon - Conclusione", "1d6", SS, ssd(10, "Tabella C3; tra parentesi i titoli suggeriti."), [
    "Sorpresa: [Nome 1] ci ha svelato i piani per [imprese]. C'è qualcosa che non sa fare? Intervista esclusiva la settimana prossima. (Titolo NL1 o NL2)",
    "I critici sparlano, ma è il loro mestiere. (Titolo NL1, NL2 o NL6)",
    "Non piacerà a tutti, ma i numeri parlano chiaro: [Nome 1] potrebbe essere la prossima star. (Titolo NL1, NL2 o NL6)",
    "Ci sono segreti oscuri dietro l'ascesa di [Nome 1]? Esclusiva nel numero di [giorno]. (Titolo NL3, NL4 o NL5)",
    "I fan si chiedono solo una cosa: cosa farà ora [Nome 2]? (Titolo NL3, NL4 o NL5)",
    "Il nuovo [tipo di media] è uscito prima del tempo e incompiuto; [Nome 1] medita vendetta contro chi l'ha diffuso. Finirà in violenza? (Titolo NL6)",
  ]);
  t("Screamsheet: Luci al Neon - Titolo", "1d6", SS, ssd(10, "Tabella C4: titoli NL1-NL6."), [
    "NL1: [Nome 1] colpisce ancora!",
    "NL2: [Nome 1] sfonda!",
    "NL3: Scandalo a [luogo]!",
    "NL4: Il mistero si infittisce! Crescono le voci su [incidente]!",
    "NL5: [Nome 1] racconta tutto!",
    "NL6: [Tipo di media] trapelato, fan in delirio!",
  ]);
  t("Screamsheet: Cercasi - Introduzione", "1d6", SS, ssd(11, "Tabella D1."), [
    "Sei veloce e discreto? Sai portare tanta roba? [Gruppo 1/Organizzazione] cerca te!",
    "Conosci [quartiere] come le tue tasche e non ti perdi mai? Trasforma quello che sai in eurodollari.",
    "Basta il tuo sguardo a far cambiare idea ai doomba? Fermi i deboli con una flessione dei muscoli?",
    "Le parole sono la tua arma e resti impassibile anche quando ti insultano? Ti servono soldi in fretta?",
    "Cercasi accompagnatori per [professione] importante agli eventi mondani: far divertire il cliente e riportarlo a casa intero. Bisogna sapersi vestire da soli.",
    "Sei velocissimo e sai quali scorciatoie prendere? [Professione] importante cerca supporto per un evento. Equipaggiamento proprio.",
  ]);
  t("Screamsheet: Cercasi - Corpo", "1d6", SS, ssd(11, "Tabella D2."), [
    "Lavoro facile, ma gli ultimi tre geni non ce l'hanno fatta. Paghiamo bene chi non ci fa perdere tempo.",
    "Discrezione assoluta: chi si vanta del lavoro fatto non si vanterà a lungo.",
    "Allora [Gruppo 1/Attività] ha bisogno di te!",
    "Solo i migliori. Ci riserviamo il diritto di sparare a chi ci fa perdere tempo.",
    "Requisiti: buon gusto nel vestire, buone maniere, conoscenza di [campo].",
    "Richiesto multitasking; possibilità di carriera per chi regge la pressione.",
  ]);
  t("Screamsheet: Cercasi - Conclusione", "1d6", SS, ssd(12, "Tabella D3; tra parentesi i titoli suggeriti."), [
    "Pensi di essere tu? Dimostralo. Se sbagli sei solo: scommettiamo solo sui vincenti. (Titolo HW1, HW2, HW4, HW5 o HW6)",
    "Fai un buon lavoro e avrai biglietti per [evento] tutto esaurito con [artista o squadra]. Contatta [Nome 1]. (Qualsiasi titolo)",
    "Parla con [Nome 1] a [luogo] e cita questo annuncio per un bonus d'ingaggio. (Qualsiasi titolo)",
    "Pensi di farcela? Vieni a [luogo] il [data e ora], preparato: ti metteremo alla prova. (Titolo HW3 o HW4)",
    "Paga facile, e bonus se fai fare bella figura a [Gruppo 1/Organizzazione]. Contatta [Nome 1]. (Titolo HW1, HW4, HW5 o HW6)",
    "Interessato? Passa da [luogo] dopo la chiusura. Vieni armato: se non arrivi vivo non ci servi. (Qualsiasi titolo)",
  ]);
  t("Screamsheet: Cercasi - Titolo", "1d6", SS, ssd(12, "Tabella D4: titoli HW1-HW6."), [
    "HW1: Cercasi aiuto per \"consegne\"!",
    "HW2: Cercasi buttafuori a [luogo]",
    "HW3: Cercasi qualcuno con un minimo di discrezione",
    "HW4: Ti servono soldi in fretta? Noi vogliamo crescere.",
    "HW5: Cercasi aiuto per un lavoretto",
    "HW6: Cercasi [professione]",
  ]);
  // ------------------------------------------------------------ Single Player Mode+ (solo inglese): 22 tabelle prese dalle vecchie edizioni
  const SP = "Single Player Mode+";
  const sp = (name, formula, page, rows, note = "") => t(name, formula, SP, `Tabella adattata dalle vecchie edizioni di Cyberpunk.${note} DLC Single Player Mode+ (solo inglese), pag. ${page}.`, rows);
  sp("PNG: Motivazione", "1d10", 2, ["Desiderio di ricchezza.", "Desiderio di ricchezza.", "Desiderio di legami con gli altri.", "Desiderio di potere.", "Onore personale.", "Senso del dovere.", "Amore per il piacere.", "Amore per l'ordine.", "Odio o desiderio di vendetta.", "Egocentrismo."]);
  sp("PNG: Competenza", "1d10", 2, [[[1, 2], "Del tutto incompetente"], [[3, 3], "Un po' inetto"], [[4, 6], "Normalmente capace"], [[7, 8], "Competente"], [[9, 9], "Molto competente"], [[10, 10], "Brillante"]]);
  sp("PNG: Aggressività", "1d10", 2, [[[1, 2], "Molto prudente"], [[3, 4], "Prudente"], [[5, 6], "Neutrale"], [[7, 8], "Aggressivo"], [[9, 9], "Molto aggressivo"], [[10, 10], "Berserker"]]);
  sp("Perché Odia l'Organizzazione?", "1d6", 2, [
    "L'organizzazione è responsabile della morte di una persona cara.",
    "L'organizzazione non ha rispettato un accordo.",
    "L'organizzazione ha cercato di ucciderlo in passato.",
    "L'ha ostacolata in passato e da allora lo perseguita.",
    "Equipaggiamento difettoso fatto, venduto o fornito dall'organizzazione ha ferito o ucciso una persona cara.",
    "Faceva parte di un gruppo assorbito o distrutto dall'organizzazione.",
  ]);
  sp("Professione degli Highrider", "1d100", 3, [[[1, 25], "Operaio (Workganger)"], [[26, 35], "Personale di supporto"], [[36, 55], "Tecnico/Medtech"], [[56, 60], "Dirigente"], [[61, 66], "Sicurezza"], [[67, 72], "Marine"], [[73, 78], "Pilota di shuttle"], [[79, 84], "Pilota di OTV"], [[85, 89], "Pilota militare"], [[90, 90], "Scavver"], [[91, 94], "Artista"], [[95, 100], "Funzionario governativo"]]);
  sp("Livello delle Intelligenze Artificiali", "1d10", 3, [
    [[1, 1], "Senza mente: esegue il programma senza discutere e senza curarsi delle conseguenze."],
    [[2, 2], "Funzioni di base, come un uccellino o un criceto: riconosce minacce e regali evidenti."],
    [[3, 4], "Come un cane: prende da solo decisioni semplici."],
    [[5, 5], "Come un bambino: poca concentrazione, fatica con i concetti difficili."],
    [[6, 7], "Come un adulto: lavora bene con poche istruzioni e agisce da sola."],
    [[8, 9], "Avanzata: più intelligente e capace della maggior parte degli umani."],
    [[10, 10], "Aliena: del tutto incomprensibile per gli umani."],
  ]);
  sp("Incontri in Metropolitana", "1d10", 3, [
    "Qualcuno ha urinato sul pavimento, che ora è scivoloso.",
    "La folla è così fitta che è difficile muoversi nel vagone.",
    "Qualcuno alza al massimo il volume della radio.",
    "Il treno prende una curva e tutto il vagone ondeggia.",
    "Un choomba gigantesco si è piazzato in mezzo al vagone e non si sposta; non c'è spazio per passare.",
    "Un ragazzo chiede alla Squadra un parere sulla maglietta da mettere per un appuntamento.",
    "Un mendicante si para davanti a un Edgerunner e chiede soldi.",
    "La porta verso il vagone successivo è bloccata.",
    "Un ragazzo di strada soffia una nuvola di droga stordente proprio mentre passa un Edgerunner.",
    "Un passeggero prova a sfilare un oggetto dalla tasca di un Edgerunner.",
  ]);
  sp("Incontri su un Mezzo di Trasporto", "1d6", 3, ["Equipaggio al lavoro.", "Passeggeri.", "Sicurezza.", "Un artista, forse famoso.", "Un vecchio nemico (dal Percorso di Vita).", "Un vecchio amico (dal Percorso di Vita)."]);
  sp("Incontri sulla Strada", "1d6", 4, [
    [[1, 1], "Gruppo amichevole che viaggia in senso opposto: disposto a dividere il campo."],
    [[2, 2], "Gruppo amichevole che va nella stessa direzione: disposto a viaggiare insieme."],
    [[3, 4], "Gruppo indifferente."],
    [[5, 5], "Gruppo ostile, ma non attacca per primo."],
    [[6, 6], "Gruppo ostile che scambia la Squadra per nemici."],
  ]);
  sp("Incontri in un Edificio Corporativo", "1d6", 4, ["Stanza vuota.", "Personale di servizio (custode, segretario, ecc.).", "Dirigente (Exec, impiegato, ecc.).", "Personale tecnico (tecnico di laboratorio, ricercatore, ecc.).", "Sicurezza.", "Drone o torretta."]);
  sp("Tempo in Mare Aperto", "1d6", 4, [
    "Vento forte: difficile tenere la rotta.",
    "Onde e vento: difficile muoversi sul ponte.",
    "Ondata improvvisa: rischio di finire fuori bordo.",
    "Acqua alta: la stiva si allaga.",
    "Tromba marina! Bisogna allontanarsi; la nave può subire danni.",
    "Acque calme.",
  ]);
  sp("Rottami e Spazzatura", "1d10", 4, ["Una piccola TV con lo schermo sfondato.", "Un sacchetto di Kibble mangiato a metà.", "Una lattina di bibita.", "Attrezzatura per drogarsi usata.", "Un cadavere.", "Uno screamsheet buttato via.", "Qualche vecchio bossolo.", "La carta di un fast food.", "Una gomma da masticare.", "Un Chip di Memoria bruciato."]);
  sp("Dove è Nascosta la Cimice", "1d10", 4, ["Dietro un quadro.", "Sotto un soprammobile.", "In una presa elettrica.", "Sotto un mobile.", "Attaccata al letto.", "Dietro il water.", "Sullo stipite di una porta.", "Sotto il lavandino.", "Nel soffione della doccia.", "Dentro una lampada."]);
  sp("Elementi della Vita Cyberpunk", "1d10", 5, [
    "Neon: non sono mai troppi.",
    "Pannelli solari: su ogni tetto, davanzale e persino sulle auto.",
    "Vapore: dagli sfiati sui tetti e dai tombini.",
    "Schermi video: pubblicità e monitor ovunque.",
    "Claustrofobia: folle, capsule per dormire, traffico.",
    "Internazionalità: tutto arriva da qualche altra parte.",
    "Marchi: è un mondo corporativo, tutto ha un copyright.",
    "Squallore: sporco, grasso, ruggine, spazzatura.",
    "Iperattività: energia disperata, sempre a un passo dall'esplodere.",
    "Tecnologia, prima di tutto.",
  ]);
  sp("Una Notte Calda in Città", "1d10", 5, ["Rivolte, proteste o comizi improvvisati.", "Maltempo: monsone, tempesta di sabbia?", "Grandi incendi.", "Parate (Giornata di Gratitudine Corporativa?).", "Blackout e guasti della tecnologia pubblica.", "Concerti o manifestazioni spontanee.", "Corse clandestine, di solito di notte.", "Reclutamento delle gang e rave.", "Eventi sponsorizzati dalle Corp: dimostrazioni e anteprime di prodotti.", "Artisti di strada, imbonitori e oratori sulla cassetta."]);
  sp("Suoni nella Notte", "1d10", 5, [
    "Vroom!!! Un AV passa sopra le teste.",
    "Clacson, stridore, schianto: un incidente stradale qui vicino.",
    "Ratti che frugano nei bidoni del vicolo.",
    "Bang! Bang! Una sparatoria da un'auto in corsa.",
    "Un urlo: qualcuno cade da un palazzo. Spinto o si è buttato?",
    "Aiuto! Qualcuno in pericolo.",
    "Due venditori ambulanti litigano a suon di parolacce.",
    "Un tipo pieno di cromo con uno stereo grande come una valigia.",
    "Una sirena della polizia sfreccia via.",
    "Un distributore pubblicizza a tutto volume le sue bibite Triti-Fizz.",
  ]);
  sp("Deviazione (Dove Cade)", "1d6", 5, [[[1, 2], "Cade prima del bersaglio."], [[3, 4], "Cade oltre il bersaglio."], [[5, 5], "Cade a destra del bersaglio."], [[6, 6], "Cade a sinistra del bersaglio."]]);
  sp("Reazioni da Film d'Azione", "1d6", 5, ["Il bersaglio urla, agita le braccia e cade.", "Il bersaglio si affloscia come una bambola di pezza.", "Il bersaglio gira su se stesso e cade.", "Il bersaglio si stringe la ferita, barcolla e cade.", "Il bersaglio fissa la ferita con aria stupita, poi cade.", "Il bersaglio si accascia a terra gemendo."], " Solo descrittiva.");
  sp("Dove Mira l'Attaccante (Persona)", "1d6", 6, [[[1, 1], "Testa"], [[2, 4], "Corpo"], [[5, 5], "Mano"], [[6, 6], "Gamba"]]);
  sp("Dove Mira l'Attaccante (Veicolo)", "1d6", 6, [[[1, 1], "Punto debole del veicolo"], [[2, 4], "Corpo del veicolo"], [[5, 5], "Conducente"], [[6, 6], "Passeggero"]]);
  sp("Complicazioni Chirurgiche", "1d10", 6, [[[1, 5], "Nessuna."], [[6, 6], "Infezione: serve 1 giorno di riposo per riprendersi."], [[7, 7], "Cicatrici sul corpo."], [[8, 8], "Coma per 1d6 giorni."], [[9, 9], "Danno: una STAT cala di 1 per 1d6 giorni."], [[10, 10], "Possibile dipendenza da una droga (a scelta)."]]);
  sp("Sintomi Medici", "1d6", 6, ["Mal di testa/vertigini", "Febbre/brividi", "Mal di gola/tosse", "Diarrea", "Nausea/vomito", "Eruzione cutanea"], " Il PDF indica 1d10 ma elenca sei sintomi numerati da 1 a 6.");
  // ------------------------------------------------------------ ELO: Magic Returns (solo inglese): moneta + d20 resi come 1d40
  const ELM = (pag, what) => `${what} Nel DLC si lancia una moneta (croce 1-20, testa 21-40) e poi 1d20. DLC Elflines Online: Magic Returns (solo inglese), pag. ${pag}.`;
  t("ELO: Dungeon della Breccia Miasmelfica", "1d40", "Elflines Online", ELM(4, "Dungeon generati dall'IA dietro una Breccia: derivativi, strani e pieni di glitch."), [
    "Biblioteca magica con piattaforme sospese.", "Fogna con tubi che sputano melma.", "Gola attraversata da ponti di corda traballanti.", "Orologio in cui il tempo si è fermato.", "Palazzo bruciato che galleggia tra le nuvole.",
    "Palude piena di spiriti inquieti.", "Foresta di alberi vivi che adorano urlare.", "Enorme nave in alto mare.", "Caverna di cristalli luminosi.", "Foresta buia e coperta di spine.",
    "Orologio in cui il tempo si è fermato (sì, di nuovo).", "Allevamento e campo d'addestramento di draghi.", "Santuario in cima a una montagna.", "Labirinto di vicoli e stradine.", "Giungla chiusa in una bottiglia.",
    "Un famoso dipinto che prende vita.", "Copia perfetta del Palazzo d'Autunno.", "Località balneare infestata da Teste Maledette.", "Labirinto di passaggi tortuosi, tutti uguali.", "Le texture non si caricano: labirinto di muri invisibili non voluti.",
    "Piramide che sprofonda nel deserto.", "Tomba d'oro e d'acqua per pirati disonesti.", "Città moderna stranamente familiare e in miniatura.", "Palude colorata di piante carnivore.", "Infezione magica pattugliata dagli zazzolif.",
    "Ambientazione rubata ai quadri di un artista fantasy.", "Torre di lame dentro un vulcano attivo.", "Cripta saccheggiata da draglin a sei dita.", "Barriera corallina con una fortezza di vetro.", "Labirinto di siepi parlanti.",
    "Arena di cristallo che fluttua tra le stelle.", "Tempio antico sepolto in profondità.", "Castello gotico sotto una pioggia di sangue.", "Un popolare salvaschermo degli anni 2020.", "Montagna a forma di teschio su un'isola tropicale.",
    "Un corpo umano anatomicamente corretto.", "Distesa gelata dominata da un castello di ghiaccio.", "Luogo rubato a un'altra proprietà intellettuale.", "Miscuglio di altri dungeon.", "Castello con la pianta della sede Segotari di Tokyo.",
  ]);
  t("ELO: Incantesimo Casuale", "1d40", "Elflines Online", ELM(6, "Incantesimo casuale per Sintonia ed Evoluzione delle Spellstone; tra parentesi nome inglese e Antico Elfglish (normale/potenziato). Dettagli nel Journal Elflines Online, pagina Magic Returns."), [
    "Benedizione di Arvish (Blessing of Arvish; arva/arvish)", "Benedizione di Enthenox (Blessing of Enthenox; entha/enthenox)", "Corrompere Particelle (Corrupt Motes; mia/miasax)", "Maledizione di Arvish (Curse of Arvish; arvo/arvixi)", "Maledizione di Enthenox (Curse of Enthenox; entho/enthish)",
    "Stelle Abbaglianti (Dazzling Stars; fizz/fizzizzi)", "Soffio del Drago (Dragonbreath; draca/dracara)", "Colpo del Drago (Dragonstrike; draci/drascio)", "Aura Elementale (Elemental Aura; aur/auros)", "Raffica Elementale (Elemental Barrage; daka/dakas)",
    "Dardo Elementale (Elemental Bolt; sliv/silvara)", "Sfera Elementale (Elemental Sphere; orba/orboros)", "Vento Elfico (Elf Wind; aera/aerasi)", "Potenziare Erbe (Empower Herbs; herba/herbala)", "Cancellare Ferite (Erase Injury; me/medi)",
    "Scudo Fluttuante (Floating Shield; sto/stopdis)", "Tocco Gelido (Frozen Touch; froza/frozara)", "Pugno di Golem (Golem Fist; fista/fisticuf)", "Colpo di Melma (Goostrike; goo/gooba)", "Scossa d'Odio (Hateshock; detes/detesto)",
    "Celare Presenza (Hide Presence; sho/shoshi)", "Fulmine Vivente (Living Lightning; zap/zapa)", "Danza Magica (Magic Dance; vis/vista)", "Occhio Magico (Magic Eye; eya/eyas)", "Protezione Magica (Magic Ward; noh/nohno)",
    "Amplificare Incantesimo (Magnify Spell; maxa/maxam)", "Onda di Miasma (Miasma Wave; wavi/wavin)", "Tempesta di Particelle (Motestorm; mote/motez)", "Prisma di Potere (Power Prism; pri/prisma)", "Purificare Particelle (Purify Motes; puro/puros)",
    "Particelle Riparatrici (Repair Motes; moto/motori)", "Condividere Incantesimo (Share Spell; felis/felisaga)", "Prosciugare Pietra (Siphon Stone; moza/mozasax)", "Vista Arcana (Spellsight; zi/ziti)", "Rubare Incantesimo (Steal Spell; tris/tristaga)",
    "Trasmutare Incantesimo (Transmute Spell; tran/transa)", "Volo Sicuro (Trueflight; tru/trutru)", "Cammino dell'Elfline (Walk Elfline; elgo/elgowo)", "Amico Zazzolif (Zazzolif Friend; zoom/zoomba)", "Aura di Zazzolite (Zazzolite Aura; zazzo/zazzoli)",
  ]);
}
