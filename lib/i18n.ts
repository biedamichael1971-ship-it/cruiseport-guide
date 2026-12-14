import type { Lang, Mode, PoiCategory, RegionKey, Topic } from './types';

export interface Dict {
  tagline: string;
  bannerShort: string;
  disclaimerTitle: string;
  disclaimer: string;
  navHome: string;
  navImprint: string;
  navPrivacy: string;
  languageLabel: string;
  heroTitle: string;
  heroSub: string;
  searchLabel: string;
  searchPlaceholder: string;
  noResults: string;
  portsCount: (n: number) => string;
  allRegions: string;
  nextShips: string;
  country: string;
  locode: string;
  currency: string;
  timezone: string;
  terminals: string;
  updated: string;
  quickFacts: string;
  aiTitle: string;
  aiText: (p: { name: string; country: string; locode: string; terminals: number; ships: string[] }) => string;
  berthsTitle: string;
  ship: string;
  line: string;
  terminal: string;
  date: string;
  eta: string;
  etd: string;
  nextPort: string;
  noCalls: string;
  excTitle: string;
  excIntro: string;
  duration: string;
  rating: string;
  from: string;
  guarantee: string;
  book: string;
  seeAllGyg: (port: string) => string;
  seeAllViator: (port: string) => string;
  indicativePrice: string;
  sightsTitle: string;
  featuresTitle: string;
  shopsTitle: string;
  tipsTitle: string;
  reviewsTitle: string;
  poweredBy: string;
  openMaps: string;
  openMapsPort: string;
  sampleNote: string;
  sampleReviewNote: string;
  cookieText: string;
  cookieOk: string;
  cookieMore: string;
  legalNote: string;
  footerAffiliate: string;
  hoursUnit: string;
  minutesUnit: string;
  regions: Record<RegionKey, string>;
  excursionTitle: (topic: Topic, port: string) => string;
  sampleReviewText: string[];
  reviewAuthor: string;
  skipToContent: string;
  mapTitle: string;
  mapNote: string;
  mapTerminal: string;
  mapOverviewBtn: string;
  mapLiveBtn: string;
  mapLiveConsent: string;
  mapCenterAll: string;
  mapAirDistance: string;
  mapClickHint: string;
  mapFilterAll: string;
  poiSectionTitle: string;
  poiSectionNote: string;
  poiHoursLabel: string;
  poiCategories: Record<PoiCategory, string>;
  routeWalk: string;
  routeTransit: string;
  routeTaxi: string;
  transportTitle: string;
  transportNote: string;
  modes: Record<Mode, string>;
  lineLabel: string;
  stopLabel: string;
  freeLabel: string;
  approxPrice: string;
  historyTitle: string;
  historyLabel: string;
  rulesLabel: string;
  emergencyLabel: string;
  cruiseTitle: string;
  cruiseIntro: string;
  cruiseBadge: string;
  cruiseCta: string;
  cruiseCallsHere: string;
  anchorNavLabel: string;
  navBerths: string;
  navExcursions: string;
  navPortInfo: string;
  navMap: string;
  navDiscover: string;
  navHistory: string;
  navReviews: string;
  navCruises: string;
  navCustomerTips: string;
  navAdmin: string;
  customerTipsTitle: string;
  customerTipsIntro: string;
  customerTipsEmpty: string;
  customerTipsSlots: (used: number, max: number) => string;
  customerTipsFullNote: string;
  customerTipsFormTitle: string;
  customerTipsNameLabel: string;
  customerTipsNamePlaceholder: string;
  customerTipsTextLabel: string;
  customerTipsTextPlaceholder: string;
  customerTipsSubmit: string;
  customerTipsSubmitting: string;
  customerTipsNoLoginNote: string;
  customerTipsSuccess: string;
  customerTipsErrorValidation: string;
  customerTipsErrorGeneric: string;
  customerTipsSetupNote: string;
  customerTipsLoading: string;
  portInfoTitle: string;
  centerDistLabel: string;
  transferLabel: string;
  bestTimeLabel: string;
  languageInfoLabel: string;
  entryLabel: string;
  luggageLabel: string;
  accessibilityLabel: string;
  faqTitle: string;
  faqCenterQ: (port: string) => string;
  faqTerminalsQ: (port: string) => string;
  faqLinesQ: (port: string) => string;
  faqEntryQ: string;
  faqAccessQ: string;
  faqNoLines: string;
}

