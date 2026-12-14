import { AIDA_RAW_PORTS } from './aidaPorts';
import { PORT_GUIDES } from './portGuide';
import { PORT_POIS } from './portPois';
import { PRACTICAL_INFO } from './portPracticalInfo';
import type { GoogleReview, Excursion, Place, Port, PortCall, RegionKey, Topic } from '../lib/types';

/**
 * Beta-Seed-Daten: Top-25-Kreuzfahrthäfen weltweit.
 *
 * Stammdaten, Sehenswürdigkeiten, Besonderheiten und Tipps sind redaktionelle Inhalte (DE/EN,
 * weitere Sprachen ergänzt der DeepL-Worker). Liegezeiten, Bewertungen und Ausflugs-Karten
 * sind als Beta-Platzhalter markiert (isSample = true) und werden vom 24h-Worker durch
 * Live-Daten ersetzt, sobald API-Schlüssel hinterlegt sind.
 */

type RawPlace = [name: string, en: string, de: string];
type RawTip = [en: string, de: string];

interface RawPort {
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

const RAW: RawPort[] = [
  {
    slug: 'barcelona', name: 'Barcelona', cc: 'ES', locode: 'ESBCN', region: 'mediterranean', tz: 'Europe/Madrid', cur: 'EUR',
    terminals: ['Moll Adossat (Terminals A–E)', 'World Trade Center (Terminals N & S)'],
    sights: [
      ['Sagrada Família', 'Gaudí’s unfinished basilica, roughly 20 minutes by taxi from the port.', 'Gaudís unvollendete Basilika, ca. 20 Minuten Taxifahrt vom Hafen.'],
      ['La Rambla & Boqueria Market', 'Lively boulevard and food market starting near the Columbus Monument by the port.', 'Lebhafte Flaniermeile und Markthalle, beginnend am Kolumbus-Denkmal beim Hafen.'],
    ],
    feature: ['One of Europe’s busiest cruise ports with several terminals – check which one your ship uses.', 'Einer der meistfrequentierten Kreuzfahrthäfen Europas mit mehreren Terminals – prüfen Sie, welches Ihr Schiff nutzt.'],
    tip: ['Take the Montjuïc cable car for sea views over the port away from the biggest crowds.', 'Mit der Montjuïc-Seilbahn gibt es Meerblick über den Hafen – abseits der größten Menschenmengen.'],
    shop: ['El Born district', 'Boutiques and design shops in medieval lanes near the Picasso Museum.', 'Boutiquen und Designläden in mittelalterlichen Gassen beim Picasso-Museum.'],
  },
  {
    slug: 'civitavecchia-rome', name: 'Civitavecchia (Rome)', cc: 'IT', locode: 'ITCVV', region: 'mediterranean', tz: 'Europe/Rome', cur: 'EUR',
    terminals: ['Calata Laurenti', 'Antico Molo Vespucci'],
    sights: [
      ['Colosseum & Roman Forum', 'About 80 km away; trains to Rome take roughly 70–90 minutes.', 'Rund 80 km entfernt; Züge nach Rom brauchen etwa 70–90 Minuten.'],
      ['Vatican City', 'St. Peter’s Basilica and the Vatican Museums – plan ample buffer time.', 'Petersdom und Vatikanische Museen – planen Sie reichlich Zeitpuffer ein.'],
    ],
    feature: ['Gateway port for Rome; allow generous buffer time for the return journey to the ship.', 'Torhafen für Rom; planen Sie für die Rückfahrt zum Schiff einen großzügigen Zeitpuffer ein.'],
    tip: ['If you stay local, visit Forte Michelangelo right at the harbour.', 'Wer vor Ort bleibt: Das Forte Michelangelo liegt direkt am Hafen.'],
    shop: ['Corso Centocelle', 'Main shopping street of Civitavecchia with cafés and local shops.', 'Hauptgeschäftsstraße von Civitavecchia mit Cafés und lokalen Läden.'],
  },
  {
    slug: 'venice', name: 'Venice', cc: 'IT', locode: 'ITVCE', region: 'mediterranean', tz: 'Europe/Rome', cur: 'EUR',
    terminals: ['Venezia Terminal Passeggeri (Marittima)', 'Porto Marghera'],
    sights: [
      ['St. Mark’s Square & Basilica', 'Venice’s grand central square with the golden basilica and the Doge’s Palace.', 'Venedigs großer Hauptplatz mit goldener Basilika und Dogenpalast.'],
      ['Rialto Bridge', 'Iconic stone bridge over the Grand Canal with a lively market nearby.', 'Ikonische Steinbrücke über den Canal Grande mit lebhaftem Markt in der Nähe.'],
    ],
    feature: ['Large cruise ships no longer pass the Giudecca Canal; check whether your ship uses Marittima or Marghera.', 'Große Kreuzfahrtschiffe fahren nicht mehr durch den Giudecca-Kanal; prüfen Sie, ob Ihr Schiff Marittima oder Marghera nutzt.'],
    tip: ['Take a vaporetto to Burano for colourful houses and lace-making.', 'Mit dem Vaporetto nach Burano: bunte Häuser und Spitzenklöppelei.'],
    shop: ['Mercerie', 'Shopping lanes linking St. Mark’s Square with the Rialto.', 'Einkaufsgassen zwischen Markusplatz und Rialto.'],
  },
  {
    slug: 'piraeus-athens', name: 'Piraeus (Athens)', cc: 'GR', locode: 'GRPIR', region: 'mediterranean', tz: 'Europe/Athens', cur: 'EUR',
    terminals: ['Cruise Terminals A, B & C'],
    sights: [
      ['Acropolis & Parthenon', 'Ancient citadel above Athens, reachable by metro and a short walk.', 'Antike Zitadelle über Athen, per Metro und kurzem Fußweg erreichbar.'],
      ['Plaka district', 'Pedestrian-friendly old quarter below the Acropolis with tavernas and shops.', 'Fußgängerfreundliches Altstadtviertel unterhalb der Akropolis mit Tavernen und Läden.'],
    ],
    feature: ['Greece’s main cruise hub and ferry gateway to the islands.', 'Griechenlands wichtigster Kreuzfahrthafen und Fährhafen zu den Inseln.'],
    tip: ['Have seafood in the small harbour of Mikrolimano.', 'Fisch und Meeresfrüchte im kleinen Hafen von Mikrolimano.'],
    shop: ['Monastiraki Flea Market', 'Souvenirs, antiques and street food around Monastiraki Square.', 'Souvenirs, Antiquitäten und Streetfood rund um den Monastiraki-Platz.'],
  },
  {
    slug: 'dubrovnik', name: 'Dubrovnik', cc: 'HR', locode: 'HRDBV', region: 'mediterranean', tz: 'Europe/Zagreb', cur: 'EUR',
    terminals: ['Gruž Port cruise berths'],
    sights: [
      ['Old Town City Walls', 'Walk the medieval walls for views over terracotta roofs and the Adriatic.', 'Spaziergang auf den mittelalterlichen Mauern mit Blick über Ziegeldächer und Adria.'],
      ['Mount Srđ Cable Car', 'Panoramic view over the Old Town and the Elaphiti Islands.', 'Panoramablick über die Altstadt und die Elaphiten-Inseln.'],
    ],
    feature: ['Authorities regulate cruise arrivals to ease crowding in the Old Town.', 'Die Behörden steuern Kreuzfahrtanläufe, um die Altstadt zu entlasten.'],
    tip: ['Walk the city walls early in the morning or late in the afternoon to avoid the heat and crowds.', 'Die Stadtmauer früh morgens oder spätnachmittags ablaufen – weniger Hitze und Andrang.'],
    shop: ['Side streets off Stradun', 'Small workshops and local products away from the main promenade.', 'Kleine Werkstätten und regionale Produkte abseits der Hauptpromenade.'],
  },
  {
    slug: 'marseille', name: 'Marseille', cc: 'FR', locode: 'FRMRS', region: 'mediterranean', tz: 'Europe/Paris', cur: 'EUR',
    terminals: ['Marseille Provence Cruise Terminal (Joliette / Cap Janet)'],
    sights: [
      ['Notre-Dame de la Garde', 'Hilltop basilica with the best panoramic views of the city.', 'Basilika auf dem Hügel mit dem besten Panoramablick über die Stadt.'],
      ['Vieux-Port', 'Historic harbour with fish market, cafés and boat trips.', 'Historischer Hafen mit Fischmarkt, Cafés und Bootsausflügen.'],
    ],
    feature: ['Gateway to Provence – Aix-en-Provence is about 30 km away.', 'Tor zur Provence – Aix-en-Provence liegt rund 30 km entfernt.'],
    tip: ['Take the boat from the Vieux-Port to the Frioul Islands and Château d’If.', 'Mit dem Boot vom Vieux-Port zu den Frioul-Inseln und zum Château d’If.'],
    shop: ['Le Panier district', 'Artisan studios, ateliers and souvenirs in Marseille’s oldest quarter.', 'Kunsthandwerk, Ateliers und Souvenirs im ältesten Viertel Marseilles.'],
  },
  {
    slug: 'naples', name: 'Naples', cc: 'IT', locode: 'ITNAP', region: 'mediterranean', tz: 'Europe/Rome', cur: 'EUR',
    terminals: ['Stazione Marittima di Napoli'],
    sights: [
      ['Pompeii', 'Ancient Roman city preserved by Vesuvius; reachable by regional train.', 'Antike römische Stadt, vom Vesuv konserviert; per Regionalzug erreichbar.'],
      ['Historic Centre of Naples', 'UNESCO-listed old town with churches, chapels and lively alleys.', 'UNESCO-Altstadt mit Kirchen, Kapellen und lebendigen Gassen.'],
    ],
    feature: ['Departure point for Pompeii, Capri and the Amalfi Coast.', 'Ausgangspunkt für Pompeji, Capri und die Amalfiküste.'],
    tip: ['Try a Neapolitan pizza in the historic centre – the pizzaiuolo craft is on UNESCO’s heritage list.', 'Neapolitanische Pizza in der Altstadt probieren – die Kunst des Pizzaiolo steht auf der UNESCO-Liste.'],
    shop: ['Via San Gregorio Armeno', 'Famous alley of nativity-scene artisans.', 'Berühmte Gasse der Krippenbauer.'],
  },
  {
    slug: 'valletta', name: 'Valletta', cc: 'MT', locode: 'MTMLA', region: 'mediterranean', tz: 'Europe/Malta', cur: 'EUR',
    terminals: ['Valletta Waterfront', 'Boiler Wharf'],
    sights: [
      ['St. John’s Co-Cathedral', 'Baroque interior with Caravaggio’s “Beheading of St. John”.', 'Barocker Innenraum mit Caravaggios „Enthauptung Johannes des Täufers“.'],
      ['Upper Barrakka Gardens', 'Viewpoint over the Grand Harbour with the daily Saluting Battery.', 'Aussichtspunkt über den Grand Harbour mit täglicher Salutbatterie.'],
    ],
    feature: ['Compact UNESCO World Heritage capital; the Barrakka Lift links the Grand Harbour quay with the upper town.', 'Kompakte UNESCO-Welterbe-Hauptstadt; der Barrakka-Lift verbindet den Grand Harbour mit der Oberstadt.'],
    tip: ['Cross the Grand Harbour by traditional dgħajsa water taxi to the Three Cities.', 'Mit dem traditionellen Dgħajsa-Wassertaxi über den Grand Harbour zu den Three Cities.'],
    shop: ['Republic Street', 'Valletta’s main pedestrian street with shops and cafés.', 'Vallettas Hauptfußgängerstraße mit Geschäften und Cafés.'],
  },
  {
    slug: 'lisbon', name: 'Lisbon', cc: 'PT', locode: 'PTLIS', region: 'mediterranean', tz: 'Europe/Lisbon', cur: 'EUR',
    terminals: ['Alcântara', 'Santa Apolónia', 'Jardim do Tabaco'],
    sights: [
      ['Belém Tower & Jerónimos Monastery', 'UNESCO-listed monuments of the Age of Discovery.', 'UNESCO-Monumente aus dem Zeitalter der Entdeckungen.'],
      ['Alfama & São Jorge Castle', 'Winding old quarter below a hilltop castle with city views.', 'Verwinkeltes Altstadtviertel unterhalb einer Burg mit Stadtblick.'],
    ],
    feature: ['The cruise terminals are close to the city centre.', 'Die Kreuzfahrtterminals liegen nahe am Stadtzentrum.'],
    tip: ['Taste a pastel de nata at the original Pastéis de Belém bakery.', 'Pastel de nata in der Original-Bäckerei Pastéis de Belém probieren.'],
    shop: ['Chiado', 'Elegant shopping quarter with traditional shops and cafés.', 'Eleganter Einkaufsbezirk mit Traditionsläden und Cafés.'],
  },
  {
    slug: 'southampton', name: 'Southampton', cc: 'GB', locode: 'GBSOU', region: 'northern-europe', tz: 'Europe/London', cur: 'GBP',
    terminals: ['Ocean Terminal', 'City Cruise Terminal', 'Mayflower Cruise Terminal', 'QEII Terminal'],
    sights: [
      ['SeaCity Museum', 'Exhibition about Southampton’s maritime history including the Titanic.', 'Ausstellung zur Seefahrtsgeschichte Southamptons inklusive Titanic.'],
      ['Medieval Town Walls', 'One of the best-preserved medieval wall circuits in England.', 'Einer der besterhaltenen mittelalterlichen Mauerringe Englands.'],
    ],
    feature: ['The UK’s main cruise port and start of British Isles and transatlantic voyages.', 'Britanniens wichtigster Kreuzfahrthafen und Start für Britische-Inseln- und Transatlantikreisen.'],
    tip: ['Walk the old town walls and visit Tudor House & Garden.', 'Altstadtmauer ablaufen und das Tudor House & Garden besuchen.'],
    shop: ['WestQuay', 'Large shopping centre in the city centre.', 'Großes Einkaufszentrum im Stadtzentrum.'],
  },
  {
    slug: 'hamburg', name: 'Hamburg', cc: 'DE', locode: 'DEHAM', region: 'northern-europe', tz: 'Europe/Berlin', cur: 'EUR',
    terminals: ['HafenCity Cruise Center', 'Cruise Center Altona', 'Cruise Center Steinwerder'],
    sights: [
      ['Elbphilharmonie Plaza', 'Public viewing platform with harbour panorama.', 'Öffentliche Aussichtsplattform mit Hafenpanorama.'],
      ['Speicherstadt', 'UNESCO-listed warehouse district with canals.', 'UNESCO-Speicherstadt mit Kanälen und Backsteinspeichern.'],
    ],
    feature: ['The Altona terminal offers shore power for cruise ships.', 'Das Terminal Altona bietet Landstrom für Kreuzfahrtschiffe.'],
    tip: ['Ride HVV ferry line 62 for an inexpensive harbour tour.', 'Mit der HVV-Fähre Linie 62 eine günstige Hafenrundfahrt machen.'],
    shop: ['Mönckebergstraße', 'Hamburg’s main shopping street between Hauptbahnhof and Rathaus.', 'Hamburgs Haupteinkaufsstraße zwischen Hauptbahnhof und Rathaus.'],
  },
  {
    slug: 'copenhagen', name: 'Copenhagen', cc: 'DK', locode: 'DKCPH', region: 'northern-europe', tz: 'Europe/Copenhagen', cur: 'DKK',
    terminals: ['Langelinie Quay', 'Oceankaj'],
    sights: [
      ['Nyhavn', 'Colourful 17th-century waterfront lined with cafés.', 'Bunte Hafenfront aus dem 17. Jahrhundert mit Cafés.'],
      ['Tivoli Gardens', 'Historic amusement park in the city centre.', 'Historischer Vergnügungspark im Stadtzentrum.'],
    ],
    feature: ['Langelinie berths are a short walk from The Little Mermaid.', 'Die Liegeplätze an der Langelinie liegen nur einen kurzen Fußweg von der Kleinen Meerjungfrau entfernt.'],
    tip: ['Rent a bike to explore like a local.', 'Mit einem Leihfahrrad die Stadt wie ein Einheimischer erkunden.'],
    shop: ['Strøget', 'One of Europe’s longest pedestrian shopping streets.', 'Eine der längsten Fußgängereinkaufsstraßen Europas.'],
  },
  {
    slug: 'rotterdam', name: 'Rotterdam', cc: 'NL', locode: 'NLRTM', region: 'northern-europe', tz: 'Europe/Amsterdam', cur: 'EUR',
    terminals: ['Cruise Terminal Rotterdam (Wilhelminapier)'],
    sights: [
      ['Markthal', 'Arched market hall with food stalls and a huge ceiling mural.', 'Gewölbte Markthalle mit Food-Ständen und riesigem Deckengemälde.'],
      ['Cube Houses', 'Quirky tilted cube-shaped apartments by Piet Blom.', 'Ungewöhnliche, gekippte Würfelhäuser von Piet Blom.'],
    ],
    feature: ['Central terminal on the Wilhelminapier with views of the Erasmus Bridge.', 'Zentrales Terminal auf der Wilhelminapier mit Blick auf die Erasmusbrücke.'],
    tip: ['Use the water taxi for quick hops along the Maas.', 'Mit dem Wassertaxi schnell entlang der Maas hüpfen.'],
    shop: ['Lijnbaan', 'Pioneering pedestrian shopping street from the 1950s.', 'Wegweisende Fußgängerzone aus den 1950er-Jahren.'],
  },
  {
    slug: 'tallinn', name: 'Tallinn', cc: 'EE', locode: 'EETLL', region: 'northern-europe', tz: 'Europe/Tallinn', cur: 'EUR',
    terminals: ['Old City Harbour (Vanasadam)'],
    sights: [
      ['Tallinn Old Town', 'UNESCO-listed medieval town with Town Hall Square.', 'UNESCO-Altstadt mit mittelalterlichem Rathausplatz.'],
      ['Toompea Hill', 'Upper town with Alexander Nevsky Cathedral and viewing platforms.', 'Oberstadt mit Alexander-Newski-Kathedrale und Aussichtsplattformen.'],
    ],
    feature: ['The medieval Old Town is a short walk from the harbour.', 'Die mittelalterliche Altstadt ist vom Hafen aus bequem zu Fuß erreichbar.'],
    tip: ['Escape the crowds in Kadriorg Park with its palace.', 'Dem Trubel im Kadriorg-Park mit seinem Schloss entfliehen.'],
    shop: ['Katariina käik', 'Quiet passage with craft studios for ceramics, glass and textiles.', 'Ruhige Passage mit Kunsthandwerks-Werkstätten für Keramik, Glas und Textilien.'],
  },
  {
    slug: 'stockholm', name: 'Stockholm', cc: 'SE', locode: 'SESTO', region: 'northern-europe', tz: 'Europe/Stockholm', cur: 'SEK',
    terminals: ['Stadsgården', 'Frihamnen', 'Nynäshamn (further south)'],
    sights: [
      ['Vasa Museum', 'Preserved 17th-century warship in a dedicated museum.', 'Gut erhaltenes Kriegsschiff aus dem 17. Jahrhundert in eigenem Museum.'],
      ['Gamla Stan', 'Stockholm’s medieval old town with cobbled lanes.', 'Stockholms mittelalterliche Altstadt mit Kopfsteinpflastergassen.'],
    ],
    feature: ['The approach through the Stockholm archipelago is a scenic highlight.', 'Die Einfahrt durch den Stockholmer Schärengarten ist ein landschaftlicher Höhepunkt.'],
    tip: ['Take the Djurgården ferry from Slussen to reach the museums by water.', 'Mit der Djurgården-Fähre ab Slussen die Museen auf dem Wasserweg erreichen.'],
    shop: ['Drottninggatan', 'Long pedestrian street with Swedish design and fashion.', 'Lange Fußgängerstraße mit schwedischem Design und Mode.'],
  },
  {
    slug: 'reykjavik', name: 'Reykjavik', cc: 'IS', locode: 'ISREY', region: 'northern-europe', tz: 'Atlantic/Reykjavik', cur: 'ISK',
    terminals: ['Skarfabakki', 'Old Harbour'],
    sights: [
      ['Hallgrímskirkja', 'Landmark church with a tower viewing platform.', 'Wahrzeichen-Kirche mit Aussichtsplattform im Turm.'],
      ['Harpa Concert Hall', 'Glass-fronted concert hall on the waterfront.', 'Konzerthaus mit Glasfassade am Wasser.'],
    ],
    feature: ['Gateway for Golden Circle and Blue Lagoon excursions.', 'Ausgangspunkt für Ausflüge zum Golden Circle und zur Blauen Lagune.'],
    tip: ['Join locals at a geothermal pool such as Laugardalslaug.', 'Mit den Einheimischen in einem Thermalbad wie Laugardalslaug entspannen.'],
    shop: ['Laugavegur', 'Reykjavik’s main shopping street with design and outdoor stores.', 'Reykjaviks Haupteinkaufsstraße mit Design- und Outdoorläden.'],
  },
  {
    slug: 'miami', name: 'Miami', cc: 'US', locode: 'USMIA', region: 'caribbean', tz: 'America/New_York', cur: 'USD',
    terminals: ['PortMiami Terminals A–J'],
    sights: [
      ['South Beach & Art Deco District', 'Pastel Art Deco architecture along Ocean Drive.', 'Pastellfarbene Art-déco-Architektur entlang des Ocean Drive.'],
      ['Little Havana', 'Cuban culture, cafés and Calle Ocho.', 'Kubanische Kultur, Cafés und die Calle Ocho.'],
    ],
    feature: ['Often called the “Cruise Capital of the World”.', 'Oft als „Kreuzfahrt-Hauptstadt der Welt“ bezeichnet.'],
    tip: ['See street art at the Wynwood Walls.', 'Street-Art an den Wynwood Walls entdecken.'],
    shop: ['Lincoln Road Mall', 'Pedestrian shopping and dining street in South Beach.', 'Fußgängerzone zum Shoppen und Essen in South Beach.'],
  },
  {
    slug: 'port-everglades', name: 'Port Everglades (Fort Lauderdale)', cc: 'US', locode: 'USPEF', region: 'caribbean', tz: 'America/New_York', cur: 'USD',
    terminals: ['Cruise Terminals 2, 4, 18, 19, 21, 22, 25, 26, 27, 29'],
    sights: [
      ['Las Olas Boulevard', 'Dining and boutiques in downtown Fort Lauderdale.', 'Restaurants und Boutiquen in der Innenstadt von Fort Lauderdale.'],
      ['Everglades Airboat Tour', 'Wildlife tour through the Everglades wetlands.', 'Tierbeobachtung per Airboat in den Everglades.'],
    ],
    feature: ['The port is only minutes from Fort Lauderdale-Hollywood Airport.', 'Der Hafen liegt nur wenige Minuten vom Flughafen Fort Lauderdale-Hollywood entfernt.'],
    tip: ['Use the Water Taxi to hop between beach and downtown.', 'Mit dem Water Taxi zwischen Strand und Innenstadt pendeln.'],
    shop: ['Sawgrass Mills', 'Giant outlet and shopping mall in Sunrise.', 'Riesiges Outlet- und Einkaufszentrum in Sunrise.'],
  },
  {
    slug: 'cozumel', name: 'Cozumel', cc: 'MX', locode: 'MXCZM', region: 'caribbean', tz: 'America/Cancun', cur: 'MXN',
    terminals: ['International Pier', 'Puerta Maya', 'Punta Langosta'],
    sights: [
      ['Chankanaab Park', 'Beach park with snorkelling and a botanical garden.', 'Strandpark mit Schnorcheln und botanischem Garten.'],
      ['San Gervasio', 'Mayan ruins in the island’s interior.', 'Maya-Ruinen im Inselinneren.'],
    ],
    feature: ['Famous for diving and snorkelling on the Palancar reef.', 'Berühmt für Tauchen und Schnorcheln am Palancar-Riff.'],
    tip: ['Rent a scooter or car to explore the quiet eastern coast.', 'Mit Roller oder Auto die ruhige Ostküste erkunden.'],
    shop: ['Avenida Rafael E. Melgar', 'Waterfront promenade with shops and restaurants in San Miguel.', 'Uferpromenade mit Läden und Restaurants in San Miguel.'],
  },
  {
    slug: 'nassau', name: 'Nassau', cc: 'BS', locode: 'BSNAS', region: 'caribbean', tz: 'America/Nassau', cur: 'BSD',
    terminals: ['Prince George Wharf'],
    sights: [
      ['Queen’s Staircase', '66 limestone steps carved by hand in the 18th century.', '66 handgeschlagene Kalksteinstufen aus dem 18. Jahrhundert.'],
      ['Fort Fincastle', 'Historic fort with a water tower viewpoint.', 'Historisches Fort mit Wasserturm-Aussicht.'],
    ],
    feature: ['Prince George Wharf is steps from Bay Street and the Straw Market.', 'Der Prince George Wharf liegt wenige Schritte von der Bay Street und dem Straw Market entfernt.'],
    tip: ['Eat local conch at the Arawak Cay Fish Fry.', 'Lokale Muschelgerichte beim Arawak Cay Fish Fry probieren.'],
    shop: ['Straw Market', 'Handwoven baskets, hats and souvenirs.', 'Handgeflochtene Körbe, Hüte und Souvenirs.'],
  },
  {
    slug: 'new-york', name: 'New York', cc: 'US', locode: 'USNYC', region: 'north-america', tz: 'America/New_York', cur: 'USD',
    terminals: ['Manhattan Cruise Terminal', 'Brooklyn Cruise Terminal', 'Cape Liberty (Bayonne, NJ)'],
    sights: [
      ['Statue of Liberty', 'Ferries leave from Battery Park; book ahead in season.', 'Fähren fahren ab Battery Park; in der Saison vorab buchen.'],
      ['Central Park', 'Manhattan’s green heart, easily reached from the West Side.', 'Manhattans grünes Herz, von der West Side gut erreichbar.'],
    ],
    feature: ['The Manhattan terminal sits on the Hudson River in Midtown West.', 'Das Manhattan-Terminal liegt am Hudson River in Midtown West.'],
    tip: ['The free Staten Island Ferry offers views of the Statue of Liberty.', 'Die kostenlose Staten-Island-Fähre bietet Blick auf die Freiheitsstatue.'],
    shop: ['Fifth Avenue', 'Iconic shopping avenue from Midtown to Central Park.', 'Ikonische Shopping-Avenue von Midtown bis zum Central Park.'],
  },
  {
    slug: 'vancouver', name: 'Vancouver', cc: 'CA', locode: 'CAVAN', region: 'north-america', tz: 'America/Vancouver', cur: 'CAD',
    terminals: ['Canada Place', 'Ballantyne Cruise Terminal'],
    sights: [
      ['Stanley Park', 'Large urban park with seawall path and totem poles.', 'Großer Stadtpark mit Seawall-Weg und Totempfählen.'],
      ['Gastown Steam Clock', 'Historic district with a famous steam-powered clock.', 'Historisches Viertel mit berühmter Dampfuhr.'],
    ],
    feature: ['Canada Place is the sail-shaped terminal downtown and a start point for Alaska cruises.', 'Canada Place ist das segelförmige Terminal in der Innenstadt und Startpunkt für Alaska-Kreuzfahrten.'],
    tip: ['Take the Aquabus to Granville Island Public Market.', 'Mit dem Aquabus zum Granville Island Public Market.'],
    shop: ['Robson Street', 'Fashion and flagship stores in downtown.', 'Mode- und Flagship-Stores in der Innenstadt.'],
  },
  {
    slug: 'sydney', name: 'Sydney', cc: 'AU', locode: 'AUSYD', region: 'asia-pacific', tz: 'Australia/Sydney', cur: 'AUD',
    terminals: ['Overseas Passenger Terminal (Circular Quay)', 'White Bay Cruise Terminal'],
    sights: [
      ['Sydney Opera House', 'Iconic harbour landmark within walking distance of the terminal.', 'Ikonisches Wahrzeichen am Hafen, vom Terminal aus zu Fuß erreichbar.'],
      ['Sydney Harbour Bridge', 'Walk across the bridge or join the BridgeClimb.', 'Zu Fuß über die Brücke oder mit dem BridgeClimb.'],
    ],
    feature: ['The Overseas Passenger Terminal at Circular Quay is steps from the Opera House.', 'Das Overseas Passenger Terminal am Circular Quay liegt nur wenige Schritte vom Opernhaus entfernt.'],
    tip: ['Take the Manly ferry from Circular Quay for a cheap harbour cruise.', 'Mit der Manly-Fähre ab Circular Quay eine günstige Hafenrundfahrt erleben.'],
    shop: ['The Rocks Markets', 'Weekend markets with crafts and food in historic streets.', 'Wochenendmärkte mit Kunsthandwerk und Essen in historischen Gassen.'],
  },
  {
    slug: 'singapore', name: 'Singapore', cc: 'SG', locode: 'SGSIN', region: 'asia-pacific', tz: 'Asia/Singapore', cur: 'SGD',
    terminals: ['Marina Bay Cruise Centre', 'Singapore Cruise Centre (HarbourFront)'],
    sights: [
      ['Gardens by the Bay', 'Futuristic Supertree Grove and cooled conservatories.', 'Futuristischer Supertree Grove und klimatisierte Gewächshäuser.'],
      ['Marina Bay Sands', 'Skyline landmark with a public observation deck.', 'Skyline-Wahrzeichen mit öffentlicher Aussichtsplattform.'],
    ],
    feature: ['Two terminals – check which one your ship uses.', 'Zwei Terminals – prüfen Sie, welches Ihr Schiff nutzt.'],
    tip: ['Eat at a hawker centre such as Maxwell Food Centre.', 'In einem Hawker Centre wie dem Maxwell Food Centre essen.'],
    shop: ['Orchard Road', 'Singapore’s main shopping boulevard.', 'Singapurs große Shopping-Meile.'],
  },
  {
    slug: 'dubai', name: 'Dubai', cc: 'AE', locode: 'AEDXB', region: 'middle-east', tz: 'Asia/Dubai', cur: 'AED',
    terminals: ['Dubai Cruise Terminal (Port Rashid)', 'Dubai Harbour Cruise Terminal'],
    sights: [
      ['Burj Khalifa', 'World’s tallest building with observation decks.', 'Höchstes Gebäude der Welt mit Aussichtsplattformen.'],
      ['Old Dubai & Dubai Creek', 'Historic Al Fahidi quarter and abra boats across the creek.', 'Historisches Al-Fahidi-Viertel und Abra-Boote über den Creek.'],
    ],
    feature: ['The main cruise season runs roughly from October to April.', 'Die Hauptsaison für Kreuzfahrten liegt ungefähr zwischen Oktober und April.'],
    tip: ['Cross Dubai Creek by traditional abra for a small fare.', 'Den Dubai Creek mit dem traditionellen Abra für wenig Geld überqueren.'],
    shop: ['Gold Souk & Spice Souk', 'Traditional markets in Deira.', 'Traditionelle Märkte in Deira.'],
  },
  // ---------- Norwegische Fjorde ----------
  {
    slug: 'bergen', name: 'Bergen', cc: 'NO', locode: 'NOBGO', region: 'norwegian-fjords', tz: 'Europe/Oslo', cur: 'NOK',
    terminals: ['Skolten Cruise Terminal (Skoltegrunnskaien)', 'Bontelabo', 'Jekteviken'],
    sights: [
      ['Bryggen (UNESCO Wharf)', 'Colourful Hanseatic wooden wharf along the Vågen harbour, about 10 minutes on foot from Skolten.', 'Bunte Hanse-Holzhäuser am Hafenbecken Vågen (UNESCO-Welterbe), ca. 10 Gehminuten ab Skolten.'],
      ['Fløibanen & Mount Fløyen', 'Funicular to 320 m above Bergen with panoramic views over the city, harbour and surrounding fjords.', 'Standseilbahn auf den 320 m hohen Hausberg Fløyen mit Panoramablick über Stadt, Hafen und Fjorde.'],
    ],
    feature: ['Gateway to the Norwegian Fjords and Norway’s busiest cruise port; pack a rain jacket as weather changes quickly.', 'Tor zu den Norwegischen Fjorden und meistangelaufener Kreuzfahrthafen Norwegens; Regenjacke einpacken – das Wetter wechselt schnell.'],
    tip: ['Walk through the quiet cobbled lanes of Sandviken or Nordnes behind Bryggen for authentic wooden houses.', 'Durch die ruhigen Kopfsteinpflastergassen von Sandviken oder Nordnes hinter Bryggen spazieren – typische Holzhäuser ohne Gedränge.'],
    shop: ['Torget Fish Market & Bryggen Workshops', 'Fresh seafood stalls at the waterfront and Nordic wool/craft boutiques inside Bryggen.', 'Fischmarkt am Hafenbecken und kleine Werkstätten für norwegische Wolle und Kunsthandwerk in Bryggen.'],
  },
  {
    slug: 'geiranger', name: 'Geiranger', cc: 'NO', locode: 'NOGEI', region: 'norwegian-fjords', tz: 'Europe/Oslo', cur: 'NOK',
    terminals: ['Geiranger SeaWalk (Floating Pier)', 'Geiranger Tender Pier (Geirangerfjord)'],
    sights: [
      ['Flydalsjuvet & Dalsnibba Skywalk', 'Iconic fjord viewpoints above Geiranger; Dalsnibba sits at 1,500 m with sweeping alpine and fjord panoramas.', 'Berühmte Fjord-Aussichtspunkte über Geiranger; der Dalsnibba auf 1.500 m bietet weite Gletscher- und Fjordpanoramen.'],
      ['Seven Sisters Waterfall & Eagle Road (Ørnevegen)', 'Dramatic waterfalls plunging into the UNESCO Geirangerfjord and eleven hairpin bends up the Eagle Road.', 'Spektakuläre Wasserfälle „Die Sieben Schwestern“ im UNESCO-Geirangerfjord und die elf Kehren der Adlerstraße (Ørnevegen).'],
    ],
    feature: ['UNESCO World Heritage fjord; ships dock at the movable SeaWalk or anchor and tender directly into the village.', 'UNESCO-Weltnaturerbe; Schiffe nutzen den ausfahrbaren SeaWalk oder ankern und tendern direkt ins kleine Dorfzentrum.'],
    tip: ['Walk the Waterfall Walk (Fossevandring) wooden staircase from the pier up to the Norwegian Fjord Centre for great views without a bus.', 'Den Holztreppen-Weg „Fossevandring“ direkt am Wasserfall entlang bis zum Norsk Fjordsenter hochlaufen – tolle Aussicht ganz ohne Bus.'],
    shop: ['Geiranger Sjokolade & Village Boutiques', 'Handmade Norwegian fjord chocolate and wool knitwear right next to the pier.', 'Handgemachte norwegische Fjord-Schokolade und Wollpullover direkt neben dem Anleger.'],
  },
  {
    slug: 'flam', name: 'Flåm', cc: 'NO', locode: 'NOFLA', region: 'norwegian-fjords', tz: 'Europe/Oslo', cur: 'NOK',
    terminals: ['Flåm Cruise Pier (Aurlandsfjord)'],
    sights: [
      ['Flåm Railway (Flåmsbana)', 'One of the world’s steepest standard-gauge railways climbing from fjord level to Myrdal past Kjosfossen waterfall.', 'Eine der steilsten Normalspurbahnen der Welt – vom Fjord hinauf nach Myrdal mit Halt am Wasserfall Kjosfossen.'],
      ['Stegastein Viewpoint & Nærøyfjord', 'Cantilevered wooden platform 650 m above the Aurlandsfjord and boat cruises into the narrow UNESCO Nærøyfjord.', 'Freischwebende Aussichtsplattform 650 m über dem Aurlandsfjord sowie Bootsfahrten in den engen UNESCO-Nærøyfjord.'],
    ],
    feature: ['The ship berths right beside the Flåmsbana station – book train tickets early in high season as departures sell out.', 'Das Schiff liegt direkt neben dem Bahnhof der Flåmbahn – Tickets in der Hauptsaison unbedingt frühzeitig buchen.'],
    tip: ['Rent an e-bike or walk the flat valley road to the 17th-century Flåm wooden church (about 3 km from the pier).', 'Ein E-Bike leihen oder den ebenen Talweg (ca. 3 km) zur historischen Holzkirche von Flåm aus dem 17. Jahrhundert spazieren.'],
    shop: ['Mall of Norway & Ægir Brewery', 'Norwegian knitwear, outdoor gear and craft beer in a Viking-style hall right at the harbour.', 'Norwegische Strickmode, Outdoor-Ausrüstung und Craft-Bier in einer Wikingerhalle direkt am Hafen.'],
  },
  {
    slug: 'stavanger', name: 'Stavanger', cc: 'NO', locode: 'NOSVG', region: 'norwegian-fjords', tz: 'Europe/Oslo', cur: 'NOK',
    terminals: ['Strandkaien Cruise Terminal', 'Skagenkaien (Vågen Harbour)'],
    sights: [
      ['Lysefjord & Preikestolen (Pulpit Rock)', 'Scenic fjord cruises under the 604 m vertical cliff or guided hikes up to the famous rock plateau.', 'Fjordfahrten unterhalb der 604 m hohen Felswand oder geführte Wanderungen hinauf zum berühmten Preikestolen-Plateau.'],
      ['Gamle Stavanger (Old Town)', 'Over 170 preserved white wooden houses from the 18th and 19th centuries right next to Strandkaien.', 'Über 170 erhaltene weiße Holzhäuser aus dem 18. und 19. Jahrhundert direkt neben dem Kai Strandkaien.'],
    ],
    feature: ['Ships dock right in the city centre at Vågen harbour – Old Town and fjord boats are just steps away.', 'Schiffe legen mitten im Zentrum am Hafenbecken Vågen an – Altstadt und Lysefjord-Boote sind nur wenige Schritte entfernt.'],
    tip: ['Visit the Norwegian Petroleum Museum for an interactive look at Norway’s North Sea history, especially on rainy days.', 'Das Norwegische Ölmuseum lohnt sich besonders bei Regenwetter mit spannenden Einblicken in die Nordsee-Geschichte.'],
    shop: ['Øvre Holmegate (Fargegaten)', 'Colourful pedestrian street with independent cafés, vintage boutiques and local design shops.', 'Bunte Fußgängerstraße („Fargegaten“) mit kleinen Cafés, Boutiquen und lokalem Design.'],
  },
  {
    slug: 'alesund', name: 'Ålesund', cc: 'NO', locode: 'NOAES', region: 'norwegian-fjords', tz: 'Europe/Oslo', cur: 'NOK',
    terminals: ['Stornespiren Cruise Pier', 'Skansekaia'],
    sights: [
      ['Mount Aksla Viewpoint (Fjellstua)', 'Climb 418 steps from Byparken (or take the road train) for the classic postcard view over Ålesund and the Sunnmøre Alps.', '418 Stufen ab dem Byparken (oder mit dem Stadtzug) zum Postkartenblick über Ålesund, Inseln und Sunnmøre-Alpen.'],
      ['Art Nouveau Centre (Jugendstilsenteret)', 'Museum in a former 1907 pharmacy documenting the city’s rebuild in Art Nouveau style after the 1904 fire.', 'Museum in einer Apotheke von 1907 über den Jugendstil-Wiederaufbau nach dem Stadtbrand von 1904.'],
    ],
    feature: ['Famous Art Nouveau town spread across islands; cruise ships dock within a 5-minute walk of the centre.', 'Berühmte Jugendstil-Stadt auf mehreren Inseln; Kreuzfahrtschiffe legen nur 5 Gehminuten vom Zentrum entfernt an.'],
    tip: ['Walk along Brosundet canal at the harbour to spot historic fishing boats and ornate Art Nouveau facades.', 'Am Brosundet-Kanal entlangspazieren – hier liegen historische Fischerboote direkt vor den verzierten Jugendstil-Fassaden.'],
    shop: ['Kongens gate & Apotekergata', 'Pedestrian shopping streets with Norwegian knitwear, ceramics and bakery cafés.', 'Fußgängerzonen mit norwegischer Strickmode, Keramik und gemütlichen Bäckerei-Cafés.'],
  },
  {
    slug: 'olden', name: 'Olden', cc: 'NO', locode: 'NOOLD', region: 'norwegian-fjords', tz: 'Europe/Oslo', cur: 'NOK',
    terminals: ['Olden Cruise Pier (Nordfjord)'],
    sights: [
      ['Briksdalsbreen Glacier (Jostedalsbreen)', 'Iconic glacier arm reached via the scenic Oldedalen valley plus a 45-minute walk or Troll Car ride.', 'Bekannter Gletscherarm im Jostedalsbreen-Nationalpark, erreichbar durch das Oldedalen plus 45 Min. Fußweg oder Troll-Car.'],
      ['Loen Skylift (Mount Hoven)', 'Steep cable car in neighbouring Loen ascending 1,011 m in five minutes with sweeping views over the Nordfjord.', 'Steile Pendelbahn im Nachbarort Loen – in 5 Minuten auf 1.011 m Höhe mit gewaltigem Blick über den Nordfjord.'],
    ],
    feature: ['Peaceful Nordfjord village surrounded by turquoise glacial lakes and steep peaks; shuttles depart directly from the pier.', 'Ruhiges Nordfjord-Dorf umgeben von türkisfarbenen Gletscherseen und steilen Gipfeln; Shuttlebusse fahren direkt am Pier ab.'],
    tip: ['Take the local glacier bus early in the morning before the main tour coaches arrive at Briksdalsbreen.', 'Den lokalen Gletscherbus früh morgens nehmen, bevor die großen Ausflugsgruppen am Briksdalsbreen eintreffen.'],
    shop: ['Olden Pier Shops & Local Wool Outlet', 'Traditional Dale of Norway knitwear, outdoor jackets and souvenirs right by the terminal.', 'Traditionelle Dale-of-Norway-Pullover, Outdoor-Jacken und Souvenirs direkt am Anleger.'],
  },
  {
    slug: 'eidfjord', name: 'Eidfjord', cc: 'NO', locode: 'NOEID', region: 'norwegian-fjords', tz: 'Europe/Oslo', cur: 'NOK',
    terminals: ['Eidfjord Cruise Pier (Hardangerfjord)'],
    sights: [
      ['Vøringsfossen Waterfall', 'Norway’s most famous waterfall with a 182 m drop and a dramatic stepped viewing bridge across the gorge.', 'Norwegens berühmtester Wasserfall (182 m Fallhöhe) mit spektakulärer Treppenbrücke über die Måbødalen-Schlucht.'],
      ['Norwegian Nature Centre Hardanger', 'Interactive exhibition and panoramic cinema about the Hardangervidda mountain plateau in nearby Øvre Eidfjord.', 'Interaktive Ausstellung und Panoramakino rund um die Hardangervidda-Hochebene im nahen Øvre Eidfjord.'],
    ],
    feature: ['Small village at the eastern end of the Hardangerfjord; ships dock right at the promenade with views of snow-capped peaks.', 'Kleines Dorf am Ende des Hardangerfjords; Schiffe liegen direkt an der Promenade mit Blick auf schneebedeckte Gipfel.'],
    tip: ['Walk up to the historic Eidfjord Old Church (around 1309) and follow the riverside trail toward Eidfjordvatnet.', 'Zur mittelalterlichen Alten Kirche von Eidfjord (um 1309) spazieren und dem Flussweg Richtung Eidfjordvatnet folgen.'],
    shop: ['Eidfjord Pier Crafts & Local Bakery', 'Regional Hardanger cider specialties, knitwear and Norwegian cinnamon buns near the quay.', 'Regionale Hardanger-Spezialitäten, Strickwaren und frische Zimtschnecken direkt am Kai.'],
  },
  {
    slug: 'haugesund', name: 'Haugesund', cc: 'NO', locode: 'NOHAU', region: 'norwegian-fjords', tz: 'Europe/Oslo', cur: 'NOK',
    terminals: ['Garpaskjær Cruise Pier'],
    sights: [
      ['Avaldsnes Viking Farm (Nordvegen)', 'Historic seat of Norway’s first Viking kings on Karmøy island with reconstructed Viking longhouses.', 'Historischer Königssitz der ersten norwegischen Wikingerkönige auf der Insel Karmøy mit rekonstruiertem Wikingerdorf.'],
      ['Haraldshaugen & Åkrafjorden (Langfoss)', 'National monument to King Harald Fairhair by the coast, plus fjord excursions to the 612 m Langfoss waterfall.', 'Nationaldenkmal für König Harald Schönhaar an der Küste sowie Ausflüge zum 612 m hohen Wasserfall Langfoss am Åkrafjord.'],
    ],
    feature: ['Birthplace of Norway’s Viking kings; port shuttle connects Garpaskjær pier to the town centre in minutes.', 'Wiege der norwegischen Wikingerkönige; ein Hafen-Shuttle verbindet den Garpaskjær-Kai in wenigen Minuten mit dem Zentrum.'],
    tip: ['Take a side trip to Skudeneshavn on southern Karmøy – one of Norway’s best-preserved white wooden sailing towns.', 'Abstecher nach Skudeneshavn im Süden von Karmøy – eine der besterhaltenen weißen Holzhaus-Seglerstädte Norwegens.'],
    shop: ['Haraldsgata Pedestrian Street', 'Norway’s longest pedestrian street with Scandinavian fashion, cafés and harbour promenade dining.', 'Norwegens längste Fußgängerzone mit skandinavischer Mode, Cafés und Restaurants an der Hafenpromenade.'],
  },
  {
    slug: 'nordfjordeid', name: 'Nordfjordeid', cc: 'NO', locode: 'NONFE', region: 'norwegian-fjords', tz: 'Europe/Oslo', cur: 'NOK',
    terminals: ['Nordfjordeid SeaWalk Cruise Pier (Nordfjord)'],
    sights: [
      ['Sagastad Viking Centre (Myklebust Ship)', 'Full-scale 30-metre reconstruction of Norway’s largest known Viking ship, right beside the cruise pier.', 'Originalgetreuer 30-Meter-Nachbau des größten bekannten Wikingerschiffs Norwegens (Myklebust-Schiff), direkt am Pier.'],
      ['Norwegian Fjord Horse Centre & Eidsgata', 'Home of the iconic Norwegian Fjord horse breed and a charming historic street of wooden buildings.', 'Zentrum der berühmten norwegischen Fjordpferde sowie die historische Holzhaus-Gasse Eidsgata.'],
    ],
    feature: ['Modern SeaWalk pier on the Nordfjord within walking distance of the village and the Sagastad Viking museum.', 'Moderner SeaWalk-Anleger am Nordfjord in direkter Laufweite zum Ort und zum Wikingermuseum Sagastad.'],
    tip: ['Combine Sagastad with a relaxed walk along Eidsgata and a stop at a local bakery for skillingsboller.', 'Sagastad mit einem entspannten Spaziergang durch die Eidsgata und frischen Skillingsboller (Zimtschnecken) verbinden.'],
    shop: ['Eidsgata Historic Wooden Street', 'Small family-run shops, galleries and Norwegian crafts in colourful 19th-century wooden houses.', 'Kleine familiengeführte Läden, Galerien und norwegisches Kunsthandwerk in bunten Holzhäusern des 19. Jh.'],
  },
  {
    slug: 'molde', name: 'Molde', cc: 'NO', locode: 'NOMOL', region: 'norwegian-fjords', tz: 'Europe/Oslo', cur: 'NOK',
    terminals: ['Storkaia Cruise Pier (Romsdalsfjord)'],
    sights: [
      ['Atlantic Ocean Road (Atlanterhavsveien)', 'Famous coastal highway leaping across eight bridges over islets and skerries, about 1 hour north of Molde.', 'Berühmte Atlantikstraße über acht Brücken von Insel zu Insel im offenen Meer, rund 1 Stunde nördlich von Molde.'],
      ['Varden Viewpoint (Molde Panorama)', '407 m hilltop viewpoint overlooking the Romsdalsfjord and the famous panorama of 222 mountain peaks.', 'Aussichtspunkt auf 407 m Höhe über dem Romsdalsfjord mit dem berühmten Molde-Panorama auf 222 Berggipfel.'],
    ],
    feature: ['Known as the “Town of Roses” on the Romsdalsfjord; starting point for Atlantic Ocean Road and Trollstigen tours.', 'Bekannt als „Stadt der Rosen“ am Romsdalsfjord; Ausgangspunkt für Touren zur Atlantikstraße und zum Trollstigen.'],
    tip: ['Visit the Romsdal Museum (one of Norway’s largest open-air folk museums), about a 15-minute walk from the pier.', 'Das Romsdalsmuseum (eines der größten Freilichtmuseen Norwegens) liegt nur etwa 15 Gehminuten vom Anleger entfernt.'],
    shop: ['Storgata & Roseby Shopping', 'Central promenade shops, Norwegian outdoor brands and cafés facing the Romsdalsfjord.', 'Geschäfte in der Storgata, norwegische Outdoor-Marken und Cafés direkt am Romsdalsfjord.'],
  },
  ...AIDA_RAW_PORTS,
];

const FLEET: Array<{ ship: string; line: string }> = [
  { ship: 'AIDAcosma', line: 'AIDA Cruises' },
  { ship: 'AIDAnova', line: 'AIDA Cruises' },
  { ship: 'AIDAprima', line: 'AIDA Cruises' },
  { ship: 'AIDAperla', line: 'AIDA Cruises' },
  { ship: 'AIDAbella', line: 'AIDA Cruises' },
  { ship: 'AIDAluna', line: 'AIDA Cruises' },
  { ship: 'AIDAdiva', line: 'AIDA Cruises' },
  { ship: 'AIDAsol', line: 'AIDA Cruises' },
  { ship: 'AIDAblu', line: 'AIDA Cruises' },
  { ship: 'AIDAstella', line: 'AIDA Cruises' },
  { ship: 'AIDAmar', line: 'AIDA Cruises' },
  { ship: 'Mein Schiff 6', line: 'TUI Cruises' },
  { ship: 'MSC World Europa', line: 'MSC Cruises' },
  { ship: 'Costa Smeralda', line: 'Costa Cruises' },
  { ship: 'Symphony of the Seas', line: 'Royal Caribbean' },
  { ship: 'Norwegian Epic', line: 'Norwegian Cruise Line' },
  { ship: 'Celebrity Edge', line: 'Celebrity Cruises' },
  { ship: 'Queen Mary 2', line: 'Cunard' },
];

const ETAS = ['06:00', '07:00', '08:00', '09:00', '07:30'];
const ETDS = ['16:00', '17:00', '18:00', '19:00', '17:30'];

function isoDay(base: Date, offset: number): string {
  const d = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate() + offset));
  return d.toISOString().slice(0, 10);
}

