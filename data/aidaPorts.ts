import type { GuideSight, Loc, Mode, PortGuide, RegionKey, Route } from '../lib/types';
import type { PracticalInfo } from './portPracticalInfo';

type RawPlace = [name: string, en: string, de: string];
type RawTip = [en: string, de: string];
type RT = [mode: Mode, line: string, from: string, to: string, min: number, pMin?: number, pMax?: number];
type LT = [en: string, de: string];

export interface AidaRawPort {
  slug: string;
  name: string;
  cc: string;
  locode: string;
  region: RegionKey;
  tz: string;
  cur: string;
  terminals: string[];
  sights: RawPlace[];
  feature: RawTip;
  tip: RawTip;
  shop: RawPlace;
}

interface AidaPortBundle {
  raw: AidaRawPort;
  guide: PortGuide;
  practical: PracticalInfo;
}

const loc = ([en, de]: LT): Loc => ({ en, de });
const rt = ([mode, line, from, to, min, a, b]: RT): Route => ({
  mode,
  ...(line ? { line } : {}),
  ...(from ? { from } : {}),
  ...(to ? { to } : {}),
  min,
  ...(a !== undefined ? { price: [a, b ?? a] as [number, number] } : {}),
});
const sight = (q: string, ll: [number, number], routes: RT[]): GuideSight => ({
  q,
  ll,
  routes: routes.map(rt),
});
const p = (
  centerDist: LT,
  transfer: LT,
  bestTime: LT,
  language: LT,
  entry: LT,
  luggage: LT,
  accessibility: LT,
): PracticalInfo => ({
  centerDist: loc(centerDist),
  transfer: loc(transfer),
  bestTime: loc(bestTime),
  language: loc(language),
  entry: loc(entry),
  luggage: loc(luggage),
  accessibility: loc(accessibility),
});

const SCHENGEN: LT = [
  'Schengen area (EU ID card or passport; check your cruise line’s entry rules).',
  'Schengen-Raum (EU-Personalausweis oder Reisepass; Einreisehinweise der Reederei prüfen).',
];
const EU_ACCESS: LT = [
  'Modern cruise terminals with ramps/elevators; central areas mostly step-free (watch for cobblestones in old towns).',
  'Moderne Terminals mit Rampen/Aufzügen; Zentrum überwiegend barrierefrei (Kopfsteinpflaster in Altstädten beachten).',
];
const CARIB_ENTRY: LT = [
  'Valid passport required (usually valid 6+ months); check entry cards and cruise line rules.',
  'Gültiger Reisepass erforderlich (meist mind. 6 Monate gültig); Einreisehinweise der Reederei prüfen.',
];
const ORIENT_ENTRY: LT = [
  'Passport valid at least 6 months; visa on arrival for EU citizens on most itineraries – confirm with cruise line.',
  'Reisepass mind. 6 Monate gültig; für EU-Bürger meist Visa-on-Arrival – vorab bei der Reederei prüfen.',
];