const de: Dict = {
  anchorNavLabel: 'Schnellzugriff auf dieser Seite',
  navBerths: 'Liegezeiten',
  navExcursions: 'Ausflüge',
  navPortInfo: 'Hafen-Infos & FAQ',
  navMap: 'Stadtplan & Anreise',
  navDiscover: 'Highlights & Tipps',
  navHistory: 'Geschichte & Regeln',
  navReviews: 'Bewertungen',
  navCruises: 'Reedereien',
  navCustomerTips: 'Kunden-Tipps',
  navAdmin: 'Admin',
  customerTipsTitle: 'Kunden-Tipps zu diesem Hafen',
  customerTipsIntro:
    'Teilen Sie Ihre eigenen Erfahrungen und Geheimtipps direkt mit anderen Kreuzfahrt-Gästen – ganz ohne Anmeldung.',
  customerTipsEmpty: 'Noch keine freigegebenen Kunden-Tipps für diesen Hafen. Schreiben Sie den ersten Tipp!',
  customerTipsSlots: (used, max) => `${used} / ${max} Tipps veröffentlicht`,
  customerTipsFullNote:
    'Aktuell sind bereits 3 von 3 Tipp-Plätzen für diesen Hafen belegt. Sie können dennoch einen Tipp einreichen – der Webadmin kann ihn nach Prüfung im Austausch freigeben.',
  customerTipsFormTitle: 'Eigenen Hafen-Tipp einreichen',
  customerTipsNameLabel: 'Ihr Name oder Vorname',
  customerTipsNamePlaceholder: 'z. B. Sabine M.',
  customerTipsTextLabel: 'Ihr Tipp zum Hafen (10–600 Zeichen)',
  customerTipsTextPlaceholder: 'z. B. Beste Uhrzeit für den Ausflug, ruhiger Aussichtspunkt, Café-Empfehlung …',
  customerTipsSubmit: 'Tipp unverbindlich absenden',
  customerTipsSubmitting: 'Wird übermittelt …',
  customerTipsNoLoginNote:
    'Ohne Anmeldung. Ihr Tipp wird vor der Veröffentlichung vom Webadmin geprüft und freigegeben (max. 3 Tipps je Hafen).',
  customerTipsSuccess:
    'Vielen Dank für Ihren Tipp! Er wurde gespeichert und erscheint auf dieser Seite, sobald der Webadmin ihn freigegeben hat.',
  customerTipsErrorValidation: 'Bitte geben Sie einen Namen (mind. 2 Zeichen) und einen Tipp (10–600 Zeichen) ein.',
  customerTipsErrorGeneric: 'Der Tipp konnte aktuell nicht übermittelt werden. Bitte versuchen Sie es später erneut.',
  customerTipsSetupNote:
    'Die Kunden-Tipps-Funktion wird gerade vom Webadmin aktiviert. Schauen Sie in Kürze wieder vorbei!',
  customerTipsLoading: 'Kunden-Tipps werden geladen …',
  portInfoTitle: 'Hafen-Infos, Transfer & Wissenswertes',
  centerDistLabel: 'Entfernung zum Zentrum',
  transferLabel: 'Transfer & Shuttle',
  bestTimeLabel: 'Beste Reisezeit & Klima',
  languageInfoLabel: 'Sprache vor Ort',
  entryLabel: 'Einreise & Ausweis',
  luggageLabel: 'Gepäckaufbewahrung',
  accessibilityLabel: 'Barrierefreiheit',
  faqTitle: 'Häufige Fragen zum Kreuzfahrthafen (FAQ)',
  faqCenterQ: (p) => `Wie komme ich vom Kreuzfahrtterminal ins Zentrum von ${p}?`,
  faqTerminalsQ: (p) => `Welche Terminals gibt es in ${p}?`,
  faqLinesQ: (p) => `Welche Reedereien laufen ${p} an?`,
  faqEntryQ: 'Was gilt für Einreise, Währung & Sprache?',
  faqAccessQ: 'Wie sieht es mit Gepäckaufbewahrung & Barrierefreiheit aus?',
  faqNoLines: 'Aktuell sind Beispiel-/Saisonanläufe in der Liegezeiten-Tabelle oben aufgeführt.',
  mapTitle: 'Stadtplan & Google-Maps-Routing',
  mapNote: 'Interaktive Straßen- & Fjordkarte (OpenStreetMap) mit Kreuzfahrtterminal, Sehenswürdigkeiten, lokalen Märkten (inkl. Öffnungszeiten), Seilbahnen, Fähren und näheren Ausflugszielen.',
  mapTerminal: 'Kreuzfahrtterminal',
  mapOverviewBtn: 'Hafen-Übersichtskarte',
  mapLiveBtn: 'Interaktive Straßen- & Fjordkarte (OpenStreetMap)',
  mapLiveConsent: 'Erst beim Klick auf die interaktive Karte werden Kartendaten von OpenStreetMap geladen.',
  mapCenterAll: 'Alle Punkte zeigen',
  mapAirDistance: 'Luftlinie ab Terminal',
  mapClickHint: 'Klicken Sie auf einen Marker oder Button für Details, Öffnungszeiten & Google-Maps-Routing',
  mapFilterAll: 'Alle anzeigen',
  poiSectionTitle: 'Lokale Märkte (mit Öffnungszeiten), Seilbahnen, Fähren & nähere Ausflugsziele',
  poiSectionNote: 'Unverbindliche Richtwerte zu Öffnungs- und Betriebszeiten – saisonale oder feiertagsbedingte Abweichungen sind jederzeit möglich.',
  poiHoursLabel: 'Öffnungs-/Betriebszeiten',
  poiCategories: {
    market: 'Lokaler Markt',
    cable: 'Seilbahn / Lift',
    ferry: 'Fähre / Boot',
    excursion: 'Ausflugsziel',
  },
  routeWalk: 'Zu Fuß (Maps)',
  routeTransit: 'ÖPNV (Maps)',
  routeTaxi: 'Taxi / Auto (Maps)',
  transportTitle: 'Anreise zu den Sehenswürdigkeiten (ÖPNV, Taxi & Preise)',
  transportNote: 'Alle Linien, Haltestellen, Fahrzeiten und Durchschnittspreise sind unverbindliche Richtwerte in Hafenwährung – Tarife können sich jederzeit ändern.',
  modes: {
    walk: 'Zu Fuß',
    metro: 'U-Bahn / Metro',
    train: 'S-Bahn / Zug',
    tram: 'Tram / Straßenbahn',
    bus: 'Bus',
    ferry: 'Fähre / Boot',
    lift: 'Aufzug / Lift',
    cable: 'Seilbahn',
    taxi: 'Taxi',
  },
  lineLabel: 'Linie',
  stopLabel: 'Haltestelle',
  freeLabel: 'kostenlos',
  approxPrice: 'ca.',
  historyTitle: 'Geschichtliches & Zusatzinfos zum Hafen',
  historyLabel: 'Geschichtlicher Hintergrund',
  rulesLabel: 'Verhaltensregeln & Hinweise vor Ort',
  emergencyLabel: 'Lokaler Notruf',
  cruiseTitle: 'Kreuzfahrt-Anbieter & Reedereien (unverbindliche Affiliate-Werbung)',
  cruiseIntro: 'Anzeige / Partnerlinks: Bei Buchungen über diese Links erhalten wir ggf. eine Provision ohne Mehrkosten für Sie.',
  cruiseBadge: 'Anzeige / Affiliate',
  cruiseCta: 'Kreuzfahrten ansehen',
  cruiseCallsHere: 'Läuft diesen Hafen an',
  tagline: 'Liegezeiten, Ausflüge & Insider-Tipps für Kreuzfahrthäfen weltweit',
  bannerShort: 'Unverbindliches Angebot – alle Angaben ohne Gewähr, Änderungen jederzeit möglich.',
  disclaimerTitle: 'Unverbindliches Informations- und Vermittlungsangebot',
  disclaimer:
    'Alle Angaben zu Kreuzfahrthäfen, Liegeplätzen, Terminals, Ankunfts- und Abfahrtszeiten (ETA/ETD), Sehenswürdigkeiten, lokalen Geschäften sowie Ausflügen dienen ausschließlich der unverbindlichen Vorab-Information. Routen, Liegeplätze, Zeiten, Orte und Konditionen können sich durch Reedereien, Hafenbehörden, Wetter- oder Sicherheitslagen jederzeit und kurzfristig ändern. Maßgeblich sind ausschließlich die offiziellen Borddurchsagen Ihrer Reederei sowie die Angaben der jeweiligen Veranstalter vor Ort. Bei Ausflügen und Buchungslinks handelt es sich um unverbindliche Affiliate-Vermittlungen zu externen Anbietern.',
  navHome: 'Startseite',
  navImprint: 'Impressum',
  navPrivacy: 'Datenschutzerklärung',
  languageLabel: 'Sprache wählen',
  heroTitle: 'Ihr Kreuzfahrthafen auf einen Blick',
  heroSub: 'Suchen Sie nach Hafen, Region oder Schiffsname – mit Liegezeiten, Ausflügen und Geheimtipps.',
  searchLabel: 'Hafen, Region oder Schiff suchen',
  searchPlaceholder: 'z. B. Barcelona, Karibik, AIDAnova …',
  noResults: 'Keine Treffer. Versuchen Sie einen anderen Suchbegriff.',
  portsCount: (n) => `${n} ${n === 1 ? 'Hafen' : 'Häfen'}`,
  allRegions: 'Alle Regionen',
  nextShips: 'Nächste Schiffe',
  country: 'Land',
  locode: 'UN/LOCODE',
  currency: 'Währung',
  timezone: 'Zeitzone',
  terminals: 'Terminals',
  updated: 'Zuletzt aktualisiert',
  quickFacts: 'Quick Facts',
  aiTitle: 'Kurzantwort',
  aiText: ({ name, country, locode, terminals, ships }) =>
    `${name} (${country}, UN/LOCODE ${locode}) ist ein Kreuzfahrthafen mit ${terminals} ${terminals === 1 ? 'Terminal' : 'Terminals'}.` +
    (ships.length ? ` Als Nächstes angekündigt: ${ships.join(', ')} (unverbindlich).` : ''),
  berthsTitle: 'Liegeplätze & Schiffs-Liegezeiten (unter Vorbehalt)',
  ship: 'Schiff',
  line: 'Reederei',
  terminal: 'Terminal / Pier',
  date: 'Datum',
  eta: 'Ankunft (ETA)',
  etd: 'Abfahrt (ETD)',
  nextPort: 'Nächster Zielhafen',
  noCalls: 'Aktuell liegen keine Anläufe vor.',
  excTitle: 'Vor Ort buchbare Ausflüge (unverbindliche Affiliate-Angebote)',
  excIntro: 'Externe Anbieter – Preise, Verfügbarkeit und Konditionen bestimmt allein der jeweilige Anbieter.',
  duration: 'Dauer',
  rating: 'Bewertung',
  from: 'ab',
  guarantee: 'Pünktlich-zurück-Garantie',
  book: 'Ansehen & buchen',
  seeAllGyg: (p) => `Alle Landausflüge in ${p} bei GetYourGuide ansehen`,
  seeAllViator: (p) => `Alle Landausflüge in ${p} bei Viator ansehen`,
  indicativePrice: 'Richtpreis',
  sightsTitle: 'Sehenswürdigkeiten',
  featuresTitle: 'Besonderheiten',
  shopsTitle: 'Neue & beliebte Geschäfte',
  tipsTitle: 'Geheimtipps',
  reviewsTitle: 'Top 5 Google-Bewertungen',
  poweredBy: 'Powered by Google',
  openMaps: 'Auf Google Maps ansehen',
  openMapsPort: 'Hafen auf Google Maps öffnen',
  sampleNote: 'Beta-Beispieldaten – werden durch Live-Daten ersetzt.',
  sampleReviewNote:
    'Beispiel-Platzhalter (keine echten Google-Bewertungen). Live-Bewertungen erscheinen nach dem nächsten 24h-Update.',
  cookieText:
    'Wir verwenden nur technisch notwendige Speicherung (Sprachwahl). Es werden keine Tracking-Cookies ohne Ihre Einwilligung gesetzt.',
  cookieOk: 'Verstanden',
  cookieMore: 'Mehr erfahren',
  legalNote: 'Rechtsverbindlich ist die deutsche Fassung.',
  footerAffiliate:
    'Wir erhalten bei Buchungen über Partnerlinks ggf. eine Provision. Für Sie entstehen keine Mehrkosten.',
  hoursUnit: 'Std.',
  minutesUnit: 'Min.',
  regions: {
    mediterranean: 'Mittelmeer & Südeuropa',
    'canary-islands': 'Kanaren & Madeira',
    'northern-europe': 'Nordeuropa',
    'norwegian-fjords': 'Norwegische Fjorde',
    'north-america': 'Nordamerika',
    caribbean: 'Karibik & Florida',
    'asia-pacific': 'Asien & Pazifik',
    'middle-east': 'Naher Osten',
  },
  excursionTitle: (t, p) =>
    ({
      shore: `${p}: Landausflug ab Kreuzfahrthafen`,
      city: `${p}: Stadtrundfahrt mit Highlights`,
      food: `${p}: Kulinarische Genuss-Tour`,
      panorama: `${p}: Panorama-Bootstour`,
    })[t],
  sampleReviewText: [
    'Platzhalter für eine Rezension (Beispieltext).',
    'Platzhalter für eine Rezension (Beispieltext).',
    'Platzhalter für eine Rezension (Beispieltext).',
    'Platzhalter für eine Rezension (Beispieltext).',
    'Platzhalter für eine Rezension (Beispieltext).',
  ],
  reviewAuthor: 'Google-Nutzer',
  skipToContent: 'Zum Inhalt springen',
};