/** Wählt deterministisch einen realistischen nächsten Zielhafen in derselben Region (ohne den aktuellen Hafen). */
function pickNextPort(
  region: RegionKey | undefined,
  currentSlug: string | undefined,
  seed: number,
): { nextPort?: string; nextPortSlug?: string } {
  const sameRegion = region
    ? RAW.filter((p) => p.region === region && p.slug !== currentSlug)
    : [];
  const pool = sameRegion.length > 0 ? sameRegion : RAW.filter((p) => p.slug !== currentSlug);
  if (pool.length === 0) return {};
  const target = pool[Math.abs(seed) % pool.length];
  return { nextPort: target.name, nextPortSlug: target.slug };
}

/** Deterministische Beta-Platzhalter für Liegezeiten (isSample = true). */
export function buildSampleCalls(
  portIndex: number,
  terminals: string[],
  now: Date,
  region?: RegionKey,
  currentSlug?: string,
): PortCall[] {
  const calls: PortCall[] = [];
  for (let day = 0; day < 7; day++) {
    if ((day + portIndex) % 3 === 2) continue;
    const fleet = FLEET[(portIndex * 3 + day * 5) % FLEET.length];
    const next = pickNextPort(region, currentSlug, portIndex * 7 + day * 3 + 1);
    calls.push({
      ship: fleet.ship,
      line: fleet.line,
      terminal: terminals[(portIndex + day) % terminals.length],
      date: isoDay(now, day),
      eta: ETAS[(portIndex + day) % ETAS.length],
      etd: ETDS[(portIndex * 2 + day) % ETDS.length],
      ...next,
      isSample: true,
    });
  }
  return calls;
}

