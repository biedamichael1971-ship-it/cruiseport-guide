export const LANGS = ['de', 'en', 'fr', 'es', 'zh', 'ja', 'ru'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'de';

export const LANG_LABELS: Record<Lang, string> = {
  de: 'DE',
  en: 'EN',
  fr: 'FR',
  es: 'ES',
  zh: 'ZH',
  ja: 'JA',
  ru: 'RU',
};

export const LANG_NAMES: Record<Lang, string> = {
  de: 'Deutsch',
  en: 'English',
  fr: 'Français',
  es: 'Español',
  zh: '中文',
  ja: '日本語',
  ru: 'Русский',
};

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

/** Lokalisierter Text. Fehlende Sprachen werden vom DeepL-Worker ergänzt. */
export type Loc = Partial<Record<Lang, string>>;

export type RegionKey =
  | 'mediterranean'
  | 'canary-islands'
  | 'northern-europe'
  | 'norwegian-fjords'
  | 'north-america'
  | 'caribbean'
  | 'asia-pacific'
  | 'middle-east';

export type Provider = 'getyourguide' | 'viator';
export type Topic = 'shore' | 'city' | 'food' | 'panorama';

export interface PortCall {
  ship: string;
  line: string;
  terminal: string;
  /** YYYY-MM-DD (Ortszeit des Hafens) */
  date: string;
  /** HH:mm */
  eta: string;
  etd: string;
  /** Nächster Zielhafen der Route (ohne Zeitangaben) */
  nextPort?: string;
  /** Optionaler Slug, falls der nächste Zielhafen im Guide verlinkt werden kann */
  nextPortSlug?: string;
  isSample: boolean;
}

export interface GoogleReview {
  rank: number;
  author: string;
  rating: number;
  text: Loc;
  mapsUri: string;
  publishTime?: string;
  isSample: boolean;
}

export interface Excursion {
  id: string;
  provider: Provider;
  topic: Topic;
  /** Optional: Titel aus der Partner-API. Sonst wird er aus dem Thema generiert. */
  title?: Loc;
  durationMin?: number;
  rating?: number;
  reviewCount?: number;
  priceFrom?: number;
  currency: string;
  /** Optional: Produkt-URL aus der API. Sonst Deep-Link aus lib/affiliateLinks.ts. */
  url?: string;
  guarantee: boolean;
  isSample: boolean;
}

export type Mode = 'walk' | 'metro' | 'train' | 'tram' | 'bus' | 'ferry' | 'lift' | 'cable' | 'taxi';

/** Eine Anreise-Option (sprachneutral: Linien- und Haltestellennamen sind Eigennamen). */
export interface Route {
  mode: Mode;
  /** Linie / Verkehrsmittel-Name, z. B. "L3 → L2" */
  line?: string;
  /** Einstiegs-Haltestelle bzw. Startpunkt (leer = Kreuzfahrtterminal) */
  from?: string;
  /** Ausstiegs-Haltestelle bzw. Ziel */
  to?: string;
  /** Gesamtdauer in Minuten (inkl. Fußwege) */
  min: number;
  /** Richtpreis [von, bis] in Hafenwährung; [0,0] = kostenlos */
  price?: [number, number];
}

export interface GuideSight {
  /** Suchbegriff für Google Maps (Name + Ort) */
  q: string;
  /** [lat, lng] – nur für den schematischen Stadtplan */
  ll: [number, number];
  routes: Route[];
}

export type PoiCategory = 'market' | 'cable' | 'ferry' | 'excursion';

export interface PortPoi {
  category: PoiCategory;
  name: string;
  /** [lat, lng] für den Marker auf der Karte */
  ll: [number, number];
  /** Unverbindliche Öffnungs-/Betriebszeiten (z. B. Marktzeiten, Seilbahnzeiten) */
  hours?: Loc;
  /** Kurze Beschreibung */
  info: Loc;
  /** Suchbegriff für Google Maps Routing */
  q: string;
}

export interface PortGuide {
  /** Position des Kreuzfahrtterminals [lat, lng] (schematisch) */
  anchor: [number, number];
  /** Google-Maps-Startpunkt, z. B. "Barcelona cruise terminal" */
  pq: string;
  emergency: string;
  /** Entfernung & Transfer vom Terminal ins Zentrum */
  centerDist?: Loc;
  transfer?: Loc;
  bestTime?: Loc;
  language?: Loc;
  entry?: Loc;
  luggage?: Loc;
  accessibility?: Loc;
  history: Loc;
  rules: Loc[];
  /** gleiche Reihenfolge wie Port.sights */
  sights: GuideSight[];
  /** Lokale Märkte (mit Öffnungszeiten), Seilbahnen, Fähren & nähere Ausflugsziele */
  pois?: PortPoi[];
}

export interface Place {
  name: string;
  text: Loc;
  mapsUri?: string;
}

export interface Port {
  slug: string;
  name: string;
  /** ISO-3166-1 alpha-2 */
  cc: string;
  locode: string;
  region: RegionKey;
  tz: string;
  currency: string;
  terminals: string[];
  sights: Place[];
  features: Loc[];
  tips: Loc[];
  shops: Place[];
  calls: PortCall[];
  reviews: GoogleReview[];
  excursions: Excursion[];
  googlePlaceId?: string;
  mapsUri: string;
  guide?: PortGuide;
  /** ISO-Zeitstempel der letzten 24h-Aktualisierung */
  updatedAt: string;
  /** true, wenn Daten (teilweise) Beta-/Seed-Daten sind */
  isSeed: boolean;
}

export interface Snapshot {
  generatedAt: string;
  ports: Port[];
}