const en: Dict = {
  anchorNavLabel: 'Quick jump on this page',
  navBerths: 'Berths',
  navExcursions: 'Excursions',
  navPortInfo: 'Port info & FAQ',
  navMap: 'Map & Transit',
  navDiscover: 'Highlights & Tips',
  navHistory: 'History & Rules',
  navReviews: 'Reviews',
  navCruises: 'Cruise lines',
  navCustomerTips: 'Traveller tips',
  navAdmin: 'Admin',
  customerTipsTitle: 'Traveller tips for this port',
  customerTipsIntro:
    'Share your own port experiences and insider tips directly with fellow cruise guests – no sign-up required.',
  customerTipsEmpty: 'No published traveller tips for this port yet. Be the first to share a tip!',
  customerTipsSlots: (used, max) => `${used} / ${max} tips published`,
  customerTipsFullNote:
    'All 3 of 3 published tip slots for this port are currently filled. You can still submit a tip – the web admin can review and publish it in place of an older one.',
  customerTipsFormTitle: 'Submit your port tip',
  customerTipsNameLabel: 'Your name or first name',
  customerTipsNamePlaceholder: 'e.g. Sarah M.',
  customerTipsTextLabel: 'Your tip for this port (10–600 characters)',
  customerTipsTextPlaceholder: 'e.g. Best time for the excursion, quiet viewpoint, café recommendation …',
  customerTipsSubmit: 'Submit tip',
  customerTipsSubmitting: 'Submitting …',
  customerTipsNoLoginNote:
    'No login required. Your tip will be reviewed and approved by the web admin before publication (max. 3 tips per port).',
  customerTipsSuccess:
    'Thank you for your tip! It has been saved and will appear on this page once approved by the web admin.',
  customerTipsErrorValidation: 'Please enter your name (at least 2 characters) and a tip (10–600 characters).',
  customerTipsErrorGeneric: 'Your tip could not be submitted right now. Please try again later.',
  customerTipsSetupNote:
    'The traveller tips feature is currently being activated by the web admin. Please check back soon!',
  customerTipsLoading: 'Loading traveller tips …',
  portInfoTitle: 'Port info, transfer & practical facts',
  centerDistLabel: 'Distance to city centre',
  transferLabel: 'Transfer & shuttle',
  bestTimeLabel: 'Best time & climate',
  languageInfoLabel: 'Local language',
  entryLabel: 'Entry & passport',
  luggageLabel: 'Luggage storage',
  accessibilityLabel: 'Accessibility',
  faqTitle: 'Frequently asked questions about the cruise port (FAQ)',
  faqCenterQ: (p) => `How do I get from the cruise terminal to ${p} city centre?`,
  faqTerminalsQ: (p) => `Which cruise terminals are in ${p}?`,
  faqLinesQ: (p) => `Which cruise lines call at ${p}?`,
  faqEntryQ: 'What applies to entry requirements, currency & language?',
  faqAccessQ: 'What about luggage storage & accessibility?',
  faqNoLines: 'Current sample or seasonal calls are listed in the berth schedule above.',
  mapTitle: 'City map & Google Maps routing',
  mapNote: 'Interactive street & fjord map (OpenStreetMap) showing the cruise terminal, sights, local markets (with opening hours), cable cars, ferries and nearby excursion spots.',
  mapTerminal: 'Cruise terminal',
  mapOverviewBtn: 'Port overview map',
  mapLiveBtn: 'Interactive street & fjord map (OpenStreetMap)',
  mapLiveConsent: 'External map tiles from OpenStreetMap are only loaded when you click the interactive map button.',
  mapCenterAll: 'Center all markers',
  mapAirDistance: 'Distance from terminal',
  mapClickHint: 'Click any marker or button below for details, opening hours & Google Maps directions',
  mapFilterAll: 'Show all',
  poiSectionTitle: 'Local markets (with opening hours), cable cars, ferries & nearby excursions',
  poiSectionNote: 'Indicative opening and operating hours – seasonal or public-holiday changes may apply at any time.',
  poiHoursLabel: 'Opening / operating hours',
  poiCategories: {
    market: 'Local market',
    cable: 'Cable car / lift',
    ferry: 'Ferry / boat',
    excursion: 'Nearby excursion',
  },
  routeWalk: 'Walk (Maps)',
  routeTransit: 'Transit (Maps)',
  routeTaxi: 'Taxi / Car (Maps)',
  transportTitle: 'Getting to the sights (transit, taxi & average prices)',
  transportNote: 'All lines, stops, travel times and average prices are non-binding estimates in local currency – fares may change at any time.',
  modes: {
    walk: 'Walk',
    metro: 'Metro / Subway',
    train: 'Train / S-Bahn',
    tram: 'Tram',
    bus: 'Bus',
    ferry: 'Ferry / Boat',
    lift: 'Lift / Elevator',
    cable: 'Cable car',
    taxi: 'Taxi',
  },
  lineLabel: 'Line',
  stopLabel: 'Stop',
  freeLabel: 'free',
  approxPrice: 'approx.',
  historyTitle: 'History & extra port information',
  historyLabel: 'Historical background',
  rulesLabel: 'Local etiquette & rules',
  emergencyLabel: 'Local emergency number',
  cruiseTitle: 'Cruise lines & offers (non-binding affiliate advertising)',
  cruiseIntro: 'Ad / partner links: We may receive a commission for bookings made via these links at no extra cost to you.',
  cruiseBadge: 'Ad / Affiliate',
  cruiseCta: 'View cruises',
  cruiseCallsHere: 'Calls at this port',
  tagline: 'Berth schedules, excursions & insider tips for cruise ports worldwide',
  bannerShort: 'Non-binding offer – all information without guarantee and subject to change at any time.',
  disclaimerTitle: 'Non-binding information and referral service',
  disclaimer:
    'All information on cruise ports, berths, terminals, arrival and departure times (ETA/ETD), attractions, local shops and excursions is provided for non-binding preliminary information only. Routes, berths, times, locations and conditions may change at any time and at short notice due to cruise lines, port authorities, weather or security situations. Only the official announcements on board from your cruise line and the information from the respective local operators are authoritative. Excursions and booking links are non-binding affiliate referrals to external providers.',
  navHome: 'Home',
  navImprint: 'Legal notice',
  navPrivacy: 'Privacy policy',
  languageLabel: 'Choose language',
  heroTitle: 'Your cruise port at a glance',
  heroSub: 'Search by port, region or ship name – with berth times, excursions and insider tips.',
  searchLabel: 'Search port, region or ship',
  searchPlaceholder: 'e.g. Barcelona, Caribbean, AIDAnova …',
  noResults: 'No results. Try a different search term.',
  portsCount: (n) => `${n} ${n === 1 ? 'port' : 'ports'}`,
  allRegions: 'All regions',
  nextShips: 'Next ships',
  country: 'Country',
  locode: 'UN/LOCODE',
  currency: 'Currency',
  timezone: 'Time zone',
  terminals: 'Terminals',
  updated: 'Last updated',
  quickFacts: 'Quick facts',
  aiTitle: 'Quick answer',
  aiText: ({ name, country, locode, terminals, ships }) =>
    `${name} (${country}, UN/LOCODE ${locode}) is a cruise port with ${terminals} ${terminals === 1 ? 'terminal' : 'terminals'}.` +
    (ships.length ? ` Upcoming calls: ${ships.join(', ')} (non-binding).` : ''),
  berthsTitle: 'Berths & ship schedules (subject to change)',
  ship: 'Ship',
  line: 'Cruise line',
  terminal: 'Terminal / pier',
  date: 'Date',
  eta: 'Arrival (ETA)',
  etd: 'Departure (ETD)',
  nextPort: 'Next destination port',
  noCalls: 'No port calls available at the moment.',
  excTitle: 'Excursions bookable on site (non-binding affiliate offers)',
  excIntro: 'External providers – prices, availability and terms are determined solely by the respective provider.',
  duration: 'Duration',
  rating: 'Rating',
  from: 'from',
  guarantee: 'Back-on-time guarantee',
  book: 'View & book',
  seeAllGyg: (p) => `View all shore excursions in ${p} on GetYourGuide`,
  seeAllViator: (p) => `View all shore excursions in ${p} on Viator`,
  indicativePrice: 'indicative price',
  sightsTitle: 'Sights',
  featuresTitle: 'Highlights & specialties',
  shopsTitle: 'New & popular shops',
  tipsTitle: 'Insider tips',
  reviewsTitle: 'Top 5 Google reviews',
  poweredBy: 'Powered by Google',
  openMaps: 'View on Google Maps',
  openMapsPort: 'Open port on Google Maps',
  sampleNote: 'Beta sample data – will be replaced by live data.',
  sampleReviewNote:
    'Sample placeholder (not real Google reviews). Live reviews appear after the next 24h update.',
  cookieText:
    'We only use technically necessary storage (language choice). No tracking cookies are set without your consent.',
  cookieOk: 'Got it',
  cookieMore: 'Learn more',
  legalNote: 'The German version is legally binding.',
  footerAffiliate:
    'We may receive a commission for bookings made through partner links. There is no extra cost to you.',
  hoursUnit: 'h',
  minutesUnit: 'min',
  regions: {
    mediterranean: 'Mediterranean & Southern Europe',
    'canary-islands': 'Canary Islands & Madeira',
    'northern-europe': 'Northern Europe',
    'norwegian-fjords': 'Norwegian Fjords',
    'north-america': 'North America',
    caribbean: 'Caribbean & Florida',
    'asia-pacific': 'Asia & Pacific',
    'middle-east': 'Middle East',
  },
  excursionTitle: (t, p) =>
    ({
      shore: `${p}: shore excursion from the cruise port`,
      city: `${p}: city tour with highlights`,
      food: `${p}: culinary food tour`,
      panorama: `${p}: panoramic boat tour`,
    })[t],
  sampleReviewText: [
    'Placeholder for a review (sample text).',
    'Placeholder for a review (sample text).',
    'Placeholder for a review (sample text).',
    'Placeholder for a review (sample text).',
    'Placeholder for a review (sample text).',
  ],
  reviewAuthor: 'Google user',
  skipToContent: 'Skip to content',
};