const BUNDLES: AidaPortBundle[] = [
  // ======================== DEUTSCHLAND / OSTSEE / METROPOLEN ========================
  {
    raw: {
      slug: 'kiel', name: 'Kiel', cc: 'DE', locode: 'DEKEL', region: 'northern-europe', tz: 'Europe/Berlin', cur: 'EUR',
      terminals: ['Ostseekai (Berths LP 27 & LP 28)', 'Ostuferhafen (LP 1)', 'Norwegenkai'],
      sights: [
        ['Kiellinie Promenade & Maritime Museum', 'Waterfront promenade along the Kiel Fjord with harbour views, sailing boats and historic ships.', 'Uferpromenade entlang der Kieler Förde mit Hafenblick, Segelbooten und Schifffahrtsmuseum.'],
        ['Laboe Naval Memorial & U-995 Submarine', 'Iconic coastal tower and accessible WWII submarine across the fjord, reached by harbour ferry.', 'Berühmtes Marine-Ehrenmal und begehbares U-Boot U-995 am Förde-Ausgang, bequem per Fördefähre erreichbar.'],
      ],
      feature: ['One of AIDA’s most important German turnaround ports for Baltic Sea and Norwegian Fjord cruises.', 'Einer der wichtigsten deutschen Wechselhäfen von AIDA für Ostsee- und Norwegen-Kreuzfahrten.'],
      tip: ['Take ferry F1 from Bahnhofbrücke to Laboe for scenic views of cruise ships docked at Ostseekai.', 'Mit der Fördefähre F1 ab Bahnhofbrücke nach Laboe fahren – bester Blick vom Wasser auf die Schiffe am Ostseekai.'],
      shop: ['Holstenstraße & Sophienhof', 'Pedestrian shopping mile and indoor shopping gallery near the central station.', 'Fußgängerzone Holstenstraße und Einkaufspassage Sophienhof nahe dem Hauptbahnhof.'],
    },
    guide: {
      anchor: [54.3247, 10.1455], pq: 'Ostseekai Cruise Terminal Kiel', emergency: '112',
      history: loc(['Founded in 1242, Kiel sits at the entrance to the Kiel Canal (Nord-Ostsee-Kanal) and hosts Kiel Week (Kieler Woche), the world’s largest sailing event.', '1242 gegründet, liegt Kiel am Eingang des Nord-Ostsee-Kanals und richtet mit der Kieler Woche das größte Segelevent der Welt aus.']),
      rules: [
        loc(['Check whether your ship berths at Ostseekai (central) or Ostuferhafen (across the fjord).', 'Vorab prüfen, ob das Schiff am zentralen Ostseekai oder am Ostuferhafen liegt.']),
        loc(['Shops in Germany are generally closed on Sundays (except bakery/station shops).', 'Geschäfte in Deutschland sind sonntags in der Regel geschlossen (Ausnahme: Bahnhof/Bäckereien).']),
        loc(['On Kieler Woche dates in June, allow extra transfer time around the waterfront.', 'Während der Kieler Woche im Juni mehr Transferzeit rund um die Förde einplanen.']),
      ],
      sights: [
        sight('Kiellinie, Kiel', [54.3312, 10.1511], [['walk', 'Fördepromenade', 'Ostseekai', 'Kiellinie', 10, 0, 0]]),
        sight('Marine-Ehrenmal Laboe', [54.4123, 10.2312], [['ferry', 'SFK Fördefähre F1', 'Bahnhofbrücke / Reventlou', 'Laboe', 50, 4.5, 6], ['taxi', '', 'Ostseekai', 'Laboe', 30, 35, 45]]),
      ],
    },
    practical: p(
      ['Ostseekai: approx. 500 m to city centre (1.2 km to Hauptbahnhof); Ostuferhafen: approx. 7 km.', 'Ostseekai: ca. 500 m ins Zentrum (1,2 km zum Hauptbahnhof); Ostuferhafen: ca. 7 km.'],
      ['Walk or cruise shuttle from Ostseekai to Kiel Hauptbahnhof; shuttle bus/taxi from Ostuferhafen.', 'Ab Ostseekai zu Fuß oder per Shuttle zum Hauptbahnhof; ab Ostuferhafen per Shuttlebus oder Taxi.'],
      ['May–September for Baltic & Norway sailings; maritime climate with fresh sea breezes.', 'Mai–September für Ostsee- und Norwegenreisen; maritimes Klima mit frischer Brise.'],
      ['German (English widely spoken)', 'Deutsch'],
      SCHENGEN,
      ['Lockers at Kiel Hauptbahnhof; cruise line luggage drop on turnaround days.', 'Schließfächer am Kieler Hauptbahnhof; Gepäckabgabe der Reederei an Wechseltagen.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'warnemuende', name: 'Warnemünde (Rostock)', cc: 'DE', locode: 'DERSK', region: 'northern-europe', tz: 'Europe/Berlin', cur: 'EUR',
      terminals: ['Warnemünde Cruise Center (Pier P7 & P8)', 'Überseehafen LP 31'],
      sights: [
        ['Alter Strom & Warnemünde Lighthouse', 'Picturesque fishing canal lined with cafés, cutters, the 1898 lighthouse and broad Baltic beach.', 'Malerischer Alter Strom mit Fischkuttern, Cafés, dem Leuchtturm von 1898 und breitem Ostseestrand.'],
        ['Rostock Historic Old Town & St. Mary’s Church', 'Hanseatic brick-gothic city centre with astronomical clock, about 20 minutes by S-Bahn.', 'Hansestadt Rostock mit Backsteingotik und astronomischer Uhr in St. Marien, ca. 20 Min. per S-Bahn.'],
      ],
      feature: ['Home port of AIDA Cruises (headquartered in Rostock); S-Bahn station is right next to Pier P7/P8.', 'Heimathafen von AIDA Cruises (Firmensitz in Rostock); der S-Bahn-Bahnhof liegt direkt neben Pier P7/P8.'],
      tip: ['Try a freshly made Fischbrötchen directly from a cutter along the Alter Strom.', 'Ein frisches Fischbrötchen direkt vom Kutter am Alten Strom probieren.'],
      shop: ['Alexandrinenstraße & Am Strom', 'Seaside boutiques, amber jewellery and Baltic Sea souvenirs right by the terminal.', 'Küstenboutiquen, Bernsteinschmuck und Ostsee-Souvenirs direkt am Terminal.'],
    },
    guide: {
      anchor: [54.1763, 12.0928], pq: 'Warnemünde Cruise Center Pier 7', emergency: '112',
      history: loc(['Once a medieval fishing village acquired by Hanseatic Rostock in 1323, Warnemünde grew into a beloved Baltic resort and Germany’s premier Baltic cruise port.', 'Einst ein 1323 von der Hansestadt Rostock erworbenes Fischerdorf, entwickelte sich Warnemünde zum traditionsreichen Seebad und wichtigsten deutschen Ostsee-Kreuzfahrthafen.']),
      rules: [
        loc(['Buy an S-Bahn ticket before boarding at Warnemünde station (valid for trams in Rostock too).', 'S-Bahn-Ticket vor Fahrtantritt am Bahnhof Warnemünde lösen (gilt im VVW-Tarif auch für Straßenbahnen).']),
        loc(['Watch out for seagulls when eating fish rolls along Alter Strom.', 'Beim Essen von Fischbrötchen am Alten Strom auf Möwen achten.']),
        loc(['Berlin day trips take ~2.5–3 hours each way – plan generous return buffers.', 'Tagesausflüge nach Berlin dauern ca. 2,5–3 Std. pro Strecke – großzügigen Zeitpuffer einplanen.']),
      ],
      sights: [
        sight('Leuchtturm Warnemünde & Alter Strom', [54.1815, 12.0856], [['walk', 'Bahnhofsbrücke → Alter Strom', 'Cruise Center P7/P8', 'Leuchtturm Warnemünde', 12, 0, 0]]),
        sight('Marienkirche Rostock', [54.0897, 12.1384], [['train', 'S-Bahn S1/S2/S3', 'Warnemünde', 'Rostock Hbf (+ Tram)', 28, 3, 4], ['taxi', '', 'Warnemünde Pier', 'Rostock Altstadt', 25, 30, 40]]),
      ],
    },
    practical: p(
      ['Warnemünde centre & Alter Strom: approx. 400 m; Rostock city centre: approx. 13 km.', 'Zentrum Warnemünde & Alter Strom: ca. 400 m; Rostock Altstadt: ca. 13 km.'],
      ['Walk directly into Warnemünde; S-Bahn (every 7–15 min) or river ferry to Rostock.', 'Direkt zu Fuß nach Warnemünde; S-Bahn (alle 7–15 Min.) oder Fahrgastschiff nach Rostock.'],
      ['May–October (Baltic & Norway season); breezy seaside summer climate.', 'Mai–Oktober (Ostsee- und Norwegensaison); frisches Ostseeklima.'],
      ['German (English widely spoken)', 'Deutsch'],
      SCHENGEN,
      ['Lockers at Warnemünde station and Rostock Hauptbahnhof.', 'Schließfächer am Bahnhof Warnemünde und am Rostocker Hauptbahnhof.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'zeebrugge', name: 'Zeebrugge (Bruges)', cc: 'BE', locode: 'BEZEE', region: 'northern-europe', tz: 'Europe/Brussels', cur: 'EUR',
      terminals: ['Zeebrugge Cruise Terminal (Zweedse Kaai)'],
      sights: [
        ['Bruges Historic Centre & Belfry', 'UNESCO medieval canal city with Markt square, Belfry tower and romantic bridges, ~20 min away.', 'Mittelalterliche UNESCO-Grachtenstadt Brügge mit Marktplatz, Belfried und Brücken, ca. 20 Min. entfernt.'],
        ['Blankenberge & Belgian Coast Tram', 'Classic seaside promenade and the world’s longest coastal tramway (Kusttram).', 'Belgische Nordseepromenade und die längste Küstenstraßenbahn der Welt (Kusttram).'],
      ],
      feature: ['Core stop on AIDA’s Western Europe Metropolen route; free port shuttle takes guests out of the industrial port gate.', 'Fester Hafen der AIDA-Metropolen-Route; kostenloser Hafen-Shuttle bringt Gäste aus dem Industriehafen zum Ausgang.'],
      tip: ['Take the Cruise Express bus directly from the port gate to Bruges Bargeplein, or ride the train from Blankenberge.', 'Mit dem Cruise-Express-Shuttle direkt ab Hafentor nach Brügge (Bargeplein) oder per Zug ab Blankenberge.'],
      shop: ['Steenstraat & Belgian Chocolatiers (Bruges)', 'Artisan pralines, Belgian lace and craft beer shops in central Bruges.', 'Handgemachte belgische Pralinen, Spitze und Bierspezialitäten in der Brügger Altstadt.'],
    },
    guide: {
      anchor: [51.3396, 3.2044], pq: 'Zeebrugge Cruise Terminal', emergency: '112',
      history: loc(['Opened by King Leopold II in 1907, Zeebrugge serves as the sea gateway to Bruges, one of medieval Europe’s wealthiest Hanseatic trading cities.', '1907 unter König Leopold II. eröffnet, ist Zeebrügge das Tor zur See für Brügge – eine der reichsten mittelalterlichen Handelsstädte Europas.']),
      rules: [
        loc(['Walking inside the working port area is strictly prohibited – always take the free port shuttle to the terminal gate.', 'Das Betreten des Industriehafens zu Fuß ist verboten – immer den kostenlosen Hafen-Shuttle bis zum Tor nutzen.']),
        loc(['Bruges cobblestones can be slippery when wet – wear comfortable shoes.', 'Das Kopfsteinpflaster in Brügge ist bei Nässe glatt – bequeme Schuhe tragen.']),
        loc(['Allow extra buffer time when taking the train back from Bruges or Ghent.', 'Für die Rückfahrt per Zug aus Brügge oder Gent genügend Zeitpuffer einplanen.']),
      ],
      sights: [
        sight('Grote Markt, Bruges', [51.2089, 3.2243], [['bus', 'Cruise Express Shuttle', 'Zeebrugge Port Gate', 'Bruges (Bargeplein)', 25, 22, 28], ['taxi', '', 'Zeebrugge Port Gate', 'Bruges Centre', 25, 55, 70]]),
        sight('Blankenberge Pier', [51.3183, 3.1286], [['tram', 'Kusttram (De Lijn)', 'Zeebrugge Kerk', 'Blankenberge Station', 15, 2.5, 3]]),
      ],
    },
    practical: p(
      ['Zeebrugge gate: approx. 2 km via mandatory port shuttle; Bruges centre: approx. 18 km.', 'Hafentor Zeebrügge: ca. 2 km per Pflicht-Shuttle; Brügge Altstadt: ca. 18 km.'],
      ['Free port shuttle to gate, then Cruise Express bus, Kusttram + train (via Blankenberge) or taxi to Bruges.', 'Kostenloser Hafen-Shuttle zum Tor, danach Cruise-Express-Bus, Kusttram + Zug (über Blankenberge) oder Taxi nach Brügge.'],
      ['Year-round Metropolen cruises; mild maritime climate with frequent coastal wind.', 'Ganzjährige Metropolen-Routen; mildes Nordseeklima mit häufiger Brise.'],
      ['Dutch (Flemish), French & English', 'Niederländisch (Flämisch), Französisch & Englisch'],
      SCHENGEN,
      ['Lockers at Brugge railway station.', 'Schließfächer am Bahnhof Brügge.'],
      ['Shuttle buses are accessible; historic Bruges has cobblestone streets and arched bridges.', 'Shuttlebusse barrierefrei; die Altstadt von Brügge hat Kopfsteinpflaster und gewölbte Brücken.'],
    ),
  },
  {
    raw: {
      slug: 'le-havre', name: 'Le Havre (Paris)', cc: 'FR', locode: 'FRLEH', region: 'northern-europe', tz: 'Europe/Paris', cur: 'EUR',
      terminals: ['Pointe de Floride Cruise Terminal (Terminals 1–3)'],
      sights: [
        ['Honfleur Historic Harbour', 'Charming Normandy timber-framed harbour town across the Pont de Normandie, ~30 min by bus or taxi.', 'Malerischer Fachwerk-Hafenort in der Normandie jenseits der Pont de Normandie, ca. 30 Min. per Bus/Taxi.'],
        ['Étretat Chalk Cliffs & Perret UNESCO Centre', 'Dramatic white chalk arches on the Alabaster Coast plus Le Havre’s UNESCO modernist centre.', 'Spektakuläre Kreidefelsen von Étretat an der Alabasterküste sowie Le Havres UNESCO-Architektur von Auguste Perret.'],
      ],
      feature: ['Classic AIDA Metropolen port for Normandy (Honfleur, Étretat, Rouen) and Paris excursions (~2.5 h away).', 'Klassischer AIDA-Metropolen-Hafen für Normandie-Ausflüge (Honfleur, Étretat, Rouen) sowie Paris (ca. 2,5 Std.).'],
      tip: ['If staying local, visit St. Joseph’s Church with its 107 m concrete lantern tower and colourful stained glass.', 'Wer in Le Havre bleibt: Die Kirche St. Joseph beeindruckt mit ihrem 107 m hohen Betonturm und bunten Glasfenstern.'],
      shop: ['Docks Vauban & Avenue Foch', 'Waterfront shopping centre near the port and local Normandy cider/calvados shops.', 'Einkaufszentrum Docks Vauban nahe dem Hafen sowie Geschäfte für normannischen Cidre und Calvados.'],
    },
    guide: {
      anchor: [49.4806, 0.1066], pq: 'Cruise Terminal Pointe de Floride Le Havre', emergency: '112',
      history: loc(['Founded in 1517 by King Francis I and largely destroyed in 1944, Le Havre was rebuilt by Auguste Perret and named a UNESCO World Heritage site in 2005.', '1517 von König Franz I. gegründet und 1944 weitgehend zerstört, wurde Le Havre von Auguste Perret neu aufgebaut und 2005 UNESCO-Welterbe.']),
      rules: [
        loc(['Paris is ~200 km away – book organized excursions or allow large buffers for SNCF trains.', 'Paris liegt ca. 200 km entfernt – organisierte Ausflüge nutzen oder große Zeitpuffer für SNCF-Züge einplanen.']),
        loc(['At Étretat cliffs, stay behind warning signs – cliff edges erode and tides rise quickly.', 'An den Klippen von Étretat Warnschilder beachten – Abbruchkanten und schnelle Flut.']),
        loc(['Many Normandy shops close for lunch between 12:30 and 14:00.', 'Viele Geschäfte in der Normandie machen zwischen 12:30 und 14:00 Uhr Mittagspause.']),
      ],
      sights: [
        sight('Vieux Bassin, Honfleur', [49.4197, 0.233], [['bus', 'Nomad Bus 111 / 122', 'Gare routière Le Havre', 'Honfleur', 40, 5, 7], ['taxi', '', 'Pointe de Floride', 'Honfleur', 30, 60, 80]]),
        sight('Falaises d’Étretat', [49.7073, 0.2007], [['bus', 'Nomad Bus 509', 'Gare routière Le Havre', 'Étretat', 65, 3, 5], ['taxi', '', 'Pointe de Floride', 'Étretat', 40, 75, 100]]),
      ],
    },
    practical: p(
      ['Le Havre centre: approx. 2.5 km; Honfleur: approx. 25 km; Étretat: approx. 28 km; Paris: approx. 200 km.', 'Zentrum Le Havre: ca. 2,5 km; Honfleur: ca. 25 km; Étretat: ca. 28 km; Paris: ca. 200 km.'],
      ['Port shuttle bus to Place Perret / city centre, taxis at the pier, or walk ~30 min.', 'Hafen-Shuttle ins Zentrum (Place Perret), Taxis direkt am Terminal oder ca. 30 Min. zu Fuß.'],
      ['Year-round Metropolen cruises; changeable Channel coast weather.', 'Ganzjährige Metropolen-Fahrten; wechselhaftes Ärmelkanal-Wetter.'],
      ['French (English at tourist venues)', 'Französisch (Englisch in Touristenzentren)'],
      SCHENGEN,
      ['Lockers/storage via partner shops near Le Havre railway station.', 'Gepäckaufbewahrung über Partnershops nahe dem Bahnhof Le Havre.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'oslo', name: 'Oslo', cc: 'NO', locode: 'NOOSL', region: 'northern-europe', tz: 'Europe/Oslo', cur: 'NOK',
      terminals: ['Akershusstranda / Vippetangen Cruise Pier', 'Filipstad'],
      sights: [
        ['Oslo Opera House & MUNCH Museum', 'Walkable white marble roof rising out of the Oslofjord right beside the MUNCH museum in Bjørvika.', 'Begehbares weißes Marmordach direkt am Oslofjord neben dem modernen MUNCH-Museum in Bjørvika.'],
        ['Vigeland Sculpture Park & Akershus Fortress', 'World’s largest sculpture park by a single artist (212 works) and medieval fortress overlooking the pier.', 'Weltgrößter Skulpturenpark eines einzelnen Künstlers (212 Werke) sowie die Festung Akershus direkt am Kai.'],
      ],
      feature: ['Scenic sail-in through the Oslofjord; Akershus pier puts ships right beside Akershus Fortress and city centre.', 'Malerische Einfahrt durch den Oslofjord; am Kai Akershusstranda liegt das Schiff direkt unterhalb der Festung Akershus.'],
      tip: ['Take the public harbour ferry B9 from Rådhusbrygge to Bygdøy peninsula for the Fram Polar Ship Museum.', 'Mit der öffentlichen Fähre B9 ab Rådhusbrygge zur Museumsinsel Bygdøy (Fram-Polarschiffmuseum).'],
      shop: ['Karl Johans gate & Aker Brygge', 'Main pedestrian boulevard to the Royal Palace plus waterfront restaurants and Nordic design shops.', 'Prachtstraße zum Königlichen Schloss sowie Restaurants und nordisches Design an der Aker Brygge.'],
    },
    guide: {
      anchor: [59.9052, 10.7372], pq: 'Akershusstranda Cruise Pier Oslo', emergency: '112 / 113',
      history: loc(['Founded around 1048 by King Harald Hardrada, Norway’s capital rebuilt as Christiania after a 1624 fire before restoring its historic name Oslo in 1925.', 'Um 1048 von König Harald Hardråde gegründet, wurde Norwegens Hauptstadt nach einem Brand 1624 als Christiania neu errichtet und heißt seit 1925 wieder Oslo.']),
      rules: [
        loc(['Norway is virtually cashless – pay everything by card or Ruter transit app.', 'Norwegen ist nahezu bargeldlos – alles bequem per Karte oder Ruter-App zahlen.']),
        loc(['Do not climb on sculptures in Vigeland Park.', 'Skulpturen im Vigeland-Park nicht besteigen.']),
        loc(['Watch for silent electric trams and e-scooters in central Oslo.', 'Im Zentrum auf leise Straßenbahnen und E-Scooter achten.']),
      ],
      sights: [
        sight('Oslo Opera House', [59.9075, 10.7531], [['walk', 'Harbour promenade', 'Akershusstranda', 'Opera House', 15, 0, 0]]),
        sight('Vigeland Sculpture Park, Oslo', [59.927, 10.7008], [['tram', 'Tram 12', 'Kontraskjæret / Aker Brygge', 'Vigelandsparken', 20, 42, 44], ['taxi', '', 'Akershusstranda', 'Vigeland Park', 12, 220, 300]]),
      ],
    },
    practical: p(
      ['Akershusstranda to City Hall / Karl Johans gate: approx. 700 m (10 min walk); Filipstad: approx. 1.5 km.', 'Akershusstranda bis Rathaus / Karl Johans gate: ca. 700 m (10 Min. zu Fuß); Filipstad: ca. 1,5 km.'],
      ['Easy walk from Akershusstranda; Ruter tram/bus or taxi from Filipstad.', 'Bequem zu Fuß ab Akershusstranda; Straßenbahn, Bus oder Taxi ab Filipstad.'],
      ['April–October (pleasant 15–23 °C); winter cruises also popular for snowy fjord & Christmas markets.', 'April–Oktober (15–23 °C); auch im Winter beliebt für verschneiten Oslofjord.'],
      ['Norwegian (English widely spoken)', 'Norwegisch (Englisch nahezu überall verstanden)'],
      SCHENGEN,
      ['Lockers at Oslo Central Station (Oslo S).', 'Schließfächer am Hauptbahnhof Oslo S.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'helsinki', name: 'Helsinki', cc: 'FI', locode: 'FIHEL', region: 'northern-europe', tz: 'Europe/Helsinki', cur: 'EUR',
      terminals: ['Hernesaari Cruise Quays (LHC / LHD)', 'West Harbour (Länsisatama)'],
      sights: [
        ['Senate Square & Helsinki Cathedral', 'Neoclassical white cathedral overlooking Senate Square, close to Uspenski Cathedral and Market Square.', 'Klassizistischer weißer Dom über dem Senatsplatz, nahe der Uspenski-Kathedrale und dem Marktplatz.'],
        ['Suomenlinna Sea Fortress (UNESCO)', '18th-century island fortress reached in 15 minutes by public ferry from Market Square.', 'Inselfestung aus dem 18. Jahrhundert (UNESCO-Welterbe), in 15 Min. per öffentlicher Fähre ab Marktplatz erreichbar.'],
      ],
      feature: ['Classic AIDA Baltic Sea port; Hernesaari quay is connected to the centre by shuttle bus, city bus or tram.', 'Klassischer AIDA-Ostseehafen; ab Hernesaari fahren Shuttlebusse, Linienbusse und Straßenbahnen ins Zentrum.'],
      tip: ['Visit the Old Market Hall (Vanha Kauppahalli) at the harbour for Finnish salmon soup (lohikeitto).', 'In der Alten Markthalle (Vanha Kauppahalli) am Hafen finnische Lachssuppe (Lohikeitto) probieren.'],
      shop: ['Esplanadi & Design District', 'Finnish design classics (Marimekko, Iittala) and local craft boutiques.', 'Finnische Designklassiker (Marimekko, Iittala) und kleine Boutiquen im Design District.'],
    },
    guide: {
      anchor: [60.1506, 24.9228], pq: 'Hernesaari Cruise Terminal Helsinki', emergency: '112',
      history: loc(['Founded in 1550 by Swedish King Gustav Vasa, Helsinki became Finland’s capital in 1812 and is renowned today for Nordic design and maritime islands.', '1550 vom schwedischen König Gustav Wasa gegründet, wurde Helsinki 1812 Hauptstadt Finnlands und steht heute für nordisches Design und Inselwelt.']),
      rules: [
        loc(['Buy HSL transit tickets via app or contactless card before boarding trams/ferries.', 'HSL-Tickets vor Fahrtantritt per App oder kontaktloser Karte lösen.']),
        loc(['Respect bike lanes along Esplanadi and waterfront paths.', 'Radwege an der Esplanadi und entlang der Uferpromenade beachten.']),
        loc(['Respect quiet hours inside Temppeliaukio Rock Church and Helsinki Cathedral.', 'In der Felsenkirche (Temppeliaukio) und im Dom Ruhe bewahren.']),
      ],
      sights: [
        sight('Helsinki Cathedral & Senate Square', [60.1704, 24.9522], [['bus', 'Bus 14 / Cruise Shuttle', 'Hernesaari', 'Market Square / Senate Square', 20, 3.1], ['taxi', '', 'Hernesaari', 'Senate Square', 12, 15, 22]]),
        sight('Suomenlinna Sea Fortress, Helsinki', [60.1455, 24.9881], [['ferry', 'HSL Ferry 19', 'Kauppatori (Market Square)', 'Suomenlinna', 15, 3.1]]),
      ],
    },
    practical: p(
      ['Hernesaari cruise quays to Market Square / Senate Square: approx. 3 km.', 'Kreuzfahrtkai Hernesaari bis Marktplatz / Senatsplatz: ca. 3 km.'],
      ['Cruise shuttle bus, HSL public bus/tram (contactless card accepted) or taxi.', 'Kreuzfahrt-Shuttle, öffentlicher HSL-Bus/Tram (Kartenzahlung an Bord) oder Taxi.'],
      ['May–September (long bright Nordic summer days, 16–23 °C).', 'Mai–September (lange helle Sommertage, 16–23 °C).'],
      ['Finnish & Swedish (English widely spoken)', 'Finnisch & Schwedisch (Englisch fast überall gesprochen)'],
      SCHENGEN,
      ['Lockers at Helsinki Central Station and Kamppi.', 'Schließfächer am Hauptbahnhof Helsinki und im Zentrum Kamppi.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'visby', name: 'Visby (Gotland)', cc: 'SE', locode: 'SEVBY', region: 'northern-europe', tz: 'Europe/Stockholm', cur: 'SEK',
      terminals: ['Visby Cruise Quay (Kryssningskajen)'],
      sights: [
        ['Visby Medieval Ring Wall (Ringmuren)', '3.4 km 13th-century limestone wall with 44 towers encircling the UNESCO Hanseatic old town.', '3,4 km lange mittelalterliche Stadtmauer aus dem 13. Jh. mit 44 Türmen rund um die UNESCO-Altstadt.'],
        ['St. Mary’s Cathedral & Botanic Garden (DBW)', 'Rose-draped ruins, medieval lanes and coastal botanical garden inside the old town walls.', 'Rosenberankte Kirchenruinen, mittelalterliche Gassen und der Botanische Garten direkt am Meer.'],
      ],
      feature: ['Beloved AIDA Baltic pearl on Sweden’s sunniest island Gotland; modern cruise pier is a flat walk from the old town.', 'Beliebter AIDA-Ostseehafen auf Schwedens sonnenreichster Insel Gotland; moderner Kai in Laufweite zur Altstadt.'],
      tip: ['Walk along Fiskargränd (“Fishermen’s Alley”) – the most photogenic rose-lined cobblestone lane in Visby.', 'Durch die Fiskargränd spazieren – die fotogenste, von Rosen gesäumte Kopfsteinpflastergasse Visbys.'],
      shop: ['Adelsgatan & Stora Torget', 'Gotland sheepskin crafts, local ceramics, saffron pancakes and Swedish fika cafés.', 'Gotland-Schaffellprodukte, Keramik, Safranpfannkuchen und schwedische Fika-Cafés.'],
    },
    guide: {
      anchor: [57.6303, 18.2784], pq: 'Visby Cruise Pier Gotland', emergency: '112',
      history: loc(['Visby was a leading Hanseatic trading centre in the 12th–14th centuries; its remarkably intact medieval ring wall and ruins earned UNESCO World Heritage status in 1995.', 'Visby war vom 12. bis 14. Jahrhundert ein bedeutendes Hansezentrum; die erhaltene Ringmauer und Kirchenruinen sind seit 1995 UNESCO-Welterbe.']),
      rules: [
        loc(['Sweden is almost completely cashless – pay everywhere with Visa/Mastercard.', 'Schweden ist nahezu bargeldlos – überall mit Visa/Mastercard bezahlen.']),
        loc(['Do not pick roses or step onto historic church ruin masonry.', 'Keine Rosen pflücken und nicht auf historisches Ruinenmauerwerk klettern.']),
        loc(['Cobblestone streets are steep in places – sturdy walking shoes recommended.', 'Die Kopfsteinpflastergassen sind teils steil – feste Schuhe anziehen.']),
      ],
      sights: [
        sight('Ringmuren, Visby', [57.6414, 18.2966], [['walk', 'Waterfront promenade', 'Visby Cruise Pier', 'Ringmuren / Almedalen', 15, 0, 0]]),
        sight('Visby Botaniska Trädgård', [57.6431, 18.2906], [['walk', 'Strandpromenaden', 'Visby Cruise Pier', 'Botanic Garden', 20, 0, 0]]),
      ],
    },
    practical: p(
      ['Visby Cruise Quay to Almedalen & Old Town: approx. 1.2 km (15 min flat coastal walk).', 'Kreuzfahrtkai Visby bis Almedalen & Altstadt: ca. 1,2 km (15 Min. ebener Spaziergang am Meer).'],
      ['Easy scenic walk along the waterfront; shuttle bus or local taxi available on cruise days.', 'Schöner Spaziergang am Wasser entlang; an Kreuzfahrttagen zudem Shuttlebusse und Taxis.'],
      ['May–September (sunniest climate in Sweden; roses bloom June–August).', 'Mai–September (sonnigstes Klima Schwedens; Rosenblüte Juni–August).'],
      ['Swedish (English widely spoken)', 'Schwedisch (Englisch fast überall gesprochen)'],
      SCHENGEN,
      ['Lockers at Visby ferry terminal (adjacent to cruise pier).', 'Schließfächer am Fährterminal Visby (direkt neben dem Kreuzfahrtkai).'],
      ['Flat waterfront path to Almedalen; upper old town has cobblestones and slopes.', 'Ebener Uferweg nach Almedalen; die obere Altstadt hat Kopfsteinpflaster und Steigungen.'],
    ),
  },
  {
    raw: {
      slug: 'gdynia-gdansk', name: 'Gdynia (Gdańsk)', cc: 'PL', locode: 'PLGDY', region: 'northern-europe', tz: 'Europe/Warsaw', cur: 'PLN',
      terminals: ['French Quay (Nabrzeże Francuskie)', 'Pomeranian Quay'],
      sights: [
        ['Gdańsk Old Town (Long Market & Crane)', 'Meticulously restored Hanseatic merchants’ town with Neptune’s Fountain and medieval harbour crane.', 'Prachtvoll rekonstruierte Hanse-Altstadt Danzigs mit Langem Markt, Neptunbrunnen und Krantor.'],
        ['Sopot Wooden Pier & Gdynia Emigration Museum', 'Europe’s longest wooden sea pier in seaside Sopot plus the historic Art Deco terminal museum in Gdynia.', 'Europas längste Holzseebrücke im Seebad Zoppot sowie das Auswanderungsmuseum direkt am Terminal in Gdynia.'],
      ],
      feature: ['Standard AIDA Baltic port for the Tri-City (Gdynia, Sopot, Gdańsk); SKM commuter train links all three cheaply.', 'Standard-Ostseehafen von AIDA für die Dreistadt (Gdynia, Sopot, Danzig); die S-Bahn SKM verbindet alle drei günstig.'],
      tip: ['Walk through Mariacka Street in Gdańsk for atmospheric historic stoops and amber galleries.', 'Durch die Frauengasse (ul. Mariacka) in Danzig schlendern – berühmt für Beischläge und Bernstein-Galerien.'],
      shop: ['Mariacka Street & Long Market (Gdańsk)', 'World capital of Baltic amber jewellery, Polish ceramics and traditional pierogi cafés.', 'Welthauptstadt des Ostsee-Bernsteins, polnische Keramik und traditionelle Pierogi-Lokale.'],
    },
    guide: {
      anchor: [54.5333, 18.5484], pq: 'Nabrzeże Francuskie Cruise Terminal Gdynia', emergency: '112',
      history: loc(['Gdańsk was a thriving Hanseatic port and birthplace of the Solidarity movement in 1980; neighbouring Gdynia was built in the 1920s as Poland’s modern Baltic deep-water port.', 'Danzig war eine bedeutende Hansestadt und 1980 Geburtsort der Solidarność-Bewegung; das benachbarte Gdynia entstand in den 1920ern als Polens moderner Tiefwasserhafen.']),
      rules: [
        loc(['Currency is Polish Złoty (PLN), though cards are accepted almost everywhere; choose PLN (not EUR) on card terminals.', 'Währung ist Złoty (PLN); Kartenzahlung fast überall möglich – am Terminal immer in PLN abrechnen lassen.']),
        loc(['Validate paper SKM train tickets before boarding; allow ~45 min return buffer from Gdańsk.', 'SKM-Papiertickets vor Fahrtantritt entwerten; für die Rückfahrt aus Danzig ~45 Min. Puffer einplanen.']),
        loc(['Buy amber from certified shops if purchasing higher-value jewellery.', 'Hochwertigen Bernsteinschmuck am besten in zertifizierten Galerien kaufen.']),
      ],
      sights: [
        sight('Długi Targ (Long Market), Gdańsk', [54.3485, 18.6531], [['train', 'SKM Commuter Train', 'Gdynia Główna', 'Gdańsk Główny', 40, 10, 14], ['taxi', '', 'French Quay Gdynia', 'Gdańsk Old Town', 40, 120, 170]]),
        sight('Molo w Sopocie (Sopot Pier)', [54.4472, 18.5746], [['train', 'SKM Commuter Train', 'Gdynia Główna', 'Sopot', 18, 6, 8], ['taxi', '', 'French Quay Gdynia', 'Sopot Pier', 25, 70, 100]]),
      ],
    },
    practical: p(
      ['Gdynia centre: approx. 2 km; Sopot: approx. 12 km; Gdańsk Old Town: approx. 24 km.', 'Zentrum Gdynia: ca. 2 km; Sopot: ca. 12 km; Danzig Altstadt: ca. 24 km.'],
      ['Taxi or bus to Gdynia Główna station, then fast SKM train to Sopot/Gdańsk, or direct taxi/tour.', 'Taxi oder Bus zum Bahnhof Gdynia Główna, dann S-Bahn SKM nach Sopot/Danzig oder direkt per Taxi.'],
      ['May–September (mild Baltic summers, 17–24 °C).', 'Mai–September (angenehme Ostseesommer, 17–24 °C).'],
      ['Polish (English & German widely understood in tourist areas)', 'Polnisch (Englisch und oft auch Deutsch in Danzig verstanden)'],
      SCHENGEN,
      ['Lockers at Gdynia Główna and Gdańsk Główny stations.', 'Schließfächer an den Bahnhöfen Gdynia Główna und Gdańsk Główny.'],
      EU_ACCESS,
    ),
  },

  // ======================== NORWEGEN NORDKAP & SÜDNORWEGEN ========================
  {
    raw: {
      slug: 'tromso', name: 'Tromsø', cc: 'NO', locode: 'NOTOS', region: 'norwegian-fjords', tz: 'Europe/Oslo', cur: 'NOK',
      terminals: ['Breivika Cruise Terminal', 'Prostneset (City Centre Pier)'],
      sights: [
        ['Arctic Cathedral (Ishavskatedralen) & Fjellheisen Cable Car', 'Iconic triangular Arctic church and mountain cable car (421 m) with views of fjords, midnight sun or Northern Lights.', 'Berühmte Eismeerkathedrale und Seilbahn Fjellheisen (421 m) mit Blick über Fjorde, Mitternachtssonne oder Polarlichter.'],
        ['Polaria Arctic Experience & Polar Museum', 'Arctic aquarium with bearded seals and museum dedicated to polar explorers like Roald Amundsen.', 'Arktisches Erlebniszentrum Polaria mit Bartrobben sowie das Polarmuseum rund um Roald Amundsen.'],
      ],
      feature: ['Highlight of AIDA’s North Cape summer routes AND “Winter im Hohen Norden” Northern Lights cruises.', 'Highlight der AIDA-Nordkap-Sommerrouten sowie der beliebten „Winter im Hohen Norden“-Polarlichtreisen.'],
      tip: ['Check whether Fjellheisen cable car is open in high winds; bus 26 crosses Tromsø Bridge directly to it.', 'Bei starkem Wind kurz prüfen, ob die Fjellheisen-Seilbahn fährt; Bus 26 fährt direkt über die Brücke dorthin.'],
      shop: ['Storgata & Ølhallen', 'Arctic outdoor gear, Norwegian wool knitwear and Tromsø’s historic 1928 pub Ølhallen.', 'Arktis-Outdoor-Mode, norwegische Wollpullover und die historische Brauereikneipe Ølhallen (seit 1928).'],
    },
    guide: {
      anchor: [69.6795, 18.9854], pq: 'Breivika Cruise Terminal Tromsø', emergency: '112 / 113',
      history: loc(['Located 350 km north of the Arctic Circle, Tromsø became known as the “Gateway to the Arctic” in the 19th century as starting base for major polar expeditions.', '350 km nördlich des Polarkreises gelegen, wurde Tromsø im 19. Jahrhundert als „Tor zur Arktis“ Ausgangspunkt berühmter Polarexpeditionen.']),
      rules: [
        loc(['In winter, icy pavements are common – bring shoe spikes (brodder) and thermal layers.', 'Im Winter sind Gehwege oft vereist – Schuhspikes (Brodder) und warme Schichten mitnehmen.']),
        loc(['In summer (mid-May to late July), midnight sun keeps daylight 24 hours.', 'Im Sommer (Mitte Mai bis Ende Juli) scheint die Mitternachtssonne rund um die Uhr.']),
        loc(['Card payment is standard everywhere including local buses.', 'Kartenzahlung ist überall Standard, auch in lokalen Bussen.']),
      ],
      sights: [
        sight('Fjellheisen & Arctic Cathedral, Tromsø', [69.6481, 18.9877], [['bus', 'Bus 26 (from Prostneset)', 'Sentrum', 'Fjellheisen', 15, 45, 50], ['cable', 'Fjellheisen Cable Car', 'Solliveien', 'Storsteinen (421 m)', 4, 415, 495]]),
        sight('Polaria, Tromsø', [69.6438, 18.9498], [['bus', 'Shuttle / Bus 42', 'Breivika Terminal', 'Prostneset (+ 7 min walk)', 15, 45, 50], ['taxi', '', 'Breivika', 'Polaria', 10, 180, 250]]),
      ],
    },
    practical: p(
      ['Breivika terminal: approx. 4 km from centre; Prostneset pier (smaller ships): right in the centre.', 'Terminal Breivika: ca. 4 km bis Zentrum; Prostneset (kleinere Schiffe): direkt im Zentrum.'],
      ['Cruise shuttle bus, public bus 42/20 or taxi from Breivika to Prostneset/Storgata.', 'Kreuzfahrt-Shuttle, Linienbus 42/20 oder Taxi ab Breivika ins Zentrum (Prostneset/Storgata).'],
      ['June–August (Midnight Sun) and November–March (Northern Lights / polar night).', 'Juni–August (Mitternachtssonne) sowie November–März (Polarlichter / Winterreisen).'],
      ['Norwegian (English widely spoken)', 'Norwegisch (Englisch nahezu überall gesprochen)'],
      SCHENGEN,
      ['Lockers at Prostneset Harbour Terminal in central Tromsø.', 'Schließfächer im Prostneset-Hafenterminal im Zentrum von Tromsø.'],
      ['Accessible buses, Polaria and Fjellheisen cable car; watch for snow/ice in winter.', 'Barrierefreie Busse, Polaria und Fjellheisen-Seilbahn; im Winter Schnee/Eis beachten.'],
    ),
  },
  {
    raw: {
      slug: 'honningsvag', name: 'Honningsvåg (North Cape)', cc: 'NO', locode: 'NOHVG', region: 'norwegian-fjords', tz: 'Europe/Oslo', cur: 'NOK',
      terminals: ['Honningsvåg Cruise Pier (Magerøya)'],
      sights: [
        ['North Cape Plateau (Nordkapp)', 'Dramatic 307 m cliff above the Barents Sea with the iconic Globe Monument and North Cape Hall, ~45 min drive.', 'Dramatische 307 m hohe Klippe über der Barentssee mit berühmter Weltkugel und Nordkaphalle, ca. 45 Min. Fahrt.'],
        ['Honningsvåg Harbour & North Cape Museum', 'Colourful Arctic fishing town on Magerøya island with King Crab culture and local galleries.', 'Farbenfroher arktischer Fischerort auf der Insel Magerøya mit Königskrabben-Tradition und Galerien.'],
      ],
      feature: ['Gateway to the legendary North Cape (71°10’21” N) on AIDA’s North Cape & Lofoten itineraries.', 'Tor zum legendären Nordkap (71°10’21” N) auf den AIDA-Nordkap- und Lofoten-Routen.'],
      tip: ['Bring windproof warm layers even in July – fog and brisk Arctic wind are common on the 307 m plateau.', 'Selbst im Juli winddichte warme Kleidung mitnehmen – auf dem 307 m hohen Plateau weht oft eisiger Wind.'],
      shop: ['Arctic Souvenirs & King Crab Restaurants', 'Local Sami handicrafts, Arctic knitwear and harbour cafés right beside the quay.', 'Samisches Kunsthandwerk, arktische Strickwaren und Hafencafés direkt am Anleger.'],
    },
    guide: {
      anchor: [70.9806, 25.9708], pq: 'Honningsvåg Cruise Pier', emergency: '112 / 113',
      history: loc(['Rebuilt after total destruction in 1944, Honningsvåg is one of the northernmost towns in the world and serves as the maritime hub for visiting the North Cape.', 'Nach der vollständigen Zerstörung 1944 neu aufgebaut, zählt Honningsvåg zu den nördlichsten Städten der Welt und ist der Kreuzfahrthafen für das Nordkap.']),
      rules: [
        loc(['Stay behind safety barriers on the North Cape cliff – gusts can be extreme.', 'Auf dem Nordkap-Plateau hinter den Absperrungen bleiben – Windböen können sehr stark sein.']),
        loc(['Watch for free-roaming reindeer along the road to North Cape – do not approach or feed them.', 'Auf freilaufende Rentiere entlang der Nordkapstraße achten – nicht füttern oder bedrängen.']),
        loc(['Pre-book the North Cape shuttle bus early on busy cruise days.', 'Den Nordkap-Transferbus an stark besuchten Kreuzfahrttagen frühzeitig buchen.']),
      ],
      sights: [
        sight('Nordkapp (North Cape), Norway', [71.1695, 25.7832], [['bus', 'North Cape Express / Bus 406', 'Honningsvåg Pier', 'Nordkapp Plateau', 45, 450, 750], ['taxi', '', 'Honningsvåg Pier', 'Nordkapp (return)', 45, 1600, 2200]]),
        sight('Nordkappmuseet, Honningsvåg', [70.9809, 25.9756], [['walk', 'Harbourfront', 'Cruise Pier', 'North Cape Museum', 5, 0, 0]]),
      ],
    },
    practical: p(
      ['Honningsvåg centre: right at the pier (100 m); North Cape Plateau: approx. 34 km.', 'Ortskern Honningsvåg: direkt am Pier (100 m); Nordkap-Plateau: ca. 34 km.'],
      ['Dedicated North Cape shuttle buses, local bus 406 or taxis depart right outside the ship.', 'Nordkap-Shuttlebusse, Linienbus 406 oder Taxis starten unmittelbar vor dem Schiff.'],
      ['May–September (Midnight Sun May–July; cool 6–15 °C even in summer).', 'Mai–September (Mitternachtssonne Mai–Juli; selbst im Sommer oft nur 6–15 °C).'],
      ['Norwegian (English widely spoken)', 'Norwegisch (Englisch überall verstanden)'],
      SCHENGEN,
      ['Tourist information right beside the quay (day-call port).', 'Touristeninformation direkt neben dem Kai (Tagesanlaufhafen).'],
      ['Flat town pier and accessible North Cape Hall (indoor viewing & cinema).', 'Ebener Kai und barrierefreie Nordkaphalle mit Panoramafenstern und Kino.'],
    ),
  },
  {
    raw: {
      slug: 'kristiansand', name: 'Kristiansand', cc: 'NO', locode: 'NOKRS', region: 'norwegian-fjords', tz: 'Europe/Oslo', cur: 'NOK',
      terminals: ['Lagmannsholmen Cruise Pier (Pier 10)', 'Odderøya'],
      sights: [
        ['Posebyen Old Wooden Town & Fiskebrygga', 'Charming quarter of traditional white wooden houses plus the lively fish market canal.', 'Malerisches Altstadtviertel Posebyen mit weißen Holzhäusern sowie der lebhafte Fischmarkt Fiskebrygga.'],
        ['Odderøya Island & Bystranda Beach', 'Green peninsula with coastal trails, old fortress cannons and Kristiansand’s palm-lined city beach.', 'Grüne Halbinsel mit Küstenpfaden und Festungsresten sowie der bekannte Stadtstrand Bystranda.'],
      ],
      feature: ['Sunny Southern Norway (“Sørlandet”) gateway frequently called on AIDA’s Norway & Skagerrak cruises.', 'Sonniges Tor zu Südnorwegen („Sørlandet“), regelmäßig auf AIDA-Norwegen- und Skagerrak-Routen angelaufen.'],
      tip: ['Walk across the small pedestrian bridges at Fiskebrygga and enjoy fresh shrimp overlooking the canal.', 'Über die kleinen Brücken an der Fiskebrygga spazieren und frische Krabben direkt am Kanal genießen.'],
      shop: ['Markens gate', 'Main pedestrian shopping street in the grid-shaped Kvadraturen city centre.', 'Zentrale Fußgängerzone Markens gate im schachbrettartig angelegten Zentrum (Kvadraturen).'],
    },
    guide: {
      anchor: [58.1419, 7.9885], pq: 'Lagmannsholmen Cruise Pier Kristiansand', emergency: '112 / 113',
      history: loc(['Founded in 1641 by King Christian IV with a distinctive Renaissance street grid (Kvadraturen), Kristiansand is the capital of Southern Norway.', '1641 von König Christian IV. mit markantem Schachbrettgrundriss (Kvadraturen) gegründet, ist Kristiansand die Hauptstadt Südnorwegens.']),
      rules: [
        loc(['Card payment is accepted everywhere including markets and buses.', 'Kartenzahlung wird überall akzeptiert – auch auf Märkten und in Bussen.']),
        loc(['Respect private residences in quiet Posebyen.', 'In den ruhigen Gassen von Posebyen Rücksicht auf Anwohner nehmen.']),
        loc(['Supermarkets stop selling beer at 20:00 (18:00 Saturdays).', 'Bierverkauf in Supermärkten endet um 20 Uhr (samstags 18 Uhr).']),
      ],
      sights: [
        sight('Fiskebrygga & Posebyen, Kristiansand', [58.1436, 7.9949], [['walk', 'Harbourfront', 'Lagmannsholmen Pier', 'Fiskebrygga / Posebyen', 12, 0, 0]]),
        sight('Odderøya & Bystranda, Kristiansand', [58.1381, 8.0033], [['walk', 'Fiskebrygga → Odderøya', 'Lagmannsholmen Pier', 'Odderøya / Bystranda', 18, 0, 0]]),
      ],
    },
    practical: p(
      ['Lagmannsholmen cruise pier to Fiskebrygga & Markens gate: approx. 600–900 m (10 min walk).', 'Kreuzfahrtkai Lagmannsholmen bis Fiskebrygga & Markens gate: ca. 600–900 m (10 Min. zu Fuß).'],
      ['Easy flat walk directly into the city centre; local buses and taxis also wait at the pier.', 'Bequemer ebener Fußweg direkt ins Zentrum; zudem Busse und Taxis am Kai.'],
      ['May–September (among Norway’s sunniest and warmest summer ports, 17–24 °C).', 'Mai–September (einer der sonnigsten und wärmsten Sommerhäfen Norwegens, 17–24 °C).'],
      ['Norwegian (English widely spoken)', 'Norwegisch (Englisch fast überall verstanden)'],
      SCHENGEN,
      ['Lockers at Kristiansand central station (approx. 8 min walk from the pier).', 'Schließfächer am Bahnhof Kristiansand (ca. 8 Gehminuten vom Pier).'],
      EU_ACCESS,
    ),
  },

  // ======================== MITTELMEER, ADRIA & GRIECHENLAND ========================
  {
    raw: {
      slug: 'palma-de-mallorca', name: 'Palma de Mallorca', cc: 'ES', locode: 'ESPMI', region: 'mediterranean', tz: 'Europe/Madrid', cur: 'EUR',
      terminals: ['Estació Marítima (Porto Pi – Terminals 1–4)', 'Dic de l’Oest (Terminals 5–6)'],
      sights: [
        ['Cathedral La Seu & Old Town', 'Iconic Gothic sandstone cathedral overlooking the bay and Parc de la Mar, surrounded by medieval lanes.', 'Berühmte gotische Kathedrale La Seu über der Bucht und dem Parc de la Mar, umgeben von Altstadtgassen.'],
        ['Castell de Bellver & Sóller Vintage Train', 'Unique circular 14th-century hilltop castle above the port or historic wooden train through the Tramuntana.', 'Einzigartige runde Burg aus dem 14. Jh. über dem Hafen oder nostalgischer Holzzug durch die Tramuntana nach Sóller.'],
      ],
      feature: ['AIDA’s #1 Mediterranean turnaround hub; check whether your ship docks at Porto Pi or Dic de l’Oest.', 'Wichtigster Mittelmeer-Wechselhafen von AIDA; prüfen Sie, ob das Schiff am Porto Pi oder am Dic de l’Oest liegt.'],
      tip: ['EMT city bus line 1 connects Dic de l’Oest and Porto Pi directly with the Cathedral and Plaça d’Espanya.', 'Die Stadtbus-Linie EMT 1 verbindet Dic de l’Oest und Porto Pi günstig direkt mit Kathedrale und Plaça d’Espanya.'],
      shop: ['Passeig del Born & Mercat de l’Olivar', 'Boutiques along Palma’s elegant boulevard plus fresh tapas and local Mallorcan specialties.', 'Boutiquen am Passeig del Born sowie Tapas und mallorquinische Spezialitäten im Mercat de l’Olivar.'],
    },
    guide: {
      anchor: [39.5517, 2.6285], pq: 'Estació Marítima Porto Pi Palma de Mallorca', emergency: '112',
      history: loc(['Founded by the Romans in 123 BC, Palma became capital of the medieval Kingdom of Majorca under King James II, who began building La Seu Cathedral and Bellver Castle.', '123 v. Chr. von den Römern gegründet, wurde Palma unter König Jakob II. Hauptstadt des Königreichs Mallorca – aus dieser Zeit stammen Kathedrale und Castell de Bellver.']),
      rules: [
        loc(['Cover shoulders and knees inside Cathedral La Seu; book tickets online in peak season.', 'In der Kathedrale La Seu Schultern und Knie bedecken; Tickets in der Hauptsaison vorab buchen.']),
        loc(['Wearing swimwear away from the beach in Palma’s streets can be fined.', 'Badekleidung in den Straßen Palmas abseits des Strandes kann mit Bußgeld belegt werden.']),
        loc(['Allow extra taxi/bus time on Saturday turnaround days when multiple ships are in port.', 'An stark frequentierten Wechseltagen mehr Zeit für Bus/Taxi einplanen.']),
      ],
      sights: [
        sight('Cathedral of Santa Maria of Palma (La Seu)', [39.5675, 2.6483], [['bus', 'EMT Line 1', 'Porto Pi / Dic de l’Oest', 'Catedral / Passeig Marítim', 15, 2], ['taxi', '', 'Cruise Terminal', 'La Seu Cathedral', 12, 12, 18]]),
        sight('Castell de Bellver, Palma', [39.5638, 2.6194], [['taxi', '', 'Porto Pi', 'Castell de Bellver', 10, 10, 14], ['bus', 'Hop-On Bus 50', 'Porto Pi', 'Castell de Bellver', 15, 20, 25]]),
      ],
    },
    practical: p(
      ['Porto Pi to Cathedral La Seu: approx. 4 km; Dic de l’Oest: approx. 5.5 km.', 'Porto Pi bis Kathedrale La Seu: ca. 4 km; Dic de l’Oest: ca. 5,5 km.'],
      ['EMT public bus 1 (every ~15 min), cruise shuttle to Cathedral or metered taxi.', 'EMT-Linienbus 1 (alle ca. 15 Min.), Reederei-Shuttle zur Kathedrale oder Taxi.'],
      ['April–November (cruises run nearly year-round; warm Mediterranean climate).', 'April–November (Kreuzfahrten nahezu ganzjährig; mildes Mittelmeerklima).'],
      ['Spanish & Catalan (German & English very widely spoken)', 'Spanisch & Katalanisch (Deutsch und Englisch sehr weit verbreitet)'],
      SCHENGEN,
      ['Luggage storage services near Plaça d’Espanya, Passeig Marítim and Palma Airport.', 'Gepäckaufbewahrung nahe Plaça d’Espanya, am Passeig Marítim und am Flughafen.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'palermo', name: 'Palermo (Sicily)', cc: 'IT', locode: 'ITPMO', region: 'mediterranean', tz: 'Europe/Rome', cur: 'EUR',
      terminals: ['Molo Vittorio Veneto Cruise Terminal'],
      sights: [
        ['Palermo Cathedral & Norman Palace (Cappella Palatina)', 'UNESCO Arab-Norman masterpieces blending golden Byzantine mosaics with Norman stone architecture.', 'UNESCO-Welterbe der Arabisch-Normannischen Baukunst mit goldenen Mosaiken in der Cappella Palatina.'],
        ['Teatro Massimo & Quattro Canti', 'Italy’s largest opera house and baroque four-corner intersection in the heart of Palermo.', 'Italiens größtes Opernhaus und die barocke Kreuzung Quattro Canti mitten im Zentrum.'],
      ],
      feature: ['Classic AIDA Western Mediterranean port; ships dock right in central Palermo within walking distance of the sights.', 'Klassischer AIDA-Hafen im westlichen Mittelmeer; das Schiff liegt zentrumsnah in Laufweite der Sehenswürdigkeiten.'],
      tip: ['Try authentic Sicilian cannoli or arancini at the lively Ballarò or Capo street markets.', 'Echte sizilianische Cannoli oder Arancini auf den lebhaften Märkten Capo oder Ballarò probieren.'],
      shop: ['Via Maqueda & Via Libertà', 'Pedestrian axis packed with cafés, bakeries, Sicilian ceramics and fashion shops.', 'Fußgängerzone mit Cafés, Konditoreien, sizilianischer Keramik und Boutiquen.'],
    },
    guide: {
      anchor: [38.1265, 13.3672], pq: 'Porto di Palermo Cruise Terminal', emergency: '112',
      history: loc(['Founded by the Phoenicians in the 8th century BC, Palermo flourished under Arab and Norman rulers, leaving a unique UNESCO architectural heritage.', 'Im 8. Jahrhundert v. Chr. von Phöniziern gegründet, blühte Palermo unter arabischer und normannischer Herrschaft auf und hinterließ ein einzigartiges UNESCO-Erbe.']),
      rules: [
        loc(['Keep bags closed in busy street markets (Capo, Ballarò, Vucciria).', 'Auf belebten Märkten (Capo, Ballarò, Vucciria) Taschen geschlossen tragen.']),
        loc(['Cover shoulders and knees inside Palermo Cathedral and Monreale.', 'In der Kathedrale von Palermo und in Monreale Schultern und Knie bedecken.']),
        loc(['Agree on taxi prices upfront or insist on the meter.', 'Taxipreise vorab vereinbaren oder auf das Taxameter bestehen.']),
      ],
      sights: [
        sight('Palermo Cathedral & Palazzo dei Normanni', [38.1144, 13.356], [['walk', 'Via Emerico Amari → Via Maqueda', 'Cruise Terminal', 'Palermo Cathedral', 25, 0, 0], ['taxi', '', 'Cruise Terminal', 'Norman Palace', 12, 12, 18]]),
        sight('Teatro Massimo, Palermo', [38.1203, 13.3572], [['walk', 'Via Emerico Amari → Via Ruggero Settimo', 'Cruise Terminal', 'Teatro Massimo', 18, 0, 0]]),
      ],
    },
    practical: p(
      ['Cruise terminal to Teatro Politeama: approx. 800 m; Teatro Massimo: approx. 1.3 km; Cathedral: approx. 2 km.', 'Terminal bis Teatro Politeama: ca. 800 m; Teatro Massimo: ca. 1,3 km; Kathedrale: ca. 2 km.'],
      ['Easy walk into central Palermo; hop-on buses, local buses and taxis right at the port gate.', 'Gut zu Fuß ins Zentrum; Hop-on-Busse, Linienbusse und Taxis direkt am Hafentor.'],
      ['April–June and September–November; July–August can exceed 33 °C.', 'April–Juni und September–November; im Juli–August oft über 33 °C.'],
      ['Italian (English in tourist venues)', 'Italienisch (Englisch in Touristenzentren)'],
      SCHENGEN,
      ['Luggage storage points near Palermo Centrale and Via Roma.', 'Gepäckaufbewahrung nahe Bahnhof Palermo Centrale und Via Roma.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'ajaccio', name: 'Ajaccio (Corsica)', cc: 'FR', locode: 'FRAJA', region: 'mediterranean', tz: 'Europe/Paris', cur: 'EUR',
      terminals: ['Quai des Torpilleurs / Port Tino Rossi'],
      sights: [
        ['Maison Bonaparte & Old Town', 'Birthplace of Napoleon Bonaparte tucked in pastel lanes just minutes from the cruise pier.', 'Geburtshaus Napoleon Bonapartes mitten in pastellfarbenen Altstadtgassen, nur wenige Minuten vom Kai.'],
        ['Îles Sanguinaires (Pointe de la Parata)', 'Dramatic red porphyry headland and coastal tower overlooking the Gulf of Ajaccio.', 'Spektakuläre Küstenlandzunge Pointe de la Parata mit Genueserturm und Blick auf die Îles Sanguinaires.'],
      ],
      feature: ['Popular AIDA Mediterranean stop in Napoleon’s Corsican birthplace; ships berth right beside the old town.', 'Beliebter AIDA-Mittelmeerhafen in Napoleons Geburtsstadt auf Korsika; das Schiff liegt direkt an der Altstadt.'],
      tip: ['Take local bus line 5 from Place de Gaulle along the scenic coast directly to Pointe de la Parata.', 'Mit dem Linienbus 5 ab Place de Gaulle entlang der Küstenstraße günstig bis zur Pointe de la Parata fahren.'],
      shop: ['Rue Fesch & Ajaccio Market (Place Campinchi)', 'Corsican charcuterie, chestnut honey, cheeses and colourful market stalls near the port.', 'Korsische Wurstwaren, Kastanienhonig, Käse und bunte Marktstände nahe dem Hafen.'],
    },
    guide: {
      anchor: [41.9225, 8.7429], pq: 'Ajaccio Cruise Terminal Corsica', emergency: '112',
      history: loc(['Founded by the Genoese in 1492, Ajaccio is Corsica’s capital and famous worldwide as the birthplace of Napoleon Bonaparte in 1769.', '1492 von den Genuesen gegründet, ist Ajaccio die Hauptstadt Korsikas und weltweit als Geburtsort Napoleon Bonapartes (1769) bekannt.']),
      rules: [
        loc(['Wear sturdy shoes if walking the rocky coastal trail at Pointe de la Parata.', 'Für den Küstenweg an der Pointe de la Parata feste Schuhe tragen.']),
        loc(['Many smaller boutiques close during lunch hours.', 'Viele kleinere Läden schließen über die Mittagszeit.']),
        loc(['Respect beach rules at Plage Saint-François right beside the citadel.', 'Badehinweise am Stadtstrand Plage Saint-François nahe der Zitadelle beachten.']),
      ],
      sights: [
        sight('Maison Bonaparte, Ajaccio', [41.918, 8.7385], [['walk', 'Quai Napoléon → Rue Saint-Charles', 'Cruise Pier', 'Maison Bonaparte', 10, 0, 0]]),
        sight('Pointe de la Parata, Ajaccio', [41.895, 8.6095], [['bus', 'Muvistrada Line 5', 'Place de Gaulle', 'Parata', 30, 2, 3], ['taxi', '', 'Cruise Pier', 'Parata', 22, 35, 45]]),
      ],
    },
    practical: p(
      ['Cruise pier to Place Foch & Old Town: approx. 400 m (5 min flat walk).', 'Kreuzfahrtkai bis Place Foch & Altstadt: ca. 400 m (5 Min. zu Fuß).'],
      ['Walk straight into town; tourist road train, bus line 5 (to Parata) and taxis near Place Foch.', 'Direkt zu Fuß in die Altstadt; Bimmelbahn, Buslinie 5 (nach Parata) und Taxis am Place Foch.'],
      ['May–October (sunny Mediterranean climate; pleasant sea temperatures June–October).', 'Mai–Oktober (sonniges Mittelmeerklima; warme Badetemperaturen Juni–Oktober).'],
      ['French & Corsican', 'Französisch & Korsisch'],
      SCHENGEN,
      ['Limited partner storage near Ajaccio port/train station.', 'Begrenzte Gepäckaufbewahrung über Partnershops nahe Hafen/Bahnhof.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'livorno', name: 'Livorno (Florence & Pisa)', cc: 'IT', locode: 'ITLIV', region: 'mediterranean', tz: 'Europe/Rome', cur: 'EUR',
      terminals: ['Porto di Livorno (Alto Fondale / Calata Sgarallino)'],
      sights: [
        ['Pisa – Leaning Tower & Piazza dei Miracoli', 'World-famous Leaning Tower, Cathedral and Baptistery, only ~25–30 minutes from Livorno.', 'Weltberühmter Schiefer Turm, Dom und Baptisterium auf der Piazza dei Miracoli, nur ca. 25–30 Min. entfernt.'],
        ['Florence Historic Centre (Duomo & Ponte Vecchio)', 'Cradle of the Renaissance with Cathedral, Uffizi and Ponte Vecchio, ~90 minutes by train or bus.', 'Wiege der Renaissance mit Dom, Uffizien und Ponte Vecchio, ca. 90 Min. per Zug oder Ausflugsbus.'],
      ],
      feature: ['Key AIDA Tuscany gateway for Pisa, Florence and Lucca; mandatory port shuttle takes guests to Piazza del Municipio.', 'Wichtiger AIDA-Toskana-Hafen für Pisa, Florenz und Lucca; Hafen-Shuttle bringt Gäste zur Piazza del Municipio.'],
      tip: ['If staying in Livorno, explore the charming canal district “Venezia Nuova” and the Terrazza Mascagni sea promenade.', 'Wer in Livorno bleibt: Das Kanalviertel „Venezia Nuova“ und die Schachbrett-Promenade Terrazza Mascagni sind sehenswert.'],
      shop: ['Mercato Centrale (Livorno) & Via Grande', 'Historic 19th-century covered market hall with Tuscan olive oil, pecorino and street food.', 'Historische Markthalle mit toskanischem Olivenöl, Pecorino und Streetfood.'],
    },
    guide: {
      anchor: [43.5522, 10.2981], pq: 'Porto di Livorno Cruise Terminal', emergency: '112',
      history: loc(['Developed by the Medici family in the 16th century as Florence’s free port, Livorno remains Tuscany’s main maritime gateway.', 'Im 16. Jahrhundert von den Medici als Freihafen für Florenz ausgebaut, ist Livorno bis heute das maritime Tor zur Toskana.']),
      rules: [
        loc(['Walking out of industrial Alto Fondale berths is not permitted – take the port shuttle to Piazza del Municipio.', 'Verlassen des Industriehafens zu Fuß nicht erlaubt – Hafen-Shuttle zur Piazza del Municipio nutzen.']),
        loc(['When visiting Florence independently by train, catch an earlier return train to allow a 90-minute buffer.', 'Bei individueller Zugfahrt nach Florenz rechtzeitig zurückfahren (ca. 90 Min. Puffer einplanen).']),
        loc(['Cover shoulders and knees inside Florence Cathedral and Pisa Cathedral.', 'In den Domen von Florenz und Pisa Schultern und Knie bedecken.']),
      ],
      sights: [
        sight('Leaning Tower of Pisa', [43.723, 10.3966], [['train', 'Trenitalia Regionale', 'Livorno Centrale', 'Pisa Centrale (+ 20 min walk / bus)', 35, 3, 4], ['taxi', '', 'Livorno Port', 'Pisa Piazza dei Miracoli', 30, 60, 80]]),
        sight('Florence Cathedral (Duomo)', [43.7731, 11.256], [['train', 'Trenitalia Regionale', 'Livorno Centrale', 'Firenze Santa Maria Novella', 95, 10, 12], ['bus', 'Direct Cruise Express Bus', 'Piazza del Municipio', 'Florence', 90, 35, 45]]),
      ],
    },
    practical: p(
      ['Livorno centre: approx. 1.5 km; Pisa: approx. 25 km; Florence: approx. 95 km.', 'Zentrum Livorno: ca. 1,5 km; Pisa: ca. 25 km; Florenz: ca. 95 km.'],
      ['Port shuttle to Piazza del Municipio (then bus 1 to Livorno Centrale for trains to Pisa/Florence) or direct tour bus.', 'Hafen-Shuttle zur Piazza del Municipio (von dort Bus 1 zum Bahnhof für Züge nach Pisa/Florenz) oder Direktbus.'],
      ['April–October (warm Tuscan spring/autumn; summer can be very hot inland).', 'April–Oktober (angenehmer Frühling/Herbst; im Hochsommer in Florenz oft sehr heiß).'],
      ['Italian (English widely spoken in tourist areas)', 'Italienisch (Englisch in Touristenzentren)'],
      SCHENGEN,
      ['Luggage storage near Livorno Centrale, Pisa Centrale and Firenze SMN.', 'Gepäckaufbewahrung nahe Livorno Centrale, Pisa Centrale und Firenze SMN.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'malaga', name: 'Málaga', cc: 'ES', locode: 'ESAGP', region: 'mediterranean', tz: 'Europe/Madrid', cur: 'EUR',
      terminals: ['Estación Marítima de Levante (Terminals A & B)', 'Palmeral de las Sorpresas'],
      sights: [
        ['Alcazaba Fortress & Gibralfaro Castle', 'Moorish palace fortress with lush courtyards overlooking the Roman theatre and cruise port.', 'Maurische Palastfestung Alcazaba mit Gärten oberhalb des Römischen Theaters und des Kreuzfahrthafens.'],
        ['Picasso Museum & Málaga Cathedral', 'World-class museum in Picasso’s birthplace plus the Renaissance cathedral (“La Manquita”) in the old town.', 'Picasso-Museum in der Geburtsstadt des Künstlers sowie die Kathedrale „La Manquita“ mitten in der Altstadt.'],
      ],
      feature: ['Popular AIDA Western Mediterranean & Trans-Canaries stop with modern Muelle Uno waterfront promenade right by the pier.', 'Beliebter AIDA-Hafen im westlichen Mittelmeer & auf Kanaren-Transreisen mit moderner Uferpromenade Muelle Uno direkt am Kai.'],
      tip: ['Walk along Muelle Uno and Palmeral de las Sorpresas straight into the old town – no transfer needed.', 'Über Muelle Uno und die schattige Promenade Palmeral de las Sorpresas direkt in die Altstadt spazieren.'],
      shop: ['Calle Marqués de Larios & Muelle Uno', 'Marble-paved main shopping boulevard and open-air harbourfront boutiques and tapas bars.', 'Marmor-Einkaufsstraße Calle Larios sowie Boutiquen und Tapas-Bars an der Promenade Muelle Uno.'],
    },
    guide: {
      anchor: [36.7118, -4.4136], pq: 'Málaga Cruise Terminal Levante', emergency: '112',
      history: loc(['Founded by the Phoenicians around 770 BC as Malaka, Málaga combines Roman, Moorish and Andalusian heritage and is famed as Pablo Picasso’s birthplace.', 'Um 770 v. Chr. von Phöniziern als Malaka gegründet, verbindet Málaga römisches, maurisches und andalusisches Erbe und ist Geburtsstadt Pablo Picassos.']),
      rules: [
        loc(['Book Picasso Museum and Alhambra (Granada) tickets well ahead of arrival.', 'Tickets für das Picasso-Museum und die Alhambra (Granada) unbedingt früh vorab buchen.']),
        loc(['Málaga summers are hot – carry water when walking up to Gibralfaro.', 'Im Sommer wird es sehr heiß – beim Aufstieg zum Gibralfaro Wasser mitnehmen.']),
        loc(['Watch belongings on busy Calle Larios and at Playa de la Malagueta.', 'Auf der belebten Calle Larios und am Strand Malagueta auf Wertsachen achten.']),
      ],
      sights: [
        sight('Alcazaba de Málaga', [36.7212, -4.4158], [['walk', 'Muelle Uno → Paseo del Parque', 'Cruise Terminal', 'Alcazaba', 22, 0, 0], ['bus', 'Port Shuttle', 'Terminal Levante', 'Plaza de la Marina', 10, 4, 6]]),
        sight('Museo Picasso Málaga', [36.7216, -4.4184], [['walk', 'Muelle Uno → Plaza de la Marina', 'Cruise Terminal', 'Picasso Museum', 25, 0, 0], ['taxi', '', 'Terminal Levante', 'Old Town', 10, 10, 15]]),
      ],
    },
    practical: p(
      ['Terminal Levante to Muelle Uno: approx. 1 km; Old Town / Alcazaba: approx. 1.8 km.', 'Terminal Levante bis Muelle Uno: ca. 1 km; Altstadt / Alcazaba: ca. 1,8 km.'],
      ['Pleasant flat walk along the breakwater & Muelle Uno, port shuttle bus or taxi.', 'Schöner ebener Fußweg über Muelle Uno, Hafen-Shuttlebus oder Taxi.'],
      ['Year-round sunshine (over 300 sunny days; mild winters around 17 °C).', 'Ganzjährig sonnig (über 300 Sonnentage; milde Winter um 17 °C).'],
      ['Spanish (English widely spoken)', 'Spanisch (Englisch weit verbreitet)'],
      SCHENGEN,
      ['Lockers near Plaza de la Marina and María Zambrano station.', 'Schließfächer nahe Plaza de la Marina und Bahnhof María Zambrano.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'cadiz', name: 'Cádiz', cc: 'ES', locode: 'ESCAD', region: 'mediterranean', tz: 'Europe/Madrid', cur: 'EUR',
      terminals: ['Muelle Alfonso XIII Cruise Terminal'],
      sights: [
        ['Cádiz Cathedral & Torre Tavira', 'Golden-domed baroque cathedral by the Atlantic and the highest watchtower with a Camera Obscura.', 'Kathedrale mit goldener Kuppel direkt am Atlantik sowie der Aussichtsturm Torre Tavira mit Camera Obscura.'],
        ['La Caleta Beach & Old Town Squares', 'Photogenic old-town cove framed by two fortresses and leafy plazas like Plaza de las Flores.', 'Malerische Altstadtbucht La Caleta zwischen zwei Kastellen und lebendige Plätze wie die Plaza de las Flores.'],
      ],
      feature: ['One of Europe’s most walkable cruise ports – the ship docks right beside Cádiz’s historic centre (and gateway to Seville).', 'Einer der fußgängerfreundlichsten Häfen Europas – das Schiff liegt direkt an der Altstadt (und ist Tor nach Sevilla).'],
      tip: ['Follow the colour-coded walking routes painted right onto the pavements from the port gate.', 'Den farblich markierten Fußgänger-Routen direkt auf dem Pflaster ab dem Hafentor folgen.'],
      shop: ['Mercado Central & Calle Columela', 'Lively covered food market with fresh seafood tapas (pescaíto frito) and pedestrian shopping.', 'Lebhafte Markthalle mit frischen Tapas (Pescaíto frito) und Einkaufsstraße Calle Columela.'],
    },
    guide: {
      anchor: [36.5357, -6.2886], pq: 'Muelle Alfonso XIII Cruise Terminal Cádiz', emergency: '112',
      history: loc(['Founded by Phoenicians around 1100 BC as Gadir, Cádiz is considered Western Europe’s oldest continuously inhabited city and served as Spain’s Atlantic treasure fleet port.', 'Um 1100 v. Chr. von Phöniziern als Gadir gegründet, gilt Cádiz als älteste durchgehend bewohnte Stadt Westeuropas und war einst Hafen der spanischen Silberflotte.']),
      rules: [
        loc(['Seville is ~125 km away (~1 h 40 min by train) – allow generous buffers if travelling independently.', 'Sevilla liegt ca. 125 km entfernt (ca. 1 Std. 40 Min. per Zug) – großen Zeitpuffer einplanen.']),
        loc(['Many traditional shops take siesta roughly from 14:00 to 17:00.', 'Viele traditionelle Geschäfte halten ca. zwischen 14:00 und 17:00 Uhr Siesta.']),
        loc(['Book Torre Tavira Camera Obscura time slots ahead on multi-ship days.', 'Für die Camera Obscura im Torre Tavira an gut besuchten Tagen vorab reservieren.']),
      ],
      sights: [
        sight('Catedral de Cádiz', [36.529, -6.2952], [['walk', 'Plaza de San Juan de Dios', 'Muelle Alfonso XIII', 'Cádiz Cathedral', 12, 0, 0]]),
        sight('Playa de La Caleta, Cádiz', [36.5305, -6.3056], [['walk', 'Old Town / Campo del Sur', 'Muelle Alfonso XIII', 'La Caleta Beach', 22, 0, 0], ['taxi', '', 'Cruise Pier', 'La Caleta', 8, 8, 12]]),
      ],
    },
    practical: p(
      ['Muelle Alfonso XIII directly borders Cádiz Old Town (approx. 300 m to Plaza de San Juan de Dios).', 'Muelle Alfonso XIII grenzt direkt an die Altstadt von Cádiz (ca. 300 m bis Plaza de San Juan de Dios).'],
      ['Everything in Cádiz is flat and walkable; trains to Jerez and Seville depart 500 m from the pier.', 'In Cádiz ist alles eben und zu Fuß erreichbar; Züge nach Jerez und Sevilla fahren 500 m vom Kai ab.'],
      ['Year-round Atlantic-Andalusian climate (mild winters, sunny warm summers).', 'Ganzjährig sonniges andalusisches Atlantikklima (milde Winter, warme Sommer).'],
      ['Spanish (English in tourist areas)', 'Spanisch (Englisch in Touristenzentren)'],
      SCHENGEN,
      ['Lockers near Cádiz railway station (5 min walk).', 'Schließfächer nahe dem Bahnhof Cádiz (5 Min. zu Fuß).'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'corfu', name: 'Corfu', cc: 'GR', locode: 'GRCFU', region: 'mediterranean', tz: 'Europe/Athens', cur: 'EUR',
      terminals: ['New Port of Corfu (Neo Limani Cruise Terminal)'],
      sights: [
        ['Corfu Old Town (UNESCO) & Old Fortress', 'Venetian arcades (Liston), pastel alleyways and dramatic fortress overlooking the Ionian Sea.', 'Venezianische Arkaden (Liston), pastellfarbene Gassen (UNESCO-Welterbe) und die Alte Festung.'],
        ['Achilleion Palace & Paleokastritsa', 'Empress Sisi’s hilltop palace and Corfu’s famous emerald cliff-lined bays on the west coast.', 'Schloss Achilleion von Kaiserin Sisi sowie die smaragdgrünen Felsbuchten von Paleokastritsa.'],
      ],
      feature: ['Major AIDA Adriatic Sea turnaround hub; free port shuttle reaches the terminal gate, then bus 16 or walk to Old Town.', 'Wichtiger AIDA-Adria-Wechselhafen; Hafen-Shuttle zum Terminal, danach Bus 16 oder Spaziergang in die Altstadt.'],
      tip: ['Have a coffee under the Venetian arches of the Liston overlooking the Spianada green.', 'Einen Kaffee unter den venezianischen Arkaden des Liston mit Blick auf den Spianada-Platz genießen.'],
      shop: ['Nikiforou Theotoki & Old Town Lanes', 'Olive-wood carvings, kumquat liqueur, Greek olive oil and summer boutiques.', 'Olivenholz-Schnitzereien, Kumquat-Likör, griechisches Olivenöl und kleine Boutiquen.'],
    },
    guide: {
      anchor: [39.6279, 19.9082], pq: 'New Port of Corfu Cruise Terminal', emergency: '112',
      history: loc(['Shaped by four centuries of Venetian rule (1386–1797) and later British protectorate, Corfu Old Town is a UNESCO World Heritage gem.', 'Geprägt von vier Jahrhunderten venezianischer Herrschaft (1386–1797) und britischer Zeit, zählt Korfu-Stadt zum UNESCO-Welterbe.']),
      rules: [
        loc(['Dress modestly when visiting St. Spyridon Church and island monasteries.', 'In der Kirche St. Spyridon und in Klöstern Schultern und Knie bedecken.']),
        loc(['Agree on taxi fares for island tours (Paleokastritsa / Kanoni) before departure.', 'Taxipreise für Inselrundfahrten (Paleokastritsa / Kanoni) vorab fest vereinbaren.']),
        loc(['Summer heat is strong – carry water and sun protection.', 'Im Sommer ist es sehr warm – Wasser und Sonnenschutz mitnehmen.']),
      ],
      sights: [
        sight('Old Fortress & Liston, Corfu Town', [39.6238, 19.9277], [['bus', 'City Bus 16', 'New Port Gate', 'Spianada / Old Town', 12, 1.5, 2], ['walk', 'Coastal road', 'New Port Gate', 'Old Town', 25, 0, 0]]),
        sight('Paleokastritsa Monastery, Corfu', [39.6713, 19.7002], [['taxi', '', 'New Port Corfu', 'Paleokastritsa', 35, 55, 75], ['bus', 'Green Bus A9', 'Corfu Bus Terminal', 'Paleokastritsa', 45, 3, 4]]),
      ],
    },
    practical: p(
      ['New Port gate to Corfu Old Town: approx. 2 km (25 min coastal walk or 10 min bus).', 'Hafentor bis Korfu-Altstadt: ca. 2 km (25 Min. am Meer entlang oder 10 Min. per Bus).'],
      ['Free shuttle inside the port to the terminal, then public bus 16, taxi or walk into Old Town.', 'Kostenloser Shuttle im Hafen zum Terminal, danach Linienbus 16, Taxi oder Fußweg in die Altstadt.'],
      ['May–October (warm sunny Ionian summer; lush green island in spring).', 'Mai–Oktober (sonniger ionischer Sommer; im Frühling besonders grün).'],
      ['Greek (English & often German spoken in tourist areas)', 'Griechisch (Englisch und häufig auch Deutsch verstanden)'],
      SCHENGEN,
      ['Luggage storage lockers and shops near the New Port entrance.', 'Gepäckaufbewahrung in Shops nahe dem Ausgang des Neuen Hafens.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'kotor', name: 'Kotor', cc: 'ME', locode: 'MEKOT', region: 'mediterranean', tz: 'Europe/Podgorica', cur: 'EUR',
      terminals: ['Port of Kotor Quay (Old Town Gate)', 'Kotor Bay Tender Anchorage'],
      sights: [
        ['Kotor Old Town & San Giovanni Fortress', 'UNESCO walled Venetian town tucked under sheer limestone cliffs; 1,350 steps lead to the fortress panorama.', 'UNESCO-ummauerte venezianische Altstadt unter steilen Kalkfelsen; 1.350 Stufen führen zur Festung San Giovanni.'],
        ['Perast & Our Lady of the Rocks', 'Baroque lakeside-style village in the Bay of Kotor and its tiny man-made church island.', 'Barockes Küstenstädtchen Perast in der Bucht von Kotor und die kleine Kircheninsel Maria vom Felsen.'],
      ],
      feature: ['One of the most dramatic sail-ins in Europe through the fjord-like Bay of Kotor; AIDA Adriatic highlight.', 'Eine der spektakulärsten Hafeneinfahrten Europas durch die fjordartige Bucht von Kotor; AIDA-Adria-Highlight.'],
      tip: ['Be up on deck at least 90 minutes before arrival for the breathtaking sail through the Bay of Kotor!', 'Mindestens 90 Minuten vor Ankunft an Deck sein – die Einfahrt durch die Bucht von Kotor ist atemberaubend!'],
      shop: ['Stari Grad (Old Town) Squares', 'Local Montenegrin wine, olive oil, handmade souvenirs and shaded café terraces.', 'Montenegrinischer Wein, Olivenöl, Handwerk und schattige Café-Terrassen in der Altstadt.'],
    },
    guide: {
      anchor: [42.4259, 18.7675], pq: 'Port of Kotor Cruise Terminal', emergency: '112',
      history: loc(['Fortified since Illyrian and Roman times and ruled by Venice for nearly 400 years, Kotor’s dramatic bay and medieval walled town are a UNESCO World Heritage site.', 'Seit illyrischer und römischer Zeit befestigt und fast 400 Jahre venezianisch, zählen Kotor und seine Bucht zum UNESCO-Welterbe.']),
      rules: [
        loc(['Montenegro uses the Euro (EUR), though it is outside the EU – check mobile roaming charges!', 'Montenegro nutzt den Euro (EUR), gehört aber NICHT zur EU – Handy-Roaming vorher prüfen/abschalten!']),
        loc(['Bring plenty of water and sturdy shoes if climbing the 1,350 steps to San Giovanni Fortress.', 'Für die 1.350 Stufen zur Festung San Giovanni reichlich Wasser und feste Schuhe mitnehmen.']),
        loc(['Allow extra buffer time for tender boats back to the ship if anchored in the bay.', 'Wenn das Schiff auf Reede liegt, ausreichend Zeitpuffer für die Tenderboote einplanen.']),
      ],
      sights: [
        sight('Kotor Old Town & Fortress', [42.4247, 18.7712], [['walk', 'Sea Gate', 'Port of Kotor', 'Old Town & Fortress trail', 5, 0, 0]]),
        sight('Perast & Our Lady of the Rocks', [42.4864, 18.6989], [['ferry', 'Speedboat / Bay Excursion', 'Kotor Pier', 'Perast & Island', 25, 25, 40], ['taxi', '', 'Kotor Pier', 'Perast', 20, 25, 35]]),
      ],
    },
    practical: p(
      ['Port of Kotor pier / tender landing is directly opposite the Old Town Sea Gate (approx. 100 m).', 'Kreuzfahrtkai / Tenderanleger liegt direkt gegenüber dem Altstadttor (ca. 100 m).'],
      ['Walk straight through the Sea Gate into Old Town; bay boats and taxis to Perast wait right outside.', 'Direkt zu Fuß durch das Seetor in die Altstadt; Boote und Taxis nach Perast warten gleich nebenan.'],
      ['May–October (warm Adriatic summers; dramatic morning mist in spring/autumn).', 'Mai–Oktober (warme Adria-Sommer; im Frühling/Herbst oft malerisch klar).'],
      ['Montenegrin (English widely spoken)', 'Montenegrinisch (Englisch weit verbreitet)'],
      ['Non-EU/non-Schengen country – valid passport (or accepted EU ID card depending on nationality); check cruise line rules & roaming.', 'Nicht-EU-/Nicht-Schengen-Land – gültiger Reisepass empfohlen; Einreise- und Roaming-Hinweise prüfen!'],
      ['Small storage shops near Kotor bus station / Old Town gate.', 'Kleine Gepäckaufbewahrungen nahe Busbahnhof und Altstadttor.'],
      ['Old Town lanes are flat marble cobblestones; fortress climb has 1,350 steep stone steps.', 'Altstadtgassen sind ebenes Marmorpflaster; der Festungsaufstieg hat 1.350 steile Stufen.'],
    ),
  },
  {
    raw: {
      slug: 'santorini', name: 'Santorini', cc: 'GR', locode: 'GRJTR', region: 'mediterranean', tz: 'Europe/Athens', cur: 'EUR',
      terminals: ['Skala Old Port (Tender Landing below Fira)', 'Athinios Port (Excursion Tenders)'],
      sights: [
        ['Oia Sunset Village (Blue Domes)', 'World-famous whitewashed clifftop village with blue-domed churches overlooking the volcanic caldera.', 'Weltberühmtes weißes Klippendorf mit blauen Kuppeln hoch über der vulkanischen Caldera.'],
        ['Fira Caldera Walk & Archaeological Museum', 'Capital perched 260 m above the old port with cliffside promenades and ancient Akrotiri artefacts.', 'Inselhauptort 260 m über dem Hafen mit spektakulärem Kraterrand-Spazierweg und Akrotiri-Funden.'],
      ],
      feature: ['Iconic AIDA Eastern Mediterranean tender port; access Fira by cable car or 588 zigzag steps (allow long return queues).', 'Ikonischer AIDA-Tenderhafen im östlichen Mittelmeer; nach Fira per Seilbahn oder 588 Stufen (Wartezeiten für Rückfahrt einplanen!).'],
      tip: ['Take the speed-boat transfer directly from Skala Old Port to Ammoudi Bay (Oia) to bypass the morning cable car line.', 'Direkt ab Skala Old Port per Boot nach Oia (Ammoudi Bay) fahren, um morgens die Seilbahn-Warteschlange zu umgehen.'],
      shop: ['Fira Gold Street (Ypapantis) & Oia Lanes', 'Greek jewellery, volcanic pumice cosmetics, local Assyrtiko wines and caldera-view boutiques.', 'Griechischer Schmuck, lokaler Assyrtiko-Wein und kleine Boutiquen mit Caldera-Blick.'],
    },
    guide: {
      anchor: [36.4197, 25.4281], pq: 'Old Port Skala Fira Santorini', emergency: '112',
      history: loc(['Shaped by one of history’s largest volcanic eruptions around 1600 BC, Santorini’s flooded caldera hosts the ancient Minoan site of Akrotiri and iconic Cycladic cliff villages.', 'Geformt durch einen gewaltigen Vulkanausbruch um 1600 v. Chr., beherbergt die Caldera Santorins das minoische Akrotiri und weltberühmte Kykladendörfer.']),
      rules: [
        loc(['Cable car return queues can exceed 60–90 minutes when several ships call – start heading down early!', 'Die Warteschlange an der Seilbahn für die Rückfahrt kann 60–90 Min. dauern – unbedingt früh zurückkehren!']),
        loc(['Do not climb onto blue-domed church roofs or private terraces for photos.', 'Für Fotos niemals auf blaue Kirchendächer oder private Terrassen klettern.']),
        loc(['Avoid riding donkeys up the steep steps in high heat; use the cable car or walk carefully.', 'Auf Eselsritte bei Hitze aus Tierschutzgründen verzichten; Seilbahn nutzen oder vorsichtig gehen.']),
      ],
      sights: [
        sight('Oia, Santorini', [36.4618, 25.3753], [['bus', 'KTEL Bus (from Fira)', 'Fira Bus Station', 'Oia', 25, 2], ['ferry', 'Water Taxi + Bus', 'Skala Old Port', 'Ammoudi / Oia', 30, 20, 30]]),
        sight('Fira Caldera Promenade, Santorini', [36.4166, 25.4324], [['cable', 'Santorini Cable Car', 'Skala Old Port', 'Fira', 4, 6], ['walk', 'Karavolades Stairs (588 steps)', 'Skala Old Port', 'Fira', 30, 0, 0]]),
      ],
    },
    practical: p(
      ['Tender lands at Skala directly below Fira (260 m vertical climb); Oia is approx. 11 km north.', 'Tender landet in Skala direkt unterhalb von Fira (260 Höhenmeter); Oia liegt ca. 11 km nördlich.'],
      ['Cable car (3–4 min) from Skala to Fira, then KTEL bus or taxi to Oia; cruise excursions often tender to Athinios.', 'Seilbahn (3–4 Min.) ab Skala nach Fira, dann KTEL-Bus oder Taxi nach Oia; Schiffsausflüge oft über Athinios.'],
      ['May–October (dry sunny Aegean climate; Meltemi winds possible July–August).', 'Mai–Oktober (trockenes sonniges Ägäis-Klima; im Juli–August teils Meltemi-Wind).'],
      ['Greek (English widely spoken)', 'Griechisch (Englisch überall verstanden)'],
      SCHENGEN,
      ['Not a turnaround port; limited storage in Fira near the bus station.', 'Typischer Tages-Tenderhafen; begrenzte Gepäckaufbewahrung nahe Busbahnhof Fira.'],
      ['Challenging for wheelchairs due to tendering, steep caldera lanes and numerous steps.', 'Für Rollstühle anspruchsvoll (Tenderboote, steile Gassen und zahlreiche Stufen in Fira/Oia).'],
    ),
  },
  {
    raw: {
      slug: 'rhodes', name: 'Rhodes', cc: 'GR', locode: 'GRRHO', region: 'mediterranean', tz: 'Europe/Athens', cur: 'EUR',
      terminals: ['Tourist Port of Rhodes (Akandia Cruise Pier)'],
      sights: [
        ['Medieval Old Town & Palace of the Grand Master', 'Europe’s largest inhabited medieval walled town (UNESCO) with Street of the Knights, 5 min from the ship.', 'Europas größte bewohnte mittelalterliche Festungsstadt (UNESCO) mit Ritterstraße, 5 Min. vom Schiff.'],
        ['Lindos Acropolis & St. Paul’s Bay', 'Whitewashed hillside village crowned by an ancient cliffside temple above turquoise coves, ~50 km south.', 'Weißes Dorf unterhalb einer antiken Akropolis hoch über türkisfarbenen Buchten, ca. 50 km südlich.'],
      ],
      feature: ['Classic AIDA Eastern Mediterranean port; cruise ships dock right outside the medieval fortress walls of Rhodes Town.', 'Klassischer AIDA-Hafen im östlichen Mittelmeer; das Schiff liegt direkt vor den mittelalterlichen Festungsmauern.'],
      tip: ['Walk through the atmospheric Street of the Knights early in the morning before tour groups fill the Old Town.', 'Die Ritterstraße (Odos Ippoton) gleich morgens besuchen, bevor die großen Gruppen eintreffen.'],
      shop: ['Sokratous Street & Mandraki Harbour', 'Natural sea sponges, Greek leather sandals, ceramics and tavernas inside the walled city.', 'Naturschwämme, griechische Ledersandalen, Keramik und Tavernen in der Altstadt.'],
    },
    guide: {
      anchor: [36.4439, 28.2348], pq: 'Rhodes Cruise Port Tourist Harbour', emergency: '112',
      history: loc(['Home to the ancient Colossus of Rhodes and stronghold of the Knights Hospitaller (1309–1522), Rhodes’ medieval walled town is a UNESCO World Heritage site.', 'Heimat des antiken Kolosses von Rhodos und Sitz des Johanniterordens (1309–1522) – die mittelalterliche Altstadt ist UNESCO-Welterbe.']),
      rules: [
        loc(['Wear grippy shoes on the polished pebble pavements (chochlakia) in the Old Town.', 'Auf dem glatten Kieselsteinpflaster der Altstadt rutschfeste Schuhe tragen.']),
        loc(['Summer temperatures at Lindos Acropolis are intense – bring hat, sunscreen and water.', 'An der Akropolis von Lindos ist es im Sommer sehr heiß – Hut, Sonnencreme und Wasser mitnehmen.']),
        loc(['Check official fixed taxi fare boards right outside the cruise port gate.', 'Offizielle Festpreis-Tafeln der Taxis direkt am Hafenausgang beachten.']),
      ],
      sights: [
        sight('Palace of the Grand Master, Rhodes', [36.4457, 28.2241], [['walk', 'Marine Gate → Street of the Knights', 'Cruise Pier', 'Grand Master Palace', 15, 0, 0]]),
        sight('Acropolis of Lindos, Rhodes', [36.0914, 28.0884], [['bus', 'KTEL Bus', 'Rhodes Central Bus Station', 'Lindos', 75, 5.5, 6], ['taxi', '', 'Cruise Pier', 'Lindos', 55, 70, 90]]),
      ],
    },
    practical: p(
      ['Cruise pier to Medieval Old Town walls: approx. 400 m (5 min walk); Lindos: approx. 50 km.', 'Kreuzfahrtkai bis Altstadtmauer: ca. 400 m (5 Min. zu Fuß); Lindos: ca. 50 km.'],
      ['Walk straight into the Old Town; taxis, hop-on buses and KTEL buses to Lindos nearby.', 'Direkt zu Fuß in die Altstadt; Taxis, Sightseeing-Busse und KTEL-Busse nach Lindos in Laufweite.'],
      ['April–November (300+ sunny days; warm Mediterranean summers).', 'April–November (über 300 Sonnentage; warme Mittelmeersommer).'],
      ['Greek (English & German widely understood)', 'Griechisch (Englisch und oft auch Deutsch verstanden)'],
      SCHENGEN,
      ['Luggage storage shops near Mandraki and Old Town gates.', 'Gepäckaufbewahrung nahe Hafen Mandraki und Altstadttoren.'],
      ['Harbourfront and main Old Town streets are flat; pebble paving can be bumpy.', 'Hafenpromenade und Hauptgassen eben; das Kieselsteinpflaster ist teils uneben.'],
    ),
  },
  {
    raw: {
      slug: 'heraklion', name: 'Heraklion (Crete)', cc: 'GR', locode: 'GRHER', region: 'mediterranean', tz: 'Europe/Athens', cur: 'EUR',
      terminals: ['Heraklion Cruise Terminal (Pier III / IV)'],
      sights: [
        ['Palace of Knossos', 'Europe’s oldest Bronze Age Minoan palace complex (associated with King Minos & the Minotaur), ~15 min away.', 'Ältester minoischer Palastkomplex Europas (König Minos & Minotaurus), nur ca. 15 Min. vom Hafen entfernt.'],
        ['Heraklion Archaeological Museum & Koules Fortress', 'World’s finest collection of Minoan art plus the 16th-century Venetian fortress at the harbour entrance.', 'Weltweit bedeutendste Sammlung minoischer Kunst sowie die venezianische Festung Koules am Hafen.'],
      ],
      feature: ['Major AIDA Eastern Mediterranean turnaround & call port; free port shuttle reaches the harbour gate.', 'Wichtiger AIDA-Wechsel- und Anlaufhafen auf Kreta; kostenloser Hafen-Shuttle bringt Gäste zum Ausgang.'],
      tip: ['Buy a combined ticket for Knossos and the Archaeological Museum, and visit Knossos early before midday heat.', 'Kombiticket für Knossos und Archäologisches Museum nutzen – Knossos am besten gleich morgens besuchen.'],
      shop: ['25th August Street & Central Market (1866 Street)', 'Cretan olive oil, thyme honey, raki, herbs and pedestrian cafés.', 'Kretisches Olivenöl, Thymianhonig, Raki, Kräuter und Cafés in der Fußgängerzone.'],
    },
    guide: {
      anchor: [35.3446, 25.1462], pq: 'Heraklion Cruise Terminal Crete', emergency: '112',
      history: loc(['Crete’s capital grew beside the ancient Minoan harbour of Knossos and was heavily fortified by Venice as Candia before joining Greece in 1913.', 'Kretas Hauptstadt entstand nahe dem minoischen Knossos, wurde unter Venedig als Candia befestigt und gehört seit 1913 zu Griechenland.']),
      rules: [
        loc(['Use the mandatory free shuttle bus inside the port to reach the main gate.', 'Im Hafengelände den kostenlosen Shuttlebus bis zum Haupttor nutzen.']),
        loc(['Knossos has limited shade – bring water, sun hat and sunscreen.', 'In Knossos gibt es wenig Schatten – Wasser, Sonnenhut und Sonnencreme einpacken.']),
        loc(['Book Knossos time-slot tickets online in high season to skip long queues.', 'In der Hauptsaison Zeitfenster-Tickets für Knossos vorab buchen.']),
      ],
      sights: [
        sight('Palace of Knossos, Crete', [35.2979, 25.1632], [['bus', 'City Bus 2', 'Heraklion Port / Bus Stop', 'Knossos', 20, 1.6, 2], ['taxi', '', 'Port Gate', 'Knossos', 15, 15, 22]]),
        sight('Heraklion Archaeological Museum & Koules', [35.3391, 25.1375], [['walk', 'Coastal road → 25th August St', 'Port Gate', 'Archaeological Museum', 15, 0, 0]]),
      ],
    },
    practical: p(
      ['Port gate to Heraklion centre & Archaeological Museum: approx. 1 km; Knossos: approx. 6 km.', 'Hafentor bis Zentrum & Archäologisches Museum: ca. 1 km; Knossos: ca. 6 km.'],
      ['Free port shuttle to gate, then walk to centre or take bus 2 / taxi directly to Knossos.', 'Kostenloser Shuttle zum Hafentor, danach zu Fuß ins Zentrum oder per Bus 2 / Taxi direkt nach Knossos.'],
      ['April–November (long warm Cretan season; pleasant even in October/November).', 'April–November (lange warme Saison auf Kreta; auch im Herbst sehr angenehm).'],
      ['Greek (English & German widely understood)', 'Griechisch (Englisch und häufig auch Deutsch verstanden)'],
      SCHENGEN,
      ['Luggage storage right near the central bus station opposite the port gate.', 'Gepäckaufbewahrung direkt nahe dem zentralen Busbahnhof gegenüber dem Hafentor.'],
      EU_ACCESS,
    ),
  },

  // ======================== KANAREN & MADEIRA ========================
  {
    raw: {
      slug: 'las-palmas', name: 'Las Palmas (Gran Canaria)', cc: 'ES', locode: 'ESLPA', region: 'canary-islands', tz: 'Atlantic/Canary', cur: 'EUR',
      terminals: ['Muelle Santa Catalina (Cruise Terminal)'],
      sights: [
        ['Playa de Las Canteras', 'Three-kilometre golden city beach sheltered by a natural reef, just 5 minutes on foot from the ship.', 'Drei Kilometer langer goldener Stadtstrand mit natürlichem Riff, nur 5 Gehminuten vom Schiff entfernt.'],
        ['Vegueta Old Town & Casa de Colón', 'Historic 15th-century colonial quarter with Santa Ana Cathedral and the Columbus House museum.', 'Historische Altstadt Vegueta aus dem 15. Jh. mit Kathedrale Santa Ana und Kolumbus-Haus.'],
      ],
      feature: ['AIDA’s #1 Canary Islands winter turnaround port – Santa Catalina pier sits right next to beach and shopping.', 'Wichtigster AIDA-Wechselhafen auf den Kanaren im Winter – Muelle Santa Catalina liegt direkt an Strand und City.'],
      tip: ['Walk 5 minutes straight across the isthmus to Playa de Las Canteras for an effortless beach & tapas day.', 'Nur 5 Minuten quer über die Landzunge zur Playa de Las Canteras spazieren – ideal für Strand & Tapas.'],
      shop: ['El Muelle Shopping Centre & Calle Triana', 'Mall directly at the pier plus pedestrian shopping and cafés in historic Triana.', 'Einkaufszentrum El Muelle direkt am Pier sowie Fußgängerzone und Cafés in Triana.'],
    },
    guide: {
      anchor: [28.1419, -15.4241], pq: 'Muelle Santa Catalina Cruise Terminal Las Palmas', emergency: '112',
      history: loc(['Founded in 1478, Las Palmas was a crucial resupply stop for Christopher Columbus in 1492 and remains the Canary Islands’ largest city and major Atlantic port.', '1478 gegründet, war Las Palmas 1492 wichtiger Zwischenstopp für Christoph Kolumbus und ist heute die größte Stadt der Kanaren.']),
      rules: [
        loc(['Canary Islands are in Western European Time (1 hour behind mainland Germany).', 'Auf den Kanaren gilt westeuropäische Zeit (1 Stunde hinter Deutschland).']),
        loc(['Obey beach flag colours at Las Canteras and Maspalomas dunes.', 'Strandflaggen an Las Canteras und den Dünen von Maspalomas beachten.']),
        loc(['Canary Islands are a special VAT zone (IGIC) – check EU customs allowances when bringing goods back to Germany.', 'Die Kanaren sind steuerliches Sondergebiet (nicht Teil des EU-Zollgebiets) – Zollfreimengen beachten!']),
      ],
      sights: [
        sight('Playa de Las Canteras, Las Palmas', [28.1404, -15.435], [['walk', 'Parque Santa Catalina', 'Muelle Santa Catalina', 'Las Canteras Beach', 8, 0, 0]]),
        sight('Vegueta & Casa de Colón, Las Palmas', [28.1016, -15.4143], [['bus', 'Guaguas Line 1 / 12', 'Santa Catalina', 'Teatro / Vegueta', 20, 1.4], ['taxi', '', 'Santa Catalina', 'Vegueta', 12, 8, 12]]),
      ],
    },
    practical: p(
      ['Muelle Santa Catalina to Parque Santa Catalina / Las Canteras: approx. 400 m; Vegueta Old Town: approx. 5 km.', 'Muelle Santa Catalina bis Parque Santa Catalina / Las Canteras: ca. 400 m; Altstadt Vegueta: ca. 5 km.'],
      ['Walk directly to Las Canteras & El Muelle; yellow Guaguas buses (Line 1/12) or taxis to Vegueta.', 'Zu Fuß nach Las Canteras & El Muelle; gelbe Guaguas-Busse (Linie 1/12) oder Taxis nach Vegueta.'],
      ['Year-round “eternal spring” (20–26 °C); peak AIDA season is October–April.', 'Ganzjährig „ewiger Frühling“ (20–26 °C); Haupt-AIDA-Saison Oktober–April.'],
      ['Spanish (German & English widely spoken)', 'Spanisch (Deutsch und Englisch weit verbreitet)'],
      SCHENGEN,
      ['Lockers at Santa Catalina bus interchange and El Muelle area.', 'Schließfächer am Busbahnhof Santa Catalina und rund um El Muelle.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'tenerife', name: 'Santa Cruz de Tenerife', cc: 'ES', locode: 'ESSCT', region: 'canary-islands', tz: 'Atlantic/Canary', cur: 'EUR',
      terminals: ['Muelle Sur Cruise Terminal (Estación Marítima)'],
      sights: [
        ['Teide National Park (UNESCO)', 'Spain’s highest volcano (3,715 m) with lunar lava landscapes and cable car views above the clouds.', 'Spaniens höchster Vulkan (3.715 m, UNESCO-Welterbe) mit bizarren Lavalandschaften und Seilbahn über den Wolken.'],
        ['Auditorio de Tenerife & Playa de Las Teresitas', 'Calatrava’s sweeping white concert hall by the sea plus golden Sahara-sand beach backed by Anaga mountains.', 'Calatravas weißes Konzerthaus am Meer sowie der goldene Palmenstrand Las Teresitas vor dem Anaga-Gebirge.'],
      ],
      feature: ['Major AIDA Canary Islands turnaround & call port; Plaza de España is just outside the port.', 'Wichtiger AIDA-Kanaren-Wechsel- und Anlaufhafen; die Plaza de España liegt direkt vor dem Hafen.'],
      tip: ['Take TITSA bus 910 from Plaza de España directly to palm-fringed Playa de Las Teresitas (~20 min).', 'Mit dem grünen TITSA-Bus 910 ab Plaza de España in ca. 20 Min. günstig zum Palmenstrand Las Teresitas fahren.'],
      shop: ['Calle del Castillo & Mercado de Nuestra Señora de África', 'Main pedestrian shopping street and Moorish-style market hall with tropical fruits and mojo sauces.', 'Fußgängerzone Calle del Castillo und maurische Markthalle mit exotischen Früchten und Mojo-Saucen.'],
    },
    guide: {
      anchor: [28.4694, -16.2414], pq: 'Santa Cruz de Tenerife Cruise Terminal', emergency: '112',
      history: loc(['Founded in 1494, Santa Cruz repelled Admiral Nelson’s fleet in 1797 and is famous today for one of the world’s largest carnivals and proximity to Mount Teide.', '1494 gegründet, wehrte Santa Cruz 1797 Admiral Nelsons Flotte ab und ist heute für seinen weltberühmten Karneval und den Vulkan Teide bekannt.']),
      rules: [
        loc(['Pack warm layers for Teide National Park – at 2,200 m+ it can be 15 °C colder than at the port.', 'Für den Teide-Nationalpark warme Jacke einpacken – auf über 2.200 m oft 15 °C kälter als am Hafen.']),
        loc(['Canary Islands are outside the EU customs union – observe duty-free limits.', 'Kanaren sind EU-Zoll-Sondergebiet – Zollfreimengen für Tabak/Alkohol/Waren beachten.']),
        loc(['Time zone is WET (1 hour behind mainland Germany).', 'Zeitzone ist WET (1 Stunde hinter Deutschland).']),
      ],
      sights: [
        sight('Parque Nacional del Teide, Tenerife', [28.2723, -16.6425], [['bus', 'Excursion / Rental Car', 'Santa Cruz Port', 'Teide National Park', 75, 45, 70], ['taxi', '', 'Santa Cruz Port', 'Teide (half-day tour)', 75, 160, 220]]),
        sight('Playa de Las Teresitas, Tenerife', [28.5086, -16.1862], [['bus', 'TITSA Line 910', 'Intercambiador / Plaza de España', 'Las Teresitas', 22, 1.4, 2], ['taxi', '', 'Cruise Terminal', 'Las Teresitas', 15, 15, 22]]),
      ],
    },
    practical: p(
      ['Muelle Sur to Plaza de España: approx. 1 km (free port shuttle or 12 min flat walk).', 'Muelle Sur bis Plaza de España: ca. 1 km (kostenloser Hafen-Shuttle oder 12 Min. zu Fuß).'],
      ['Free shuttle inside the port to Plaza de España; tram to La Laguna, TITSA buses and taxis nearby.', 'Kostenloser Hafen-Shuttle zur Plaza de España; Straßenbahn nach La Laguna, TITSA-Busse und Taxis nahebei.'],
      ['Year-round mild spring climate (20–26 °C); peak AIDA season October–April.', 'Ganzjährig mild (20–26 °C); AIDA-Hauptsaison Oktober–April.'],
      ['Spanish (German & English widely spoken)', 'Spanisch (Deutsch und Englisch weit verbreitet)'],
      SCHENGEN,
      ['Lockers at Intercambiador Santa Cruz bus/tram hub.', 'Schließfächer am Bus-/Straßenbahn-Knoten Intercambiador Santa Cruz.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'funchal-madeira', name: 'Funchal (Madeira)', cc: 'PT', locode: 'PTFNC', region: 'canary-islands', tz: 'Atlantic/Madeira', cur: 'EUR',
      terminals: ['Molhe da Pontinha (South & North Cruise Pier)'],
      sights: [
        ['Monte Cable Car & Toboggan Sledges', 'Panoramic cable car over Funchal’s rooftops to Monte Tropical Garden, followed by a wicker toboggan ride.', 'Seilbahn über die Dächer Funchals zum Tropischen Garten Monte – optional rasant im Korbschlitten bergab.'],
        ['Mercado dos Lavradores & Zona Velha', 'Colourful exotic fruit and flower market plus painted doors along Rua de Santa Maria.', 'Bunter Bauernmarkt mit exotischen Früchten und Blumen sowie die bemalten Türen der Altstadt Zona Velha.'],
      ],
      feature: ['One of AIDA’s most beloved winter ports (famous for New Year’s Eve fireworks and evergreen levada hikes).', 'Einer der beliebtesten AIDA-Winterhäfen (berühmt für das Silvesterfeuerwerk und grüne Levada-Wanderungen).'],
      tip: ['Try Espetada (beef skewer) or fresh black scabbardfish with banana in the historic Zona Velha.', 'In der Zona Velha traditionelle Espetada oder Schwarzen Degenfisch mit Banane probieren.'],
      shop: ['Avenida Arriaga & Blandy’s Wine Lodge', 'Authentic Madeira wine tastings, embroidery and botanical market goods.', 'Original Madeira-Weinproben bei Blandy’s, Stickereien und Blumenmarkt.'],
    },
    guide: {
      anchor: [32.6396, -16.9125], pq: 'Funchal Cruise Terminal Pontinha Madeira', emergency: '112',
      history: loc(['Settled by Portuguese navigators in 1419, Funchal grew wealthy from sugar and Madeira wine and became an iconic Atlantic garden island stopover.', '1419 von portugiesischen Seefahrern besiedelt, wurde Funchal durch Zucker und Madeira-Wein wohlhabend und gilt heute als „Blumeninsel“ im Atlantik.']),
      rules: [
        loc(['Time zone is WET (1 hour behind mainland Germany).', 'Zeitzone ist WET (1 Stunde hinter Deutschland).']),
        loc(['At Mercado dos Lavradores, check per-kilo prices before sampling exotic fruits.', 'Im Mercado dos Lavradores vor dem Probieren exotischer Früchte auf die Kilopreise achten.']),
        loc(['Monte toboggans end halfway down the hill – walk ~25 min or take a taxi/bus back to the centre.', 'Die Korbschlitten enden auf halber Höhe in Livramento – von dort per Taxi, Bus oder 25 Min. zu Fuß ins Zentrum.']),
      ],
      sights: [
        sight('Teleférico do Funchal (Monte Cable Car)', [32.6462, -16.9022], [['walk', 'Avenida do Mar', 'Pontinha Pier', 'Cable Car Lower Station', 25, 0, 0], ['cable', 'Funchal–Monte Cable Car', 'Almirante Reis', 'Monte', 15, 14.5, 20]]),
        sight('Mercado dos Lavradores, Funchal', [32.6484, -16.9036], [['walk', 'Avenida do Mar', 'Pontinha Pier', 'Mercado dos Lavradores', 22, 0, 0], ['taxi', '', 'Pontinha Pier', 'Old Town / Cable Car', 8, 8, 12]]),
      ],
    },
    practical: p(
      ['Pontinha cruise pier to Avenida do Mar & CR7 Museum: approx. 800 m; Old Town & Cable Car: approx. 1.8 km.', 'Pontinha-Pier bis Avenida do Mar & CR7-Museum: ca. 800 m; Altstadt & Seilbahn: ca. 1,8 km.'],
      ['Scenic waterfront walk along Avenida do Mar, port shuttle or metered yellow taxis at the quay.', 'Schöner Spaziergang über die Avenida do Mar, Hafen-Shuttle oder gelbe Taxis am Kai.'],
      ['Year-round mild subtropical “island of eternal spring” (18–25 °C).', 'Ganzjährig mildes subtropisches Klima der „Blumeninsel“ (18–25 °C).'],
      ['Portuguese (English & German widely spoken)', 'Portugiesisch (Englisch und oft auch Deutsch gesprochen)'],
      SCHENGEN,
      ['Lockers near Funchal Marina and Zona Velha.', 'Schließfächer nahe Marina Funchal und Zona Velha.'],
      ['Flat seafront Avenida do Mar; upper town and Monte are very hilly (cable car is wheelchair accessible).', 'Ebene Uferpromenade Avenida do Mar; Oberstadt und Monte sehr steil (Seilbahn ist barrierefrei).'],
    ),
  },
  {
    raw: {
      slug: 'lanzarote', name: 'Arrecife (Lanzarote)', cc: 'ES', locode: 'ESACE', region: 'canary-islands', tz: 'Atlantic/Canary', cur: 'EUR',
      terminals: ['Muelle de Cruceros Naos', 'Muelle de Los Mármoles'],
      sights: [
        ['Timanfaya National Park (Montañas del Fuego)', 'Otherworldly volcanic craters, geothermal demonstrations and lava fields shaped by 1730s eruptions.', 'Außerirdische Vulkanlandschaft im Nationalpark Timanfaya mit Feuerbergen und Geothermie-Vorführungen.'],
        ['Jameos del Agua & César Manrique Foundation', 'Volcanic lava tube transformed into an underground lagoon and concert hall by island artist César Manrique.', 'Vulkanische Lavahöhle mit unterirdischer Lagune, gestaltet vom berühmten Inselkünstler César Manrique.'],
      ],
      feature: ['Classic AIDA Canary Islands volcanic island stop; Naos pier is closer to Arrecife centre than Los Mármoles.', 'Klassischer AIDA-Kanaren-Hafen auf der Vulkaninsel; Pier Naos liegt deutlich näher am Zentrum als Los Mármoles.'],
      tip: ['Visit Charco de San Ginés lagoon in Arrecife for peaceful white fishermen’s cottages and waterside cafés.', 'Die Lagune Charco de San Ginés in Arrecife bietet weiße Fischerhäuser und ruhige Cafés direkt am Wasser.'],
      shop: ['Calle León y Castillo & Marina Lanzarote', 'Local aloe vera cosmetics, volcanic Malvasía wines and harbourfront boutiques.', 'Aloe-Vera-Kosmetik aus lokalem Anbau, vulkanischer Malvasía-Wein und Marina-Boutiquen.'],
    },
    guide: {
      anchor: [28.9675, -13.5326], pq: 'Puerto de Arrecife Cruise Terminal Naos Lanzarote', emergency: '112',
      history: loc(['Shaped by dramatic volcanic eruptions in 1730–1736 and preserved as a UNESCO Biosphere Reserve thanks to artist César Manrique’s sustainable architecture.', 'Geprägt von Vulkanausbrüchen 1730–1736 und dank des Künstlers César Manrique heute als UNESCO-Biosphärenreservat bewahrt.']),
      rules: [
        loc(['At Timanfaya, you must stay on official park buses – walking on lava fields is strictly forbidden.', 'Im Nationalpark Timanfaya sind die Lavafelder streng geschützt – Besichtigung nur per offiziellem Parkbus.']),
        loc(['Do not take volcanic rocks or lava sand as souvenirs.', 'Keine Lavasteine oder Vulkansand als Souvenir mitnehmen.']),
        loc(['Time zone is WET (1 hour behind Germany); special Canary customs allowances apply.', 'Zeitzone WET (1 Std. hinter Deutschland); Kanaren-Zollfreimengen beachten.']),
      ],
      sights: [
        sight('Parque Nacional de Timanfaya, Lanzarote', [29.0056, -13.7586], [['taxi', '', 'Arrecife Port', 'Timanfaya (island tour)', 35, 110, 150], ['bus', 'Organized Island Tour', 'Cruise Pier', 'Timanfaya', 40, 45, 70]]),
        sight('Jameos del Agua, Lanzarote', [29.1573, -13.4316], [['taxi', '', 'Arrecife Port', 'Jameos del Agua', 30, 45, 60], ['bus', 'IntercityBus Line 9', 'Estación Arrecife', 'Jameos del Agua', 45, 4, 5]]),
      ],
    },
    practical: p(
      ['Naos pier to Marina Lanzarote / Charco de San Ginés: approx. 1.5–2 km; Los Mármoles: approx. 4 km.', 'Pier Naos bis Marina Lanzarote / Charco de San Ginés: ca. 1,5–2 km; Los Mármoles: ca. 4 km.'],
      ['Port shuttle bus to Arrecife centre, rental cars directly at the port, or island taxis.', 'Hafen-Shuttle ins Zentrum von Arrecife, Mietwagen direkt am Hafen oder Insel-Taxis.'],
      ['Year-round dry sunny climate (20–27 °C); breezy trade winds.', 'Ganzjährig trockenes sonniges Klima (20–27 °C) mit angenehmem Passatwind.'],
      ['Spanish (German & English widely spoken)', 'Spanisch (Deutsch und Englisch weit verbreitet)'],
      SCHENGEN,
      ['Day-call port; limited storage near Marina Lanzarote.', 'Typischer Tagesanlaufhafen; begrenzte Aufbewahrung nahe Marina Lanzarote.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'fuerteventura', name: 'Puerto del Rosario (Fuerteventura)', cc: 'ES', locode: 'ESFUE', region: 'canary-islands', tz: 'Atlantic/Canary', cur: 'EUR',
      terminals: ['Muelle de Cruceros Puerto del Rosario'],
      sights: [
        ['Corralejo Dunes Natural Park', 'Endless golden Sahara-like sand dunes meeting turquoise Atlantic waters, ~30 min north of the port.', 'Endlose goldene Wanderdünen im Naturpark Corralejo direkt am türkisblauen Atlantik, ca. 30 Min. nördlich.'],
        ['Betancuria Historic Capital & Playa Blanca', 'Fuerteventura’s picturesque 1404 mountain village plus wide sandy beaches near the port.', 'Fuerteventuras malerische alte Inselhauptstadt Betancuria (1404) sowie weite Sandstrände nahe dem Hafen.'],
      ],
      feature: ['Classic AIDA Canary Islands beach & nature stop; ships dock right at Puerto del Rosario’s waterfront promenade.', 'Klassischer AIDA-Kanaren-Strandhafen; das Schiff liegt direkt an der Uferpromenade von Puerto del Rosario.'],
      tip: ['Take local bus line 6 straight from the bus station to Corralejo Dunes & Grandes Playas for just a few euros.', 'Mit dem Linienbus 6 ab Busbahnhof für wenige Euro direkt zu den Dünen und Stränden von Corralejo fahren.'],
      shop: ['Las Rotondas Shopping Centre & Calle Primero de Mayo', 'Aloe vera products, award-winning Majorero goat cheese and seaside promenade cafés.', 'Aloe-Vera-Produkte, preisgekrönter Majorero-Ziegenkäse und Geschäfte in Las Rotondas.'],
    },
    guide: {
      anchor: [28.4966, -13.8562], pq: 'Puerto del Rosario Cruise Terminal Fuerteventura', emergency: '112',
      history: loc(['The oldest Canary Island geologically, Fuerteventura is a UNESCO Biosphere Reserve famed for vast Atlantic beaches, windsurfing and goat-cheese heritage.', 'Als geologisch älteste Kanareninsel ist Fuerteventura UNESCO-Biosphärenreservat und berühmt für endlose Strände und Majorero-Käse.']),
      rules: [
        loc(['Atlantic currents at Corralejo and West Coast beaches can be strong – strictly observe beach flags.', 'Atlantikströmungen an den Stränden können stark sein – Strandflaggen unbedingt beachten.']),
        loc(['Strong trade winds make sunburn easy to underestimate – use high SPF.', 'Der Passatwind lässt die Sonne milder wirken – hohen Sonnenschutz verwenden.']),
        loc(['Time zone is WET (1 hour behind mainland Germany).', 'Zeitzone WET (1 Stunde hinter Deutschland).']),
      ],
      sights: [
        sight('Parque Natural de Corralejo, Fuerteventura', [28.7075, -13.8414], [['bus', 'Tiadhe Bus Line 6', 'Estación Puerto del Rosario', 'Grandes Playas / Corralejo', 35, 3.4, 4], ['taxi', '', 'Cruise Pier', 'Corralejo Dunes', 28, 35, 45]]),
        sight('Betancuria, Fuerteventura', [28.4247, -14.0575], [['taxi', '', 'Cruise Pier', 'Betancuria (island loop)', 35, 90, 130]]),
      ],
    },
    practical: p(
      ['Cruise pier to Playa Chica & town centre: approx. 400 m; Corralejo Dunes: approx. 28 km.', 'Kreuzfahrtkai bis Playa Chica & Zentrum: ca. 400 m; Dünen von Corralejo: ca. 28 km.'],
      ['Walk straight into Puerto del Rosario; rental cars at pier, Tiadhe bus 6 to Corralejo, or taxis.', 'Direkt zu Fuß ins Zentrum; Mietwagen am Pier, Buslinie 6 nach Corralejo oder Taxis.'],
      ['Year-round warm sunny climate (20–27 °C) with steady trade winds.', 'Ganzjährig sonnig und warm (20–27 °C) mit beständigem Passatwind.'],
      ['Spanish (German & English widely spoken)', 'Spanisch (Deutsch und Englisch weit verbreitet)'],
      SCHENGEN,
      ['Day-call port; Las Rotondas mall is ~10 min walk.', 'Typischer Tagesanlaufhafen; Einkaufszentrum Las Rotondas ca. 10 Min. zu Fuß.'],
      EU_ACCESS,
    ),
  },
  {
    raw: {
      slug: 'la-palma', name: 'Santa Cruz de La Palma', cc: 'ES', locode: 'ESSPC', region: 'canary-islands', tz: 'Atlantic/Canary', cur: 'EUR',
      terminals: ['Muelle Polivalente Santa Cruz de La Palma'],
      sights: [
        ['Avenida Marítima Wooden Balconies & Old Town', 'Iconic colourful 16th-century double wooden balconies overlooking the Atlantic, 10 min from the pier.', 'Berühmte bunte Holzbalkone aus dem 16. Jh. direkt an der Avenida Marítima, 10 Gehminuten vom Pier.'],
        ['Caldera de Taburiente & Tajogaite Volcano', 'Giant emerald volcanic crater national park, laurel forests and the dramatic 2021 Cumbre Vieja lava flows.', 'Riesiger grüner Vulkankrater-Nationalpark, Lorbeerwälder und das eindrucksvolle Lavafeld des Tajogaite (2021).'],
      ],
      feature: ['“La Isla Bonita” on AIDA’s Canary Islands itineraries – charming historic port town right beside the ship.', '„La Isla Bonita“ auf den AIDA-Kanaren-Routen – charmante historische Altstadt direkt am Kreuzfahrthafen.'],
      tip: ['Walk along Calle O’Daly (Calle Real) up to Plaza de España for one of the best-preserved Renaissance squares in the Canaries.', 'Über die Calle O’Daly zur Plaza de España spazieren – einer der schönsten Renaissance-Plätze der Kanaren.'],
      shop: ['Calle O’Daly & Mercado Municipal', 'Handmade Palmero cigars, local bananas, mojo sauces and crafts.', 'Handgerollte Palmero-Zigarren, lokale Bananen, Mojo-Saucen und Kunsthandwerk.'],
    },
    guide: {
      anchor: [28.6774, -17.7627], pq: 'Puerto de Santa Cruz de La Palma', emergency: '112',
      history: loc(['Founded in 1493, Santa Cruz de La Palma was once the third-busiest port of the Spanish Empire after Seville and Antwerp, leaving ornate colonial mansions.', '1493 gegründet, war Santa Cruz einst der drittwichtigste Hafen des Spanischen Weltreichs nach Sevilla und Antwerpen – davon zeugen die prachtvollen Holzbalkone.']),
      rules: [
        loc(['Mountain roads to Roque de los Muchachos and Caldera de Taburiente are winding – allow extra time.', 'Bergstraßen zum Roque de los Muchachos und zur Caldera sind kurvig – ausreichend Zeit einplanen.']),
        loc(['Stay on marked viewpoints near the 2021 Tajogaite volcano zone.', 'Rund um den Vulkan Tajogaite (2021) nur ausgewiesene Aussichtspunkte und geführte Wege nutzen.']),
        loc(['Time zone is WET (1 hour behind mainland Germany).', 'Zeitzone WET (1 Stunde hinter Deutschland).']),
      ],
      sights: [
        sight('Balcones de la Avenida Marítima, La Palma', [28.6836, -17.7644], [['walk', 'Avenida Marítima', 'Cruise Pier', 'Historic Balconies & Plaza de España', 12, 0, 0]]),
        sight('Caldera de Taburiente (Mirador de la Cumbrecita)', [28.6939, -17.8529], [['taxi', '', 'Cruise Pier', 'Cumbrecita / El Paso', 35, 70, 100], ['bus', 'TILP Bus 300', 'Santa Cruz', 'El Paso', 45, 2.5, 3]]),
      ],
    },
    practical: p(
      ['Cruise pier to Avenida Marítima & Old Town: approx. 700 m (10 min flat walk).', 'Kreuzfahrtkai bis Avenida Marítima & Altstadt: ca. 700 m (10 Min. ebener Fußweg).'],
      ['Easy walk into town; rental cars, island taxis and TILP buses right outside the port.', 'Bequem zu Fuß ins Zentrum; Mietwagen, Insel-Taxis und TILP-Busse direkt am Hafen.'],
      ['Year-round lush green spring climate (19–25 °C); microclimates vary sharply between coast and mountains.', 'Ganzjährig grünes Frühlingsklima (19–25 °C); zwischen Küste und Bergen teils deutliche Wetterunterschiede.'],
      ['Spanish (German & English widely spoken)', 'Spanisch (Deutsch und Englisch weit verbreitet)'],
      SCHENGEN,
      ['Day-call port; small visitor office at the pier.', 'Typischer Tagesanlaufhafen; kleine Touristeninfo am Pier.'],
      ['Flat seafront promenade; old town cobblestone alleys and volcanic hikes are sloped.', 'Ebene Uferpromenade; Altstadtgassen mit Kopfsteinpflaster und Bergpfade mit Steigung.'],
    ),
  },

  // ======================== KARIBIK (AIDA WINTER-KLASSIKER) ========================
  {
    raw: {
      slug: 'la-romana', name: 'La Romana', cc: 'DO', locode: 'DOLRM', region: 'caribbean', tz: 'America/Santo_Domingo', cur: 'DOP',
      terminals: ['La Romana Cruise Port (East & West Pier)'],
      sights: [
        ['Isla Saona (Catamaran & Natural Pool)', 'Postcard Caribbean palm island with turquoise shallows and starfish sandbars in Cotubanamá National Park.', 'Karibik-Trauminsel mit Palmenstränden, türkisblauem Wasser und Sandbänken im Nationalpark Cotubanamá.'],
        ['Altos de Chavón', '16th-century-style Mediterranean stone artisan village perched dramatically above the Chavón River.', 'Künstlerdorf im Stil des 16. Jahrhunderts mit Amphitheater hoch über dem Fluss Chavón.'],
      ],
      feature: ['AIDA’s #1 Caribbean turnaround port with direct charter flights from Germany to La Romana airport (~15 min away).', 'Wichtigster AIDA-Karibik-Wechselhafen mit Direktflügen ab Deutschland zum nahen Flughafen La Romana (ca. 15 Min.).'],
      tip: ['Book a catamaran excursion to Isla Saona or take a short shuttle ride up to Altos de Chavón and Bayahibe Beach.', 'Katamaran-Ausflug zur Isla Saona buchen oder per Shuttle nach Altos de Chavón und zum Strand von Bayahibe fahren.'],
      shop: ['Port Artisan Shops & Altos de Chavón', 'Dominican amber, blue larimar gemstone jewellery, rum and hand-rolled cigars.', 'Dominikanischer Bernstein, blauer Larimar-Schmuck, Rum und handgerollte Zigarren.'],
    },
    guide: {
      anchor: [18.4143, -68.9537], pq: 'La Romana Cruise Port Dominican Republic', emergency: '911',
      history: loc(['Developed in the early 20th century around sugar production and later Casa de Campo resort, La Romana is today the Dominican Republic’s premier cruise turnaround port.', 'Anfang des 20. Jahrhunderts rund um den Zuckerrohranbau entstanden, ist La Romana heute der wichtigste Kreuzfahrt-Wechselhafen der Dominikanischen Republik.']),
      rules: [
        loc(['US dollars (USD) and cards are widely accepted at the port and tourist sites alongside Dominican Pesos (DOP).', 'US-Dollar (USD) und Karten werden am Hafen und bei Ausflügen neben dem Peso (DOP) fast überall akzeptiert.']),
        loc(['Use official port taxis or pre-booked excursions; agree on return fares upfront.', 'Offizielle Hafentaxis oder gebuchte Ausflüge nutzen und Rückfahrpreise vorab vereinbaren.']),
        loc(['Drink only bottled water and use high-SPF reef-safe sunscreen.', 'Nur abgefülltes Wasser trinken und hohen, riffschonenden Sonnenschutz nutzen.']),
      ],
      sights: [
        sight('Isla Saona, Dominican Republic', [18.1497, -68.6836], [['ferry', 'Catamaran / Speedboat (via Bayahibe)', 'La Romana Port', 'Isla Saona', 90, 3500, 5500]]),
        sight('Altos de Chavón, La Romana', [18.4213, -68.8891], [['bus', 'Port Shuttle', 'La Romana Cruise Pier', 'Altos de Chavón', 20, 450, 900], ['taxi', '', 'Cruise Pier', 'Altos de Chavón', 18, 1200, 1800]]),
      ],
    },
    practical: p(
      ['La Romana town: approx. 2 km; Altos de Chavón: approx. 10 km; Bayahibe beach: approx. 22 km.', 'Stadt La Romana: ca. 2 km; Altos de Chavón: ca. 10 km; Strand Bayahibe: ca. 22 km.'],
      ['Official shuttles and taxis directly inside the port gate; catamaran piers for Isla Saona in Bayahibe.', 'Offizielle Shuttles und Taxis direkt am Terminal; Katamarane zur Isla Saona starten ab Bayahibe.'],
      ['November–April (dry sunny Caribbean cruise season, 27–31 °C).', 'November–April (trockene sonnige Karibik-Saison, 27–31 °C).'],
      ['Spanish (English widely spoken in tourism)', 'Spanisch (Englisch im Tourismus verbreitet)'],
      CARIB_ENTRY,
      ['Turnaround luggage transfer handled via AIDA/charter flights directly to airport.', 'Auf Wechseltagen Gepäckabwicklung meist direkt über Reederei-Transfer zum Flughafen.'],
      ['Modern port area is step-free; Altos de Chavón has cobbled stone lanes.', 'Hafenbereich stufenfrei; Altos de Chavón hat rustikales Kopfsteinpflaster.'],
    ),
  },
  {
    raw: {
      slug: 'barbados', name: 'Bridgetown (Barbados)', cc: 'BB', locode: 'BBBGI', region: 'caribbean', tz: 'America/Barbados', cur: 'BBD',
      terminals: ['Bridgetown Cruise Terminal (Deep Water Harbour)'],
      sights: [
        ['Carlisle Bay (Beach & Turtle Snorkelling)', 'Crescent white-sand beach with calm crystal-clear water, shipwrecks and sea turtles just 10 min away.', 'Weißer Traumstrand mit glasklarem Wasser, Schiffswracks und Meeresschildkröten, nur 10 Min. entfernt.'],
        ['Historic Bridgetown (UNESCO) & Mount Gay Rum', 'Colonial parliament buildings, Careenage marina and the world’s oldest rum distillery (est. 1703).', 'UNESCO-Altstadt von Bridgetown, Hafenbecken Careenage und die älteste Rum-Destillerie der Welt (seit 1703).'],
      ],
      feature: ['AIDA’s key Southern Caribbean turnaround hub; duty-free terminal with direct taxis to Carlisle Bay.', 'Wichtiger AIDA-Wechselhafen in der südlichen Karibik; Duty-free-Terminal mit kurzen Wegen zur Carlisle Bay.'],
      tip: ['Walk 20 minutes along the boardwalk or take a $5 shared shuttle straight to Boatyard / Carlisle Bay beach.', '20 Min. am Meer entlang spazieren oder günstig per Sammel-Shuttle direkt zur Carlisle Bay fahren.'],
      shop: ['Broad Street & Pelican Craft Village', 'Duty-free jewellery, Barbadian Mount Gay rum, local crafts and spices.', 'Duty-free-Läden in der Broad Street, Mount Gay Rum, Kunsthandwerk und Gewürze.'],
    },
    guide: {
      anchor: [13.1052, -59.6275], pq: 'Bridgetown Cruise Terminal Barbados', emergency: '211 / 511',
      history: loc(['Settled by the English in 1627 and independent since 1966, Bridgetown and its Garrison are a UNESCO World Heritage site famed for maritime and rum history.', '1627 von Engländern besiedelt und seit 1966 unabhängig, zählen Bridgetown und seine Garnison zum UNESCO-Welterbe.']),
      rules: [
        loc(['Wearing camouflage clothing is strictly illegal for civilians in Barbados!', 'Das Tragen von Tarnkleidung (Camouflage) ist für Zivilisten auf Barbados gesetzlich verboten!']),
        loc(['Traffic drives on the left; US dollars are accepted everywhere (fixed rate 1 USD = 2 BBD).', 'Es herrscht Linksverkehr; US-Dollar werden überall akzeptiert (fester Kurs 1 USD = 2 BBD).']),
        loc(['Do not touch or chase sea turtles while snorkelling in Carlisle Bay.', 'Beim Schnorcheln in der Carlisle Bay Meeresschildkröten niemals anfassen oder bedrängen.']),
      ],
      sights: [
        sight('Carlisle Bay, Bridgetown, Barbados', [13.0894, -59.6121], [['taxi', 'Shared Port Shuttle', 'Bridgetown Cruise Terminal', 'Carlisle Bay', 10, 10, 20], ['walk', 'Princess Alice Hwy', 'Cruise Terminal', 'Carlisle Bay', 30, 0, 0]]),
        sight('National Heroes Square, Bridgetown', [13.0975, -59.6145], [['walk', 'Harbour boardwalk', 'Cruise Terminal', 'Bridgetown Centre', 20, 0, 0], ['taxi', '', 'Cruise Terminal', 'Broad Street', 8, 10, 16]]),
      ],
    },
    practical: p(
      ['Cruise terminal to Bridgetown centre: approx. 1.5 km; Carlisle Bay beach: approx. 2.5 km.', 'Terminal bis Zentrum Bridgetown: ca. 1,5 km; Strand Carlisle Bay: ca. 2,5 km.'],
      ['Walk 20 min into town, or take official fixed-rate taxis/shuttles directly from the terminal.', 'Ca. 20 Min. zu Fuß ins Zentrum oder offizielle Festpreis-Taxis/Shuttles direkt ab Terminal.'],
      ['December–May (dry warm Caribbean winter, 27–30 °C).', 'Dezember–Mai (trockener warmer Karibik-Winter, 27–30 °C).'],
      ['English', 'Englisch'],
      CARIB_ENTRY,
      ['Turnaround luggage services via cruise line; limited lockers in terminal.', 'An Wechseltagen Gepäckservice über die Reederei; begrenzte Aufbewahrung am Terminal.'],
      ['Accessible cruise terminal and paved boardwalk; narrow pavements in parts of old Bridgetown.', 'Barrierefreies Terminal und Uferweg; Gehwege im Zentrum teils schmal.'],
    ),
  },
  {
    raw: {
      slug: 'curacao', name: 'Willemstad (Curaçao)', cc: 'CW', locode: 'CWWIL', region: 'caribbean', tz: 'America/Curacao', cur: 'USD',
      terminals: ['Mega Pier (Tula & Mathey Wharf)', 'Mathey Wharf (Otrobanda)'],
      sights: [
        ['Handelskade & Queen Emma Floating Bridge', 'UNESCO pastel-coloured Dutch-Caribbean waterfront linked by the famous swinging pontoon bridge.', 'UNESCO-Welterbe mit bunten holländisch-karibischen Giebelhäusern und der berühmten schwimmenden Königin-Emma-Brücke.'],
        ['Mambo Beach & Grote Knip (West Coast)', 'Lively turquoise beach boulevard or pristine west-coast coves ideal for snorkelling.', 'Beliebter Mambo Beach Boulevard oder traumhafte Schnorchelbuchten wie Grote Knip an der Westküste.'],
      ],
      feature: ['Photogenic ABC-Island highlight on AIDA’s Caribbean routes; ships dock right at Rif Fort in Otrobanda.', 'Fotogenes ABC-Insel-Highlight der AIDA-Karibikrouten; das Schiff liegt direkt am Rif Fort in Otrobanda.'],
      tip: ['Watch the floating Queen Emma Bridge swing open for passing ships – free ferries cross St. Anna Bay meanwhile.', 'Zusehen, wie die schwimmende Königin-Emma-Brücke für Schiffe aufschwenkt – kostenlose Fähren setzen derweil über.'],
      shop: ['Rif Fort Village & Punda Floating Market', 'Original Blue Curaçao liqueur (Chobolobo), Dutch cheeses, art galleries and boutiques.', 'Original Blue-Curaçao-Likör (Chobolobo), Kunstgalerien und Boutiquen rund um Rif Fort und Punda.'],
    },
    guide: {
      anchor: [12.1046, -68.9389], pq: 'Mega Pier Cruise Terminal Willemstad Curaçao', emergency: '911',
      history: loc(['Settled by the Dutch West India Company in 1634, Willemstad’s historic centre (Punda and Otrobanda) is a UNESCO World Heritage site famed for its colourful architecture.', '1634 von der Niederländischen Westindien-Kompanie gegründet, gehört Willemstads farbenfrohe Altstadt (Punda & Otrobanda) zum UNESCO-Welterbe.']),
      rules: [
        loc(['US dollars and credit cards are accepted everywhere alongside local guilders.', 'US-Dollar und Kreditkarten werden neben der Landeswährung praktisch überall akzeptiert.']),
        loc(['Strong Caribbean sun year-round – wear reef-safe sunscreen and a hat.', 'Starke karibische Sonne ganzjährig – riffschonenden Sonnenschutz und Hut tragen.']),
        loc(['When Queen Emma Bridge opens for shipping, use the free pedestrian ferry right beside it.', 'Wenn die Königin-Emma-Brücke geöffnet ist, einfach die kostenlose Fußgängerfähre direkt daneben nutzen.']),
      ],
      sights: [
        sight('Handelskade & Queen Emma Bridge, Willemstad', [12.1066, -68.9344], [['walk', 'Rif Fort → Otrobanda', 'Mega Pier', 'Queen Emma Bridge / Handelskade', 10, 0, 0]]),
        sight('Mambo Beach Boulevard, Curaçao', [12.0867, -68.8981], [['taxi', '', 'Mega Pier', 'Mambo Beach', 15, 20, 25], ['bus', 'Shared Beach Shuttle', 'Otrobanda', 'Mambo Beach', 20, 5, 10]]),
      ],
    },
    practical: p(
      ['Mega Pier directly enters Rif Fort & Otrobanda (approx. 600 m to Queen Emma Bridge / Handelskade).', 'Mega Pier führt direkt ins Rif Fort & Otrobanda (ca. 600 m bis Königin-Emma-Brücke / Handelskade).'],
      ['Easy flat walk into Willemstad; shared shuttles and taxis to Mambo Beach & West Coast beaches at the pier.', 'Bequem zu Fuß nach Willemstad; Shuttles und Taxis zu Mambo Beach & Westküste direkt am Pier.'],
      ['Year-round warm & dry (outside the main hurricane belt, 28–31 °C).', 'Ganzjährig sonnig und trocken (außerhalb des Hurrikangürtels, 28–31 °C).'],
      ['Dutch, Papiamentu, English & Spanish', 'Niederländisch, Papiamentu, Englisch & Spanisch'],
      CARIB_ENTRY,
      ['Day-call port; shops and cafés inside Rif Fort directly at the pier.', 'Tagesanlaufhafen; Geschäfte und Cafés im Rif Fort direkt am Pier.'],
      ['Flat Rif Fort, pontoon bridge and Punda streets make Willemstad very accessible.', 'Ebener Weg durch Rif Fort, über die Pontonbrücke und durch Punda – sehr gut zugänglich.'],
    ),
  },
  {
    raw: {
      slug: 'aruba', name: 'Oranjestad (Aruba)', cc: 'AW', locode: 'AWORJ', region: 'caribbean', tz: 'America/Aruba', cur: 'AWG',
      terminals: ['Oranjestad Cruise Terminal (Paardenbaai)'],
      sights: [
        ['Eagle Beach & Palm Beach', 'World-ranked powder-white beaches lined with iconic fofoti divi-divi trees, 10–15 min from the ship.', 'Weltberühmte schneeweiße Traumstrände mit charakteristischen Divi-Divi-Bäumen, nur 10–15 Min. vom Schiff.'],
        ['California Lighthouse & Natural Bridge', 'Aruba’s rugged desert-meets-ocean north coast with lighthouse panoramas and dramatic coral cliffs.', 'Wilde Nordküste mit Kakteen-Wüste, California Lighthouse und dramatischen Korallenfelsen.'],
      ],
      feature: ['Sunny “One Happy Island” on AIDA’s ABC-Islands routes; free vintage streetcar runs from the port through downtown.', 'Sonnige „One Happy Island“ auf den AIDA-ABC-Inseln-Routen; kostenlose historische Straßenbahn fährt ab Hafen durchs Zentrum.'],
      tip: ['Take Arubus line 10 from the bus station right opposite the cruise terminal straight to Eagle Beach for a few dollars.', 'Mit dem öffentlichen Arubus Linie 10 direkt gegenüber vom Terminal für wenige Dollar an den Eagle Beach fahren.'],
      shop: ['Renaissance Marketplace & Main Street (Caya G. F. Betico Croes)', 'Aloe vera products from Aruba Aloe, Caribbean boutiques and waterfront cafés.', 'Aruba-Aloe-Kosmetik, karibische Boutiquen und Cafés direkt am Hafen.'],
    },
    guide: {
      anchor: [12.5218, -70.0419], pq: 'Oranjestad Cruise Terminal Aruba', emergency: '911',
      history: loc(['Discovered by Spanish explorers in 1499 and under Dutch administration since 1636, Aruba blends Dutch-Caribbean charm with desert landscapes outside the hurricane belt.', '1499 von Spaniern entdeckt und seit 1636 niederländisch geprägt, verbindet Aruba holländisch-karibisches Flair mit sonniger Trockenlandschaft.']),
      rules: [
        loc(['US dollars and cards are accepted everywhere alongside Aruban Florin (AWG).', 'US-Dollar und Karten werden neben dem Aruba-Florin (AWG) überall akzeptiert.']),
        loc(['Aruba tap water is desalinated and completely safe to drink.', 'Leitungswasser auf Aruba ist bestes entsalztes Trinkwasser.']),
        loc(['Respect marked sea turtle nesting zones on Eagle Beach.', 'Markierte Meeresschildkröten-Nistplätze am Eagle Beach respektieren.']),
      ],
      sights: [
        sight('Eagle Beach, Aruba', [12.5513, -70.0565], [['bus', 'Arubus Line 10 / 10A', 'Oranjestad Bus Terminal', 'Eagle Beach', 12, 4.5, 5], ['taxi', '', 'Cruise Terminal', 'Eagle Beach', 10, 22, 27]]),
        sight('California Lighthouse, Aruba', [12.6137, -70.0513], [['taxi', '', 'Cruise Terminal', 'California Lighthouse', 22, 45, 60]]),
      ],
    },
    practical: p(
      ['Cruise terminal is directly in downtown Oranjestad (approx. 200 m); Eagle Beach: approx. 5 km.', 'Terminal liegt direkt im Zentrum von Oranjestad (ca. 200 m); Eagle Beach: ca. 5 km.'],
      ['Free downtown streetcar, Arubus line 10 (opposite terminal) to Eagle/Palm Beach, or fixed-rate taxis.', 'Kostenlose Straßenbahn im Zentrum, Arubus 10 (gegenüber Terminal) zum Strand oder Festpreis-Taxis.'],
      ['Year-round sunny & dry (28–31 °C) with cooling trade winds; outside the hurricane belt.', 'Ganzjährig sonnig und trocken (28–31 °C) mit kühlendem Passatwind; außerhalb des Hurrikangürtels.'],
      ['Dutch, Papiamento, English & Spanish', 'Niederländisch, Papiamento, Englisch & Spanisch'],
      CARIB_ENTRY,
      ['Day-call port; shopping malls right across from the terminal.', 'Tagesanlaufhafen; Einkaufszentren direkt gegenüber dem Terminal.'],
      EU_ACCESS,
    ),
  },

  // ======================== ORIENT (AIDA WINTER-KLASSIKER) ========================
  {
    raw: {
      slug: 'abu-dhabi', name: 'Abu Dhabi', cc: 'AE', locode: 'AEAUH', region: 'middle-east', tz: 'Asia/Dubai', cur: 'AED',
      terminals: ['Zayed Port – Abu Dhabi Cruise Terminal'],
      sights: [
        ['Sheikh Zayed Grand Mosque', 'Breathtaking white marble mosque with 82 domes, reflection pools and crystal chandeliers.', 'Atemberaubende weiße Marmormoschee mit 82 Kuppeln, Wasserbecken und prachtvollen Kronleuchtern.'],
        ['Louvre Abu Dhabi & Qasr Al Watan', 'Jean Nouvel’s luminous dome museum on Saadiyat Island plus the ornate Presidential Palace.', 'Weltberühmtes Kunstmuseum Louvre Abu Dhabi auf Saadiyat Island sowie der prachtvolle Präsidentenpalast Qasr Al Watan.'],
      ],
      feature: ['Key AIDA Orient turnaround & winter port; modern terminal at Zayed Port with metered taxis right outside.', 'Wichtiger AIDA-Orient-Wechsel- und Winterhafen; modernes Terminal am Zayed Port mit günstigen Taxis direkt vor der Tür.'],
      tip: ['Pre-register your free entry QR pass online for Sheikh Zayed Grand Mosque before leaving the ship.', 'Kostenlosen Eintritts-QR-Code für die Scheich-Zayid-Moschee schon vorab online reservieren.'],
      shop: ['The Galleria Al Maryah Island & Dates Market', 'Dates market right beside Zayed Port plus luxury malls and Corniche cafés.', 'Dattelmarkt direkt neben dem Zayed Port sowie moderne Malls und Corniche-Cafés.'],
    },
    guide: {
      anchor: [24.5186, 54.3772], pq: 'Abu Dhabi Cruise Terminal Zayed Port', emergency: '999 / 998',
      history: loc(['Capital of the United Arab Emirates since 1971, Abu Dhabi transformed from a pearling island into a cultural and architectural landmark on the Arabian Gulf.', 'Seit 1971 Hauptstadt der Vereinigten Arabischen Emirate, entwickelte sich Abu Dhabi von einer Perlentaucher-Insel zur Kulturmetropole am Arabischen Golf.']),
      rules: [
        loc(['Strict dress code at Sheikh Zayed Grand Mosque: women need loose ankle-length clothing and headscarf; men long trousers (no shorts).', 'Strenge Kleiderordnung in der Scheich-Zayid-Moschee: Frauen weite knöchellange Kleidung + Kopftuch, Männer lange Hosen.']),
        loc(['Do not photograph people without permission or government/military buildings.', 'Keine Menschen ohne Einwilligung und keine Regierungs-/Militärgebäude fotografieren.']),
        loc(['Walking out of Zayed Port is not permitted – take metered taxis or shuttles.', 'Verlassen des Zayed Port zu Fuß nicht gestattet – offizielle Taxis oder Shuttlebusse nutzen.']),
      ],
      sights: [
        sight('Sheikh Zayed Grand Mosque, Abu Dhabi', [24.4128, 54.4749], [['taxi', 'Official Metered Taxi', 'Zayed Port', 'Grand Mosque', 25, 45, 65]]),
        sight('Louvre Abu Dhabi', [24.5337, 54.3981], [['taxi', 'Official Metered Taxi', 'Zayed Port', 'Louvre Abu Dhabi', 12, 20, 30]]),
      ],
    },
    practical: p(
      ['Zayed Port to Corniche: approx. 5 km; Louvre Abu Dhabi: approx. 7 km; Grand Mosque: approx. 20 km.', 'Zayed Port bis Corniche: ca. 5 km; Louvre Abu Dhabi: ca. 7 km; Große Moschee: ca. 20 km.'],
      ['Inexpensive official metered silver taxis, Hop-on buses or cruise shuttles right outside the terminal.', 'Günstige offizielle Taxameter-Taxis, Hop-on-Busse oder Reederei-Shuttles direkt vor dem Terminal.'],
      ['November–March (pleasant sunny 22–28 °C); summer months exceed 40 °C.', 'November–März (angenehme 22–28 °C); im Sommer über 40 °C.'],
      ['Arabic & English', 'Arabisch & Englisch'],
      ORIENT_ENTRY,
      ['Luggage storage available at cruise terminal on turnaround days and major malls.', 'Gepäckservices an Wechseltagen am Terminal sowie in großen Malls.'],
      ['Extremely modern, wheelchair-accessible terminal, taxis, Louvre and Grand Mosque.', 'Sehr modernes, rollstuhlgerechtes Terminal, Louvre und Große Moschee.'],
    ),
  },
  {
    raw: {
      slug: 'doha', name: 'Doha', cc: 'QA', locode: 'QADOH', region: 'middle-east', tz: 'Asia/Qatar', cur: 'QAR',
      terminals: ['Grand Cruise Terminal (Old Doha Port / Mina District)'],
      sights: [
        ['Souq Waqif & Museum of Islamic Art', 'Atmospheric traditional spice, falcon and craft bazaar beside I. M. Pei’s waterfront museum.', 'Traditioneller Basar Souq Waqif (Gewürze, Falken, Cafés) direkt neben dem berühmten Museum für Islamische Kunst.'],
        ['Mina District & Doha Corniche / West Bay', 'Pastel waterfront quarter right at the cruise terminal plus futuristic skyline promenade.', 'Buntes Hafenviertel Mina District direkt am Terminal sowie die Corniche mit Blick auf die West-Bay-Skyline.'],
      ],
      feature: ['Modern AIDA Orient highlight: the Grand Cruise Terminal features a huge aquarium escalator right inside Mina District.', 'Modernes AIDA-Orient-Highlight: Das Grand Cruise Terminal liegt mitten im bunten Mina District (inkl. Aquarium-Rolltreppe).'],
      tip: ['Walk along the pastel Mina District right outside the ship and take the spotless Doha Metro (Gold/Red Line).', 'Direkt vor dem Schiff durch den Mina District bummeln und die supermoderne Doha Metro nutzen.'],
      shop: ['Souq Waqif & Mina District', 'Traditional spices, Arabic coffee, perfumes, textiles and waterfront cafés.', 'Gewürze, arabischer Kaffee, Parfüm, Textilien und Cafés im Souq Waqif und Mina District.'],
    },
    guide: {
      anchor: [25.2952, 51.5554], pq: 'Grand Cruise Terminal Old Doha Port', emergency: '999',
      history: loc(['Once a pearling settlement on the Persian Gulf, Doha transformed rapidly into Qatar’s futuristic capital while preserving its heritage around Souq Waqif.', 'Einst eine Perlentaucher-Siedlung am Persischen Golf, entwickelte sich Doha rasant zur modernen Metropole mit traditionellem Herz am Souq Waqif.']),
      rules: [
        loc(['Dress respectfully in public – cover shoulders and knees in Souq Waqif and museums.', 'In der Öffentlichkeit dezent kleiden – Schultern und Knie im Souq Waqif und in Museen bedecken.']),
        loc(['Alcohol is strictly restricted to licensed hotel venues; never bring alcohol ashore.', 'Alkohol ist nur in lizenzierten Hotels erlaubt – niemals Alkohol von Bord mitnehmen.']),
        loc(['Cards and Qatari Riyal (QAR) are accepted everywhere; Karwa taxis use meters.', 'Karten und Katar-Riyal (QAR) überall akzeptiert; Karwa-Taxis fahren mit Taxameter.']),
      ],
      sights: [
        sight('Souq Waqif, Doha', [25.2867, 51.5335], [['taxi', 'Karwa Taxi', 'Grand Cruise Terminal', 'Souq Waqif', 10, 15, 25], ['walk', 'Corniche / MIA Park', 'Old Doha Port', 'Souq Waqif', 35, 0, 0]]),
        sight('Museum of Islamic Art, Doha', [25.2953, 51.5393], [['taxi', 'Karwa Taxi', 'Grand Cruise Terminal', 'Museum of Islamic Art', 8, 12, 20], ['walk', 'Old Doha Port promenade', 'Grand Cruise Terminal', 'MIA Park', 28, 0, 0]]),
      ],
    },
    practical: p(
      ['Grand Cruise Terminal is inside Mina District (0 m); Museum of Islamic Art: approx. 2.5 km; Souq Waqif: approx. 3.5 km.', 'Grand Cruise Terminal liegt direkt im Mina District; Museum für Islamische Kunst: ca. 2,5 km; Souq Waqif: ca. 3,5 km.'],
      ['Karwa taxis, port shuttles to Souq Waqif, or walk ~15 min to National Museum Metro Station.', 'Karwa-Taxis, Hafen-Shuttle zum Souq Waqif oder ca. 15 Min. zur Metro-Station National Museum.'],
      ['November–March (pleasant 20–27 °C); summer months are extremely hot.', 'November–März (angenehme 20–27 °C); im Sommer extrem heiß.'],
      ['Arabic & English', 'Arabisch & Englisch'],
      ORIENT_ENTRY,
      ['Modern terminal facilities at Old Doha Port.', 'Moderne Terminal-Infrastruktur direkt im Old Doha Port.'],
      ['Ultra-modern step-free terminal, metro, museums and Corniche.', 'Hochmodernes, stufenfreies Terminal, Metro, Museen und Corniche.'],
    ),
  },
  {
    raw: {
      slug: 'muscat', name: 'Muscat', cc: 'OM', locode: 'OMMCT', region: 'middle-east', tz: 'Asia/Muscat', cur: 'OMR',
      terminals: ['Port Sultan Qaboos (Muttrah Cruise Terminal)'],
      sights: [
        ['Sultan Qaboos Grand Mosque', 'Magnificent Omani sandstone mosque with a 4,200 m² hand-woven carpet and towering Swarovski chandelier.', 'Prachtvolle Große Sultan-Qabus-Moschee mit handgeknüpftem Riesenteppich und gewaltigem Kristallleuchter.'],
        ['Muttrah Souq & Corniche / Al Alam Palace', 'Fragrant traditional frankincense bazaar right outside the port plus the ceremonial Sultan’s Palace.', 'Duftender Weihrauch-Basar Muttrah Souq direkt am Hafen sowie der zeremonielle Sultanspalast Al Alam.'],
      ],
      feature: ['Authentic Arabian highlight of AIDA’s Orient cruises; free port shuttle drops guests right at Muttrah Corniche & Souq.', 'Authentisches orientalisches Highlight der AIDA-Orient-Routen; kostenloser Shuttle hält direkt an Corniche & Muttrah Souq.'],
      tip: ['Visit Sultan Qaboos Grand Mosque right after docking – non-Muslim visitor hours are strictly in the morning (approx. 08:00–11:00, closed Fridays).', 'Die Große Moschee direkt morgens besuchen – Besuchszeiten für Nicht-Muslime sind nur vormittags (ca. 08:00–11:00 Uhr, freitags geschlossen).'],
      shop: ['Muttrah Souq', 'World-famous Omani frankincense, silver khanjar daggers, pashminas and spices just 10 min from the gate.', 'Weltberühmter omanischer Weihrauch, Silberschmuck, Pashminas und Gewürze nur 10 Min. vom Hafentor.'],
    },
    guide: {
      anchor: [23.6272, 58.5678], pq: 'Port Sultan Qaboos Muscat Oman', emergency: '9999',
      history: loc(['Surrounded by rugged volcanic mountains and historic Portuguese forts Al Jalali and Al Mirani, Muscat has been a famed Arabian Sea spice and frankincense port for centuries.', 'Umgeben von schroffen Bergen und portugiesischen Forts, ist Maskat seit Jahrhunderten ein bedeutender Weihrauch- und Gewürzhafen am Arabischen Meer.']),
      rules: [
        loc(['Grand Mosque dress code: women must cover hair, arms and ankles (non-transparent); men long trousers and sleeved shirt.', 'Moschee-Kleiderordnung: Frauen Haar, Arme und Knöchel blickdicht bedecken; Männer lange Hose und Hemd/T-Shirt.']),
        loc(['Grand Mosque is closed to tourists on Fridays and after 11:00 – check opening hours.', 'Die Große Moschee ist für Touristen freitags sowie nach 11:00 Uhr geschlossen.']),
        loc(['Negotiate taxi prices clearly in OMR or EUR/USD before getting in.', 'Taxipreise vor Fahrtantritt klar in OMR oder EUR/USD vereinbaren.']),
      ],
      sights: [
        sight('Sultan Qaboos Grand Mosque, Muscat', [23.5839, 58.3887], [['taxi', '', 'Port Sultan Qaboos Gate', 'Grand Mosque', 25, 8, 12]]),
        sight('Muttrah Souq, Muscat', [23.6209, 58.5637], [['walk', 'Muttrah Corniche', 'Port Gate', 'Muttrah Souq', 10, 0, 0]]),
      ],
    },
    practical: p(
      ['Port gate to Muttrah Souq: approx. 700 m (10 min walk); Al Alam Palace: approx. 4 km; Grand Mosque: approx. 20 km.', 'Hafentor bis Muttrah Souq: ca. 700 m (10 Min. zu Fuß); Al-Alam-Palast: ca. 4 km; Große Moschee: ca. 20 km.'],
      ['Free port shuttle from pier to main gate, then walk to Muttrah Souq or negotiate a taxi / join a tour.', 'Kostenloser Shuttle vom Schiff zum Hafentor, danach zu Fuß zum Muttrah Souq oder per Taxi/Tour.'],
      ['November–March (pleasant sunny 23–28 °C); summers are very hot.', 'November–März (angenehme 23–28 °C); im Sommer sehr heiß.'],
      ['Arabic & English', 'Arabisch & Englisch'],
      ORIENT_ENTRY,
      ['Day-call port; limited storage facilities.', 'Typischer Tagesanlaufhafen ohne große Schließfächer.'],
      ['Flat Muttrah Corniche and accessible Grand Mosque; narrow alleys inside Muttrah Souq.', 'Ebene Corniche und zugängliche Große Moschee; im Muttrah Souq enge Basargassen.'],
    ),
  },
];

export const AIDA_RAW_PORTS: AidaRawPort[] = BUNDLES.map((b) => b.raw);

export const AIDA_PORT_GUIDES: Record<string, PortGuide> = Object.fromEntries(
  BUNDLES.map((b) => [b.raw.slug, b.guide]),
);

export const AIDA_PRACTICAL_INFO: Record<string, PracticalInfo> = Object.fromEntries(
  BUNDLES.map((b) => [b.raw.slug, b.practical]),
);
