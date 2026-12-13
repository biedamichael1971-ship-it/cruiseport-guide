import { PORT_GUIDES } from './portGuide';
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
];

const FLEET: Array<{ ship: string; line: string }> = [
  { ship: 'MSC World Europa', line: 'MSC Cruises' },
  { ship: 'AIDAnova', line: 'AIDA Cruises' },
  { ship: 'Mein Schiff 6', line: 'TUI Cruises' },
  { ship: 'Costa Smeralda', line: 'Costa Cruises' },
  { ship: 'Symphony of the Seas', line: 'Royal Caribbean' },
  { ship: 'Norwegian Epic', line: 'Norwegian Cruise Line' },
  { ship: 'Celebrity Edge', line: 'Celebrity Cruises' },
  { ship: 'Queen Mary 2', line: 'Cunard' },
  { ship: 'Carnival Celebration', line: 'Carnival Cruise Line' },
  { ship: 'Disney Wish', line: 'Disney Cruise Line' },
  { ship: 'Viking Star', line: 'Viking' },
  { ship: 'Britannia', line: 'P&O Cruises' },
];

const ETAS = ['06:00', '07:00', '08:00', '09:00', '07:30'];
const ETDS = ['16:00', '17:00', '18:00', '19:00', '17:30'];

function isoDay(base: Date, offset: number): string {
  const d = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth(), base.getUTCDate() + offset));
  return d.toISOString().slice(0, 10);
}

/** Deterministische Beta-Platzhalter für Liegezeiten (isSample = true). */
export function buildSampleCalls(portIndex: number, terminals: string[], now: Date): PortCall[] {
  const calls: PortCall[] = [];
  for (let day = 0; day < 7; day++) {
    if ((day + portIndex) % 3 === 2) continue;
    const fleet = FLEET[(portIndex * 3 + day * 5) % FLEET.length];
    calls.push({
      ship: fleet.ship,
      line: fleet.line,
      terminal: terminals[(portIndex + day) % terminals.length],
      date: isoDay(now, day),
      eta: ETAS[(portIndex + day) % ETAS.length],
      etd: ETDS[(portIndex * 2 + day) % ETDS.length],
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
    if (!baseGuide || !practical || baseGuide.sights.length !== r.sights.length) {
      throw new Error(`Port-Guide oder Practical-Info für "${r.slug}" fehlt oder passt nicht`);
    }
    const guide = { ...baseGuide, ...practical };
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
    calls: buildSampleCalls(index, r.terminals, now),
    reviews: buildSampleReviews(r.name),
    excursions: buildSampleExcursions(r.slug),
    mapsUri: mapsSearchUri(`${r.name} cruise terminal`),
    updatedAt: now.toISOString(),
    isSeed: true,
    };
  });
}

export const SEED_PORT_COUNT = RAW.length;