const fr: Dict = {
  ...en,
  anchorNavLabel: 'Accès rapide sur cette page',
  navBerths: 'Escales',
  navExcursions: 'Excursions',
  navPortInfo: 'Infos port & FAQ',
  navMap: 'Plan & Accès',
  navDiscover: 'À voir & Conseils',
  navHistory: 'Histoire & Règles',
  navReviews: 'Avis',
  navCruises: 'Compagnies',
  navCustomerTips: 'Conseils voyageurs',
  portInfoTitle: 'Infos pratiques, transfert et FAQ du port',
  centerDistLabel: 'Distance du centre-ville',
  transferLabel: 'Transfert et navette',
  bestTimeLabel: 'Meilleure période et climat',
  languageInfoLabel: 'Langue locale',
  entryLabel: 'Entrée et passeport',
  luggageLabel: 'Consigne à bagages',
  accessibilityLabel: 'Accessibilité',
  faqTitle: 'Questions fréquentes sur le port de croisière (FAQ)',
  faqCenterQ: (p) => `Comment rejoindre le centre-ville depuis le terminal de ${p} ?`,
  faqTerminalsQ: (p) => `Quels sont les terminaux de croisière à ${p} ?`,
  faqLinesQ: (p) => `Quelles compagnies font escale à ${p} ?`,
  faqEntryQ: 'Quelles sont les règles d’entrée, devise et langue ?',
  faqAccessQ: 'Qu’en est-il des consignes à bagages et de l’accessibilité ?',
  faqNoLines: 'Les escales d’exemple ou saisonnières figurent dans le tableau ci-dessus.',
  mapTitle: 'Plan de ville et itinéraires Google Maps',
  mapNote: 'Plan schématique (non à l’échelle). Utilisez les boutons Google Maps pour le guidage en direct.',
  mapTerminal: 'Terminal de croisière',
  routeWalk: 'À pied (Maps)',
  routeTransit: 'Transports (Maps)',
  routeTaxi: 'Taxi / Voiture (Maps)',
  transportTitle: 'Se rendre aux sites touristiques (transports, taxi et prix moyens)',
  transportNote: 'Lignes, arrêts, durées et prix moyens sont indicatifs en devise locale et sans engagement.',
  modes: {
    walk: 'À pied',
    metro: 'Métro',
    train: 'Train / RER',
    tram: 'Tramway',
    bus: 'Bus',
    ferry: 'Ferry / Bateau',
    lift: 'Ascenseur',
    cable: 'Téléphérique',
    taxi: 'Taxi',
  },
  lineLabel: 'Ligne',
  stopLabel: 'Arrêt',
  freeLabel: 'gratuit',
  approxPrice: 'env.',
  historyTitle: 'Histoire et informations pratiques du port',
  historyLabel: 'Contexte historique',
  rulesLabel: 'Règles de conduite et conseils locaux',
  emergencyLabel: 'Numéro d’urgence local',
  cruiseTitle: 'Compagnies de croisière (publicité d’affiliation sans engagement)',
  cruiseIntro: 'Annonce / liens partenaires : nous pouvons percevoir une commission sans frais supplémentaires pour vous.',
  cruiseBadge: 'Annonce / Affiliation',
  cruiseCta: 'Voir les croisières',
  cruiseCallsHere: 'Fait escale dans ce port',
  tagline: 'Horaires d’escale, excursions et bons plans pour les ports de croisière du monde entier',
  bannerShort: 'Offre sans engagement – informations sans garantie, modifiables à tout moment.',
  disclaimerTitle: 'Offre d’information et de mise en relation sans engagement',
  disclaimer:
    'Toutes les informations relatives aux ports de croisière, aux postes à quai, aux terminaux, aux heures d’arrivée et de départ (ETA/ETD), aux sites touristiques, aux commerces locaux et aux excursions sont fournies à titre purement indicatif et sans engagement. Les itinéraires, postes à quai, horaires, lieux et conditions peuvent être modifiés à tout moment et à court terme par les compagnies de croisière, les autorités portuaires, la météo ou la situation sécuritaire. Seules font foi les annonces officielles à bord de votre compagnie ainsi que les informations des organisateurs locaux. Les excursions et liens de réservation sont des mises en relation d’affiliation sans engagement avec des prestataires externes.',
  navHome: 'Accueil',
  navImprint: 'Mentions légales',
  navPrivacy: 'Politique de confidentialité',
  languageLabel: 'Choisir la langue',
  heroTitle: 'Votre port de croisière en un coup d’œil',
  heroSub: 'Recherchez par port, région ou navire – horaires, excursions et bons plans.',
  searchLabel: 'Rechercher un port, une région ou un navire',
  searchPlaceholder: 'p. ex. Barcelone, Caraïbes, AIDAnova …',
  noResults: 'Aucun résultat. Essayez un autre terme.',
  portsCount: (n) => `${n} ${n === 1 ? 'port' : 'ports'}`,
  allRegions: 'Toutes les régions',
  nextShips: 'Prochains navires',
  country: 'Pays',
  currency: 'Devise',
  timezone: 'Fuseau horaire',
  updated: 'Dernière mise à jour',
  quickFacts: 'En bref',
  aiTitle: 'Réponse rapide',
  aiText: ({ name, country, locode, terminals, ships }) =>
    `${name} (${country}, UN/LOCODE ${locode}) est un port de croisière avec ${terminals} ${terminals === 1 ? 'terminal' : 'terminaux'}.` +
    (ships.length ? ` Prochaines escales : ${ships.join(', ')} (sans engagement).` : ''),
  berthsTitle: 'Postes à quai et horaires des navires (sous réserve)',
  ship: 'Navire',
  line: 'Compagnie',
  terminal: 'Terminal / quai',
  eta: 'Arrivée (ETA)',
  etd: 'Départ (ETD)',
  nextPort: 'Prochain port',
  noCalls: 'Aucune escale disponible pour le moment.',
  excTitle: 'Excursions réservables sur place (offres d’affiliation sans engagement)',
  excIntro: 'Prestataires externes – prix, disponibilités et conditions sont fixés uniquement par le prestataire.',
  duration: 'Durée',
  rating: 'Note',
  from: 'dès',
  guarantee: 'Garantie retour à l’heure',
  book: 'Voir et réserver',
  seeAllGyg: (p) => `Voir toutes les excursions à ${p} sur GetYourGuide`,
  seeAllViator: (p) => `Voir toutes les excursions à ${p} sur Viator`,
  indicativePrice: 'prix indicatif',
  sightsTitle: 'À voir',
  featuresTitle: 'Particularités',
  shopsTitle: 'Commerces nouveaux et populaires',
  tipsTitle: 'Bons plans',
  reviewsTitle: 'Top 5 des avis Google',
  openMaps: 'Voir sur Google Maps',
  openMapsPort: 'Ouvrir le port sur Google Maps',
  sampleNote: 'Données d’exemple bêta – remplacées par des données en direct.',
  sampleReviewNote:
    'Exemple fictif (pas de vrais avis Google). Les avis réels apparaîtront après la prochaine mise à jour 24 h.',
  cookieText:
    'Nous n’utilisons que le stockage techniquement nécessaire (choix de la langue). Aucun cookie de suivi sans votre consentement.',
  cookieOk: 'Compris',
  cookieMore: 'En savoir plus',
  legalNote: 'Seule la version allemande fait foi juridiquement.',
  footerAffiliate:
    'Nous pouvons percevoir une commission sur les réservations via les liens partenaires, sans frais supplémentaires pour vous.',
  hoursUnit: 'h',
  minutesUnit: 'min',
  regions: {
    mediterranean: 'Méditerranée et Europe du Sud',
    'canary-islands': 'Îles Canaries et Madère',
    'northern-europe': 'Europe du Nord',
    'norwegian-fjords': 'Fjords norvégiens',
    'north-america': 'Amérique du Nord',
    caribbean: 'Caraïbes et Floride',
    'asia-pacific': 'Asie et Pacifique',
    'middle-east': 'Moyen-Orient',
  },
  excursionTitle: (t, p) =>
    ({
      shore: `${p} : excursion depuis le port de croisière`,
      city: `${p} : visite de la ville et ses incontournables`,
      food: `${p} : tour gastronomique`,
      panorama: `${p} : excursion panoramique en bateau`,
    })[t],
  sampleReviewText: Array(5).fill('Emplacement réservé pour un avis (texte d’exemple).'),
  reviewAuthor: 'Utilisateur Google',
  skipToContent: 'Aller au contenu',
};