export function mapsSearchUri(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Platzhalter ohne Text – die Seite zeigt einen lokalisierten Beispiel-Hinweis (keine echten Bewertungen). */
export function buildSampleReviews(portName: string): GoogleReview[] {
  const ratings = [5, 5, 4.8, 4.6, 4.5];
  return ratings.map((rating, i) => ({
    rank: i + 1,
    author: '',
    rating,
    text: {},
    mapsUri: mapsSearchUri(`${portName} cruise terminal`),
    isSample: true,
  }));
}

const SAMPLE_EXCURSIONS: Array<{ topic: Topic; provider: Excursion['provider']; durationMin: number; rating: number; reviewCount: number; priceFrom: number }> = [
  { topic: 'city', provider: 'getyourguide', durationMin: 240, rating: 4.6, reviewCount: 1200, priceFrom: 45 },
  { topic: 'food', provider: 'viator', durationMin: 180, rating: 4.7, reviewCount: 860, priceFrom: 69 },
  { topic: 'panorama', provider: 'getyourguide', durationMin: 120, rating: 4.5, reviewCount: 540, priceFrom: 35 },
];

export function buildSampleExcursions(slug: string): Excursion[] {
  return SAMPLE_EXCURSIONS.map((e, i) => ({
    id: `${slug}-sample-${i + 1}`,
    provider: e.provider,
    topic: e.topic,
    durationMin: e.durationMin,
    rating: e.rating,
    reviewCount: e.reviewCount,
    priceFrom: e.priceFrom,
    currency: 'EUR',
    // Keine unbelegte Garantie-Behauptung bei Platzhalter-Karten
    guarantee: false,
    isSample: true,
  }));
}

function place([name, en, de]: RawPlace): Place {
  return { name, text: { en, de } };
}

/** Baut die Seed-Häfen. `now` bestimmt die Beispiel-Liegezeiten und Zeitstempel. */
export function buildSeedPorts(now: Date = new Date()): Port[] {
  return RAW.map((r, index) => {
    const baseGuide = PORT_GUIDES[r.slug];
    const practical = PRACTICAL_INFO[r.slug];
    const pois = PORT_POIS[r.slug];
    if (!baseGuide || !practical || !pois || baseGuide.sights.length !== r.sights.length) {
      throw new Error(`Port-Guide, Practical-Info oder POIs für "${r.slug}" fehlen oder passen nicht`);
    }
    const guide = { ...baseGuide, ...practical, pois };
    return {
    guide,
    slug: r.slug,
    name: r.name,
    cc: r.cc,
    locode: r.locode,
    region: r.region,
    tz: r.tz,
    currency: r.cur,
    terminals: r.terminals,
    sights: r.sights.map(place),
    features: [{ en: r.feature[0], de: r.feature[1] }],
    tips: [{ en: r.tip[0], de: r.tip[1] }],
    shops: [place(r.shop)],
    calls: buildSampleCalls(index, r.terminals, now, r.region, r.slug),
    reviews: buildSampleReviews(r.name),
    excursions: buildSampleExcursions(r.slug),
    mapsUri: mapsSearchUri(`${r.name} cruise terminal`),
    updatedAt: now.toISOString(),
    isSeed: true,
    };
  });
}

export const SEED_PORT_COUNT = RAW.length;