const es: Dict = {
  ...en,
  anchorNavLabel: 'Acceso rápido en esta página',
  navBerths: 'Escalas',
  navExcursions: 'Excursiones',
  navPortInfo: 'Info puerto & FAQ',
  navMap: 'Plano & Acceso',
  navDiscover: 'Qué ver & Consejos',
  navHistory: 'Historia & Normas',
  navReviews: 'Reseñas',
  navCruises: 'Navieras',
  navCustomerTips: 'Consejos de viajeros',
  portInfoTitle: 'Información práctica, traslados y FAQ del puerto',
  centerDistLabel: 'Distancia al centro',
  transferLabel: 'Traslado y lanzadera',
  bestTimeLabel: 'Mejor época y clima',
  languageInfoLabel: 'Idioma local',
  entryLabel: 'Entrada y pasaporte',
  luggageLabel: 'Consigna de equipaje',
  accessibilityLabel: 'Accesibilidad',
  faqTitle: 'Preguntas frecuentes sobre el puerto de cruceros (FAQ)',
  faqCenterQ: (p) => `¿Cómo llegar desde la terminal al centro de ${p}?`,
  faqTerminalsQ: (p) => `¿Qué terminales de crucero hay en ${p}?`,
  faqLinesQ: (p) => `¿Qué navieras hacen escala en ${p}?`,
  faqEntryQ: '¿Qué se aplica sobre entrada, moneda e idioma?',
  faqAccessQ: '¿Hay consigna de equipaje y accesibilidad?',
  faqNoLines: 'Las escalas de ejemplo o de temporada figuran en la tabla superior.',
  mapTitle: 'Plano de la ciudad y rutas en Google Maps',
  mapNote: 'Mapa esquemático (no a escala). Use los botones de Google Maps para navegación en vivo.',
  mapTerminal: 'Terminal de cruceros',
  routeWalk: 'A pie (Maps)',
  routeTransit: 'Transporte (Maps)',
  routeTaxi: 'Taxi / Coche (Maps)',
  transportTitle: 'Cómo llegar a los lugares de interés (transporte, taxi y precios medios)',
  transportNote: 'Líneas, paradas, tiempos y precios medios son orientativos en moneda local y sin compromiso.',
  modes: {
    walk: 'A pie',
    metro: 'Metro',
    train: 'Tren / Cercanías',
    tram: 'Tranvía',
    bus: 'Autobús',
    ferry: 'Ferry / Barco',
    lift: 'Ascensor',
    cable: 'Teleférico',
    taxi: 'Taxi',
  },
  lineLabel: 'Línea',
  stopLabel: 'Parada',
  freeLabel: 'gratis',
  approxPrice: 'aprox.',
  historyTitle: 'Historia e información adicional del puerto',
  historyLabel: 'Contexto histórico',
  rulesLabel: 'Normas de comportamiento y consejos locales',
  emergencyLabel: 'Teléfono de emergencias local',
  cruiseTitle: 'Navieras y ofertas de cruceros (publicidad de afiliación sin compromiso)',
  cruiseIntro: 'Anuncio / enlaces de socios: podemos recibir una comisión sin coste adicional para usted.',
  cruiseBadge: 'Anuncio / Afiliado',
  cruiseCta: 'Ver cruceros',
  cruiseCallsHere: 'Escala en este puerto',
  tagline: 'Horarios de atraque, excursiones y consejos para puertos de crucero de todo el mundo',
  bannerShort: 'Oferta sin compromiso – información sin garantía y sujeta a cambios en cualquier momento.',
  disclaimerTitle: 'Oferta informativa y de intermediación sin compromiso',
  disclaimer:
    'Toda la información sobre puertos de crucero, atraques, terminales, horas de llegada y salida (ETA/ETD), atracciones, comercios locales y excursiones se ofrece únicamente como información previa, sin carácter vinculante. Las rutas, atraques, horarios, lugares y condiciones pueden cambiar en cualquier momento y con poca antelación por decisión de las navieras, las autoridades portuarias, el clima o la situación de seguridad. Solo son determinantes los avisos oficiales a bordo de su naviera y la información de los organizadores locales. Las excursiones y los enlaces de reserva son derivaciones de afiliación sin compromiso a proveedores externos.',
  navHome: 'Inicio',
  navImprint: 'Aviso legal',
  navPrivacy: 'Política de privacidad',
  languageLabel: 'Elegir idioma',
  heroTitle: 'Su puerto de crucero de un vistazo',
  heroSub: 'Busque por puerto, región o buque – con horarios, excursiones y consejos.',
  searchLabel: 'Buscar puerto, región o buque',
  searchPlaceholder: 'p. ej. Barcelona, Caribe, AIDAnova …',
  noResults: 'Sin resultados. Pruebe otro término.',
  portsCount: (n) => `${n} ${n === 1 ? 'puerto' : 'puertos'}`,
  allRegions: 'Todas las regiones',
  nextShips: 'Próximos buques',
  country: 'País',
  currency: 'Moneda',
  timezone: 'Zona horaria',
  updated: 'Última actualización',
  quickFacts: 'Datos rápidos',
  aiTitle: 'Respuesta rápida',
  aiText: ({ name, country, locode, terminals, ships }) =>
    `${name} (${country}, UN/LOCODE ${locode}) es un puerto de crucero con ${terminals} ${terminals === 1 ? 'terminal' : 'terminales'}.` +
    (ships.length ? ` Próximas escalas: ${ships.join(', ')} (sin compromiso).` : ''),
  berthsTitle: 'Atraques y horarios de buques (sujeto a cambios)',
  ship: 'Buque',
  line: 'Naviera',
  terminal: 'Terminal / muelle',
  date: 'Fecha',
  eta: 'Llegada (ETA)',
  etd: 'Salida (ETD)',
  nextPort: 'Próximo puerto',
  noCalls: 'No hay escalas disponibles por ahora.',
  excTitle: 'Excursiones reservables en destino (ofertas de afiliación sin compromiso)',
  excIntro: 'Proveedores externos: precios, disponibilidad y condiciones los fija únicamente cada proveedor.',
  duration: 'Duración',
  rating: 'Valoración',
  from: 'desde',
  guarantee: 'Garantía de regreso a tiempo',
  book: 'Ver y reservar',
  seeAllGyg: (p) => `Ver todas las excursiones en ${p} en GetYourGuide`,
  seeAllViator: (p) => `Ver todas las excursiones en ${p} en Viator`,
  indicativePrice: 'precio orientativo',
  sightsTitle: 'Lugares de interés',
  featuresTitle: 'Particularidades',
  shopsTitle: 'Comercios nuevos y populares',
  tipsTitle: 'Consejos secretos',
  reviewsTitle: 'Top 5 de reseñas de Google',
  openMaps: 'Ver en Google Maps',
  openMapsPort: 'Abrir el puerto en Google Maps',
  sampleNote: 'Datos de ejemplo beta: serán sustituidos por datos en vivo.',
  sampleReviewNote:
    'Marcador de ejemplo (no son reseñas reales de Google). Las reseñas reales aparecerán tras la próxima actualización de 24 h.',
  cookieText:
    'Solo usamos almacenamiento técnicamente necesario (idioma). No se instalan cookies de seguimiento sin su consentimiento.',
  cookieOk: 'Entendido',
  cookieMore: 'Más información',
  legalNote: 'Solo la versión alemana es jurídicamente vinculante.',
  footerAffiliate:
    'Podemos recibir una comisión por las reservas realizadas mediante enlaces de socios, sin coste adicional para usted.',
  hoursUnit: 'h',
  minutesUnit: 'min',
  regions: {
    mediterranean: 'Mediterráneo y sur de Europa',
    'canary-islands': 'Islas Canarias y Madeira',
    'northern-europe': 'Norte de Europa',
    'norwegian-fjords': 'Fiordos noruegos',
    'north-america': 'Norteamérica',
    caribbean: 'Caribe y Florida',
    'asia-pacific': 'Asia y Pacífico',
    'middle-east': 'Oriente Medio',
  },
  excursionTitle: (t, p) =>
    ({
      shore: `${p}: excursión desde el puerto de crucero`,
      city: `${p}: tour por la ciudad con lo más destacado`,
      food: `${p}: tour gastronómico`,
      panorama: `${p}: paseo panorámico en barco`,
    })[t],
  sampleReviewText: Array(5).fill('Marcador de posición de una reseña (texto de ejemplo).'),
  reviewAuthor: 'Usuario de Google',
  skipToContent: 'Saltar al contenido',
};

const zh: Dict = {
  ...en,
  anchorNavLabel: '本页快速跳转',
  navBerths: '停靠时刻',
  navExcursions: '岸上观光',
  navPortInfo: '港口信息 & FAQ',
  navMap: '简图 & 交通',
  navDiscover: '亮点 & 贴士',
  navHistory: '历史 & 礼仪',
  navReviews: '评价',
  navCruises: '邮轮公司',
  navCustomerTips: '游客贴士',
  portInfoTitle: '港口实用信息、接驳与常见问题',
  centerDistLabel: '距市中心距离',
  transferLabel: '接驳与交通',
  bestTimeLabel: '最佳旅行时间与气候',
  languageInfoLabel: '当地语言',
  entryLabel: '入境与证件',
  luggageLabel: '行李寄存',
  accessibilityLabel: '无障碍设施',
  faqTitle: '邮轮港口常见问题 (FAQ)',
  faqCenterQ: (p) => `如何从邮轮码头前往${p}市中心？`,
  faqTerminalsQ: (p) => `${p}有哪些邮轮码头？`,
  faqLinesQ: (p) => `哪些邮轮公司停靠${p}？`,
  faqEntryQ: '关于入境证件、货币与语言有哪些注意事项？',
  faqAccessQ: '行李寄存与无障碍通行情况如何？',
  faqNoLines: '示例或季节性停靠信息请见上方泊位时刻表。',
  mapTitle: '城市简图与 Google 地图路线',
  mapNote: '示意图(非按比例绘制)。请点击 Google 地图按钮获取实时步行或公共交通导航。',
  mapTerminal: '邮轮码头',
  routeWalk: '步行导航 (Maps)',
  routeTransit: '公共交通 (Maps)',
  routeTaxi: '出租车 / 驾车 (Maps)',
  transportTitle: '前往景点的交通方式(地铁、公交、出租车及参考价格)',
  transportNote: '所有线路、站点、耗时与平均价格均为当地货币的参考估算,不具约束力。',
  modes: {
    walk: '步行',
    metro: '地铁',
    train: '城铁 / 火车',
    tram: '有轨电车',
    bus: '公交车',
    ferry: '渡轮 / 游船',
    lift: '电梯',
    cable: '缆车',
    taxi: '出租车',
  },
  lineLabel: '线路',
  stopLabel: '站点',
  freeLabel: '免费',
  approxPrice: '约',
  historyTitle: '港口历史与实用补充信息',
  historyLabel: '历史背景',
  rulesLabel: '当地礼仪与注意事项',
  emergencyLabel: '当地紧急电话',
  cruiseTitle: '邮轮公司与航线推荐(非约束性联盟广告)',
  cruiseIntro: '广告/合作伙伴链接:通过链接预订我们可能获得佣金,您无需支付额外费用。',
  cruiseBadge: '广告 / 联盟推广',
  cruiseCta: '查看邮轮航线',
  cruiseCallsHere: '停靠此港口',
  tagline: '全球邮轮港口停靠时间、岸上观光与内行贴士',
  bannerShort: '非约束性信息 – 所有内容不作保证,可能随时变更。',
  disclaimerTitle: '非约束性信息及推介服务',
  disclaimer:
    '有关邮轮港口、泊位、码头、抵离时间(ETA/ETD)、景点、本地商店及岸上观光的所有信息仅供事先参考,不具约束力。航线、泊位、时间、地点及条件可能因邮轮公司、港口当局、天气或安全状况随时临时变更。仅以您所乘邮轮公司的官方船上广播及当地各活动组织方提供的信息为准。岸上观光及预订链接为指向外部服务商的非约束性联盟推广(Affiliate)链接。',
  navHome: '首页',
  navImprint: '法律声明',
  navPrivacy: '隐私政策',
  languageLabel: '选择语言',
  heroTitle: '一览您的邮轮港口',
  heroSub: '按港口、地区或船名搜索 – 含停靠时间、岸上观光与内行贴士。',
  searchLabel: '搜索港口、地区或邮轮',
  searchPlaceholder: '例如:巴塞罗那、加勒比、AIDAnova …',
  noResults: '无结果,请尝试其他关键词。',
  portsCount: (n) => `${n} 个港口`,
  allRegions: '所有地区',
  nextShips: '近期邮轮',
  country: '国家',
  currency: '货币',
  timezone: '时区',
  terminals: '码头',
  updated: '最近更新',
  quickFacts: '速览',
  aiTitle: '快速解答',
  aiText: ({ name, country, locode, terminals, ships }) =>
    `${name}(${country},UN/LOCODE ${locode})是一个拥有 ${terminals} 个码头的邮轮港口。` +
    (ships.length ? `近期停靠:${ships.join('、')}(不具约束力)。` : ''),
  berthsTitle: '泊位与邮轮停靠时间(以实际为准)',
  ship: '邮轮',
  line: '邮轮公司',
  terminal: '码头 / 栈桥',
  date: '日期',
  eta: '抵达 (ETA)',
  etd: '离港 (ETD)',
  nextPort: '下一目的港',
  noCalls: '暂无停靠信息。',
  excTitle: '可在当地预订的岸上观光(非约束性联盟推广)',
  excIntro: '外部服务商 – 价格、可用性及条件完全由各服务商决定。',
  duration: '时长',
  rating: '评分',
  from: '起',
  guarantee: '准时返船保证',
  book: '查看并预订',
  seeAllGyg: (p) => `在 GetYourGuide 查看${p}的全部岸上观光`,
  seeAllViator: (p) => `在 Viator 查看${p}的全部岸上观光`,
  indicativePrice: '参考价',
  sightsTitle: '景点',
  featuresTitle: '特色',
  shopsTitle: '新店与热门商店',
  tipsTitle: '内行贴士',
  reviewsTitle: 'Google 评价精选 Top 5',
  openMaps: '在 Google 地图中查看',
  openMapsPort: '在 Google 地图中打开港口',
  sampleNote: 'Beta 示例数据 – 将被实时数据取代。',
  sampleReviewNote: '示例占位内容(非真实 Google 评价)。真实评价将在下次 24 小时更新后显示。',
  cookieText: '我们仅使用技术上必要的存储(语言选择)。未经您同意,不会设置任何跟踪 Cookie。',
  cookieOk: '知道了',
  cookieMore: '了解更多',
  legalNote: '以德语版本为准,具有法律效力。',
  footerAffiliate: '通过合作伙伴链接预订,我们可能获得佣金,您无需额外付费。',
  hoursUnit: '小时',
  minutesUnit: '分钟',
  regions: {
    mediterranean: '地中海与南欧',
    'canary-islands': '加那利群岛与马德拉',
    'northern-europe': '北欧',
    'norwegian-fjords': '挪威峡湾',
    'north-america': '北美',
    caribbean: '加勒比与佛罗里达',
    'asia-pacific': '亚太',
    'middle-east': '中东',
  },
  excursionTitle: (t, p) =>
    ({
      shore: `${p}:邮轮港口出发岸上观光`,
      city: `${p}:城市亮点观光`,
      food: `${p}:美食之旅`,
      panorama: `${p}:全景观光船之旅`,
    })[t],
  sampleReviewText: Array(5).fill('评价占位符(示例文本)。'),
  reviewAuthor: 'Google 用户',
  skipToContent: '跳到正文',
};

const ja: Dict = {
  ...en,
  anchorNavLabel: 'ページ内ジャンプ',
  navBerths: '停泊予定',
  navExcursions: 'ツアー',
  navPortInfo: '港情報 & FAQ',
  navMap: 'マップ & 交通',
  navDiscover: '見どころ & ヒント',
  navHistory: '歴史 & マナー',
  navReviews: 'クチコミ',
  navCruises: '船会社',
  navCustomerTips: '旅行者のヒント',
  portInfoTitle: '港の基本情報・アクセス・よくある質問',
  centerDistLabel: '中心部までの距離',
  transferLabel: 'シャトル・移動手段',
  bestTimeLabel: 'ベストシーズン・気候',
  languageInfoLabel: '現地の言語',
  entryLabel: '入国・パスポート',
  luggageLabel: '手荷物預かり',
  accessibilityLabel: 'バリアフリー',
  faqTitle: 'クルーズ港に関するよくある質問 (FAQ)',
  faqCenterQ: (p) => `${p}のターミナルから市内中心部への行き方は？`,
  faqTerminalsQ: (p) => `${p}にはどのクルーズターミナルがありますか？`,
  faqLinesQ: (p) => `${p}に寄港する主な船会社は？`,
  faqEntryQ: '入国要件・通貨・言語について',
  faqAccessQ: '手荷物預かりやバリアフリー対応はありますか？',
  faqNoLines: '寄港予定（サンプル・季節便）は上部のバース一覧をご覧ください。',
  mapTitle: '市内マップ＆Googleマップ経路案内',
  mapNote: '概略マップです(縮尺は正確ではありません)。実際の経路案内にはGoogleマップのボタンをご利用ください。',
  mapTerminal: 'クルーズターミナル',
  routeWalk: '徒歩ルート (Maps)',
  routeTransit: '公共交通 (Maps)',
  routeTaxi: 'タクシー / 車 (Maps)',
  transportTitle: '観光スポットへのアクセス(地下鉄・電車・タクシー・平均料金)',
  transportNote: '路線・停留所・所要時間・平均料金は現地通貨での目安であり、拘束力はありません。',
  modes: {
    walk: '徒歩',
    metro: '地下鉄 / メトロ',
    train: '電車 / 近郊列車',
    tram: '路面電車',
    bus: 'バス',
    ferry: 'フェリー / 船',
    lift: 'エレベーター',
    cable: 'ケーブルカー',
    taxi: 'タクシー',
  },
  lineLabel: '路線',
  stopLabel: '停留所・駅',
  freeLabel: '無料',
  approxPrice: '約',
  historyTitle: '港の歴史と現地お役立ち情報',
  historyLabel: '歴史的背景',
  rulesLabel: '現地のマナーと注意事項',
  emergencyLabel: '現地の緊急通報番号',
  cruiseTitle: 'クルーズ会社・船旅のご案内(拘束力のないアフィリエイト広告)',
  cruiseIntro: '広告・パートナーリンク:リンク経由のご予約により報酬を受け取る場合があります(追加費用なし)。',
  cruiseBadge: '広告 / アフィリエイト',
  cruiseCta: 'クルーズを見る',
  cruiseCallsHere: 'この港に寄港',
  tagline: '世界のクルーズ港の停泊時間・オプショナルツアー・現地の穴場情報',
  bannerShort: '拘束力のない情報です – 内容は無保証で、予告なく変更される場合があります。',
  disclaimerTitle: '拘束力のない情報提供・紹介サービス',
  disclaimer:
    'クルーズ港、停泊バース、ターミナル、入出港時刻(ETA/ETD)、観光スポット、現地の店舗、オプショナルツアーに関するすべての情報は、事前の参考情報であり、拘束力はありません。航路、バース、時刻、場所、条件は、船会社、港湾当局、天候、治安状況により、いつでも急に変更される場合があります。公式な情報は、ご乗船の船会社による船内アナウンス、および現地の各催行会社の案内のみとなります。ツアーおよび予約リンクは、外部事業者へのアフィリエイト(紹介)リンクであり、拘束力はありません。',
  navHome: 'ホーム',
  navImprint: '法的情報',
  navPrivacy: 'プライバシーポリシー',
  languageLabel: '言語を選択',
  heroTitle: 'クルーズ港をひと目で',
  heroSub: '港・地域・船名で検索 – 停泊時間、ツアー、穴場情報。',
  searchLabel: '港・地域・船名を検索',
  searchPlaceholder: '例:バルセロナ、カリブ海、AIDAnova …',
  noResults: '該当なし。別のキーワードをお試しください。',
  portsCount: (n) => `${n} 港`,
  allRegions: 'すべての地域',
  nextShips: '次の寄港船',
  country: '国',
  currency: '通貨',
  timezone: 'タイムゾーン',
  terminals: 'ターミナル',
  updated: '最終更新',
  quickFacts: 'クイックファクト',
  aiTitle: 'かんたん回答',
  aiText: ({ name, country, locode, terminals, ships }) =>
    `${name}(${country}、UN/LOCODE ${locode})は${terminals}か所のターミナルを持つクルーズ港です。` +
    (ships.length ? `今後の寄港予定:${ships.join('、')}(拘束力なし)。` : ''),
  berthsTitle: 'バースと船の停泊時間(変更の可能性あり)',
  ship: '船名',
  line: '船会社',
  terminal: 'ターミナル / 桟橋',
  date: '日付',
  eta: '入港 (ETA)',
  etd: '出港 (ETD)',
  nextPort: '次の寄港地',
  noCalls: '現在、寄港情報はありません。',
  excTitle: '現地で予約できるツアー(拘束力のないアフィリエイト紹介)',
  excIntro: '外部事業者 – 価格・空き状況・条件は各事業者が決定します。',
  duration: '所要時間',
  rating: '評価',
  from: '〜',
  guarantee: '時間どおり帰船保証',
  book: '詳細・予約',
  seeAllGyg: (p) => `GetYourGuideで${p}のすべての寄港地ツアーを見る`,
  seeAllViator: (p) => `Viatorで${p}のすべての寄港地ツアーを見る`,
  indicativePrice: '目安価格',
  sightsTitle: '観光スポット',
  featuresTitle: '特徴',
  shopsTitle: '新着・人気ショップ',
  tipsTitle: '穴場情報',
  reviewsTitle: 'Googleクチコミ トップ5',
  openMaps: 'Googleマップで見る',
  openMapsPort: 'Googleマップで港を開く',
  sampleNote: 'ベータ版サンプルデータ – ライブデータに置き換わります。',
  sampleReviewNote:
    'サンプルのプレースホルダーです(実際のGoogleクチコミではありません)。次回の24時間更新後に実際のクチコミが表示されます。',
  cookieText:
    '当サイトは技術的に必要な保存(言語選択)のみを使用します。同意なしに追跡Cookieを設定することはありません。',
  cookieOk: '了解',
  cookieMore: '詳細を見る',
  legalNote: '法的拘束力を持つのはドイツ語版です。',
  footerAffiliate: 'パートナーリンク経由の予約により報酬を受け取る場合があります。お客様の追加費用はありません。',
  hoursUnit: '時間',
  minutesUnit: '分',
  regions: {
    mediterranean: '地中海・南欧',
    'canary-islands': 'カナリア諸島・マデイラ',
    'northern-europe': '北欧',
    'norwegian-fjords': 'ノルウェー・フィヨルド',
    'north-america': '北米',
    caribbean: 'カリブ海・フロリダ',
    'asia-pacific': 'アジア・太平洋',
    'middle-east': '中東',
  },
  excursionTitle: (t, p) =>
    ({
      shore: `${p}:クルーズ港発 寄港地ツアー`,
      city: `${p}:ハイライト市内観光`,
      food: `${p}:グルメツアー`,
      panorama: `${p}:パノラマ遊覧船ツアー`,
    })[t],
  sampleReviewText: Array(5).fill('クチコミのプレースホルダー(サンプルテキスト)。'),
  reviewAuthor: 'Googleユーザー',
  skipToContent: '本文へスキップ',
};

const ru: Dict = {
  ...en,
  anchorNavLabel: 'Быстрый переход по странице',
  navBerths: 'Стоянки',
  navExcursions: 'Экскурсии',
  navPortInfo: 'Инфо о порте & FAQ',
  navMap: 'Карта и проезд',
  navDiscover: 'Места и советы',
  navHistory: 'История и правила',
  navReviews: 'Отзывы',
  navCruises: 'Круизные компании',
  navCustomerTips: 'Советы туристов',
  portInfoTitle: 'Полезная информация о порте, трансфер и FAQ',
  centerDistLabel: 'Расстояние до центра',
  transferLabel: 'Трансфер и шаттл',
  bestTimeLabel: 'Лучшее время и климат',
  languageInfoLabel: 'Местный язык',
  entryLabel: 'Въезд и документы',
  luggageLabel: 'Камера хранения',
  accessibilityLabel: 'Доступная среда',
  faqTitle: 'Частые вопросы о круизном порте (FAQ)',
  faqCenterQ: (p) => `Как добраться от терминала до центра города ${p}?`,
  faqTerminalsQ: (p) => `Какие круизные терминалы есть в порту ${p}?`,
  faqLinesQ: (p) => `Какие круизные компании заходят в ${p}?`,
  faqEntryQ: 'Что важно знать о въезде, валюте и языке?',
  faqAccessQ: 'Есть ли камера хранения и безбарьерная среда?',
  faqNoLines: 'Примеры и сезонные заходы указаны в таблице стоянок выше.',
  mapTitle: 'Схема города и маршруты в Google Картах',
  mapNote: 'Схематическая карта (не в масштабе). Для точной навигации используйте кнопки Google Карт.',
  mapTerminal: 'Круизный терминал',
  routeWalk: 'Пешком (Maps)',
  routeTransit: 'Транспорт (Maps)',
  routeTaxi: 'Такси / Авто (Maps)',
  transportTitle: 'Как добраться до достопримечательностей (транспорт, такси и средние цены)',
  transportNote: 'Линии, остановки, время в пути и средние цены указаны ориентировочно в местной валюте и без обязательств.',
  modes: {
    walk: 'Пешком',
    metro: 'Метро',
    train: 'Электричка / Поезд',
    tram: 'Трамвай',
    bus: 'Автобус',
    ferry: 'Паром / Катер',
    lift: 'Лифт',
    cable: 'Канатная дорога',
    taxi: 'Такси',
  },
  lineLabel: 'Линия',
  stopLabel: 'Остановка',
  freeLabel: 'бесплатно',
  approxPrice: 'ок.',
  historyTitle: 'История и дополнительная информация о порте',
  historyLabel: 'Историческая справка',
  rulesLabel: 'Правила поведения и местные советы',
  emergencyLabel: 'Местный номер экстренных служб',
  cruiseTitle: 'Круизные компании и предложения (партнёрская реклама)',
  cruiseIntro: 'Реклама / партнёрские ссылки: при бронировании мы можем получить комиссию без доплат для вас.',
  cruiseBadge: 'Реклама / Партнёр',
  cruiseCta: 'Смотреть круизы',
  cruiseCallsHere: 'Заходит в этот порт',
  tagline: 'Время стоянки, экскурсии и советы для круизных портов по всему миру',
  bannerShort: 'Необязывающее предложение – сведения без гарантии, возможны изменения в любой момент.',
  disclaimerTitle: 'Необязывающее информационно-посредническое предложение',
  disclaimer:
    'Все сведения о круизных портах, причалах, терминалах, времени прибытия и отправления (ETA/ETD), достопримечательностях, местных магазинах и экскурсиях носят исключительно предварительный, необязывающий информационный характер. Маршруты, причалы, время, места и условия могут быть изменены в любой момент и без предупреждения по решению круизных компаний, портовых властей, из-за погоды или ситуации с безопасностью. Определяющими являются только официальные объявления на борту вашей круизной компании и информация местных организаторов. Экскурсии и ссылки для бронирования — это необязывающие партнёрские (affiliate) ссылки на внешних поставщиков.',
  navHome: 'Главная',
  navImprint: 'Правовая информация',
  navPrivacy: 'Политика конфиденциальности',
  languageLabel: 'Выбрать язык',
  heroTitle: 'Ваш круизный порт с первого взгляда',
  heroSub: 'Поиск по порту, региону или названию судна – время стоянки, экскурсии и советы.',
  searchLabel: 'Поиск порта, региона или судна',
  searchPlaceholder: 'напр. Барселона, Карибы, AIDAnova …',
  noResults: 'Ничего не найдено. Попробуйте другой запрос.',
  portsCount: (n) => `Портов: ${n}`,
  allRegions: 'Все регионы',
  nextShips: 'Ближайшие суда',
  country: 'Страна',
  currency: 'Валюта',
  timezone: 'Часовой пояс',
  terminals: 'Терминалы',
  updated: 'Последнее обновление',
  quickFacts: 'Коротко',
  aiTitle: 'Краткий ответ',
  aiText: ({ name, country, locode, terminals, ships }) =>
    `${name} (${country}, UN/LOCODE ${locode}) — круизный порт, терминалов: ${terminals}.` +
    (ships.length ? ` Ближайшие заходы: ${ships.join(', ')} (без обязательств).` : ''),
  berthsTitle: 'Причалы и время стоянки судов (с оговоркой)',
  ship: 'Судно',
  line: 'Круизная компания',
  terminal: 'Терминал / пирс',
  date: 'Дата',
  eta: 'Прибытие (ETA)',
  etd: 'Отправление (ETD)',
  nextPort: 'Следующий порт',
  noCalls: 'Сейчас нет данных о заходах.',
  excTitle: 'Экскурсии, доступные для бронирования (необязывающие партнёрские предложения)',
  excIntro: 'Внешние поставщики – цены, наличие мест и условия определяет только поставщик.',
  duration: 'Длительность',
  rating: 'Оценка',
  from: 'от',
  guarantee: 'Гарантия возвращения вовремя',
  book: 'Смотреть и забронировать',
  seeAllGyg: (p) => `Все береговые экскурсии: ${p} на GetYourGuide`,
  seeAllViator: (p) => `Все береговые экскурсии: ${p} на Viator`,
  indicativePrice: 'ориентировочная цена',
  sightsTitle: 'Достопримечательности',
  featuresTitle: 'Особенности',
  shopsTitle: 'Новые и популярные магазины',
  tipsTitle: 'Секретные советы',
  reviewsTitle: 'Топ-5 отзывов Google',
  openMaps: 'Открыть в Google Картах',
  openMapsPort: 'Открыть порт в Google Картах',
  sampleNote: 'Тестовые данные бета-версии – будут заменены актуальными.',
  sampleReviewNote:
    'Пример-заглушка (не настоящие отзывы Google). Настоящие отзывы появятся после ближайшего 24-часового обновления.',
  cookieText:
    'Мы используем только технически необходимое хранение (выбор языка). Трекинговые cookie без вашего согласия не устанавливаются.',
  cookieOk: 'Понятно',
  cookieMore: 'Подробнее',
  legalNote: 'Юридическую силу имеет немецкая версия.',
  footerAffiliate:
    'При бронировании по партнёрским ссылкам мы можем получать комиссию. Для вас никаких дополнительных затрат.',
  hoursUnit: 'ч',
  minutesUnit: 'мин',
  regions: {
    mediterranean: 'Средиземноморье и Южная Европа',
    'canary-islands': 'Канарские острова и Мадейра',
    'northern-europe': 'Северная Европа',
    'norwegian-fjords': 'Норвежские фьорды',
    'north-america': 'Северная Америка',
    caribbean: 'Карибы и Флорида',
    'asia-pacific': 'Азия и Тихий океан',
    'middle-east': 'Ближний Восток',
  },
  excursionTitle: (t, p) =>
    ({
      shore: `${p}: экскурсия из круизного порта`,
      city: `${p}: обзорная экскурсия по главным местам`,
      food: `${p}: гастрономический тур`,
      panorama: `${p}: панорамная прогулка на катере`,
    })[t],
  sampleReviewText: Array(5).fill('Заглушка для отзыва (пример текста).'),
  reviewAuthor: 'Пользователь Google',
  skipToContent: 'Перейти к содержанию',
};

export const UI: Record<Lang, Dict> = { de, en, fr, es, zh, ja, ru };

export function dict(lang: Lang): Dict {
  return UI[lang];
}

/** Lokalisierter Ländername über Intl.DisplayNames (ISO-Code → Name). */
export function countryName(cc: string, lang: Lang): string {
  try {
    return new Intl.DisplayNames([lang], { type: 'region' }).of(cc) ?? cc;
  } catch {
    return cc;
  }
}

export const LOCALES: Record<Lang, string> = {
  de: 'de-DE',
  en: 'en-GB',
  fr: 'fr-FR',
  es: 'es-ES',
  zh: 'zh-CN',
  ja: 'ja-JP',
  ru: 'ru-RU',
};

export function formatDate(iso: string, lang: Lang, withTime = false): string {
  const opts: Intl.DateTimeFormatOptions = withTime
    ? { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }
    : { dateStyle: 'medium', timeZone: 'UTC' };
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00Z` : iso);
  const out = new Intl.DateTimeFormat(LOCALES[lang], opts).format(d);
  return withTime ? `${out} UTC` : out;
}

/** Kleine Beträge (z. B. 2,55 €) mit Nachkommastellen, ganze Beträge ohne. */
export function formatMoney(amount: number, currency: string, lang: Lang): string {
  return new Intl.NumberFormat(LOCALES[lang], {
    style: 'currency',
    currency,
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPrice(amount: number, currency: string, lang: Lang): string {
  return new Intl.NumberFormat(LOCALES[lang], { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
}

export function formatDuration(minutes: number, d: Dict): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h && m) return `${h} ${d.hoursUnit} ${m} ${d.minutesUnit}`;
  if (h) return `${h} ${d.hoursUnit}`;
  return `${m} ${d.minutesUnit}`;
}

/** Wählt den Text in Zielsprache; Fallback: Englisch → Deutsch → beliebig. */
export function pick(loc: Partial<Record<Lang, string>> | undefined, lang: Lang): string {
  if (!loc) return '';
  return loc[lang] ?? loc.en ?? loc.de ?? Object.values(loc)[0] ?? '';
}
