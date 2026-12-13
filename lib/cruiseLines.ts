import { safeHttpsUrl } from './site';
import type { Lang, Loc } from './types';

export interface CruiseLinePartner {
  id: string;
  name: string;
  /** Env-Var für den individuellen Affiliate-/Awin-/Partner-Link */
  envKey: string;
  fallbackUrl: string;
  /** Kurzer Slogan je Sprache (Fallback EN/DE) */
  tagline: Loc;
  /** Region-Schwerpunkte oder bekannte Schiffe (optional zur Zuordnung) */
  lineNames: string[];
  accent: string;
}

const PARTNERS: CruiseLinePartner[] = [
  {
    id: 'aida',
    name: 'AIDA Cruises',
    envKey: 'NEXT_PUBLIC_CRUISE_AIDA_URL',
    fallbackUrl: 'https://www.aida.de/',
    tagline: {
      de: 'Clubschiff-Atmosphäre, deutschsprachiger Service & vielfältige Landausflüge.',
      en: 'Relaxed resort-style cruising with German-speaking service and diverse shore excursions.',
      fr: 'Ambiance décontractée et nombreuses excursions à terre.',
      es: 'Ambiente informal y gran variedad de excursiones en tierra.',
      zh: '轻松邮轮氛围与丰富的岸上观光选择。',
      ja: 'カジュアルな雰囲気と多彩な寄港地ツアー。',
      ru: 'Непринуждённая атмосфера и разнообразные береговые экскурсии.',
    },
    lineNames: ['AIDA Cruises', 'AIDA'],
    accent: '#0284c7',
  },
  {
    id: 'tui',
    name: 'Mein Schiff (TUI Cruises)',
    envKey: 'NEXT_PUBLIC_CRUISE_TUI_URL',
    fallbackUrl: 'https://www.meinschiff.com/',
    tagline: {
      de: 'Wohlfühlflotte mit Premium-Alles-Inklusive-Konzept.',
      en: 'Feel-good fleet with a premium all-inclusive concept.',
      fr: 'Flotte bien-être avec formule tout compris premium.',
      es: 'Flota de bienestar con concepto todo incluido prémium.',
      zh: '主打全包式尊享体验的舒适船队。',
      ja: 'プレミアム・オールインクルーシブの快適フリート。',
      ru: 'Комфортный флот с концепцией «премиум всё включено».',
    },
    lineNames: ['TUI Cruises', 'Mein Schiff'],
    accent: '#0369a1',
  },
  {
    id: 'msc',
    name: 'MSC Cruises',
    envKey: 'NEXT_PUBLIC_CRUISE_MSC_URL',
    fallbackUrl: 'https://www.msccruises.de/',
    tagline: {
      de: 'Internationale Megaliner für Mittelmeer, Nordeuropa und Karibik.',
      en: 'International megaships across the Mediterranean, Northern Europe and the Caribbean.',
      fr: 'Grands navires internationaux en Méditerranée, Europe du Nord et Caraïbes.',
      es: 'Grandes barcos internacionales por el Mediterráneo, Norte de Europa y Caribe.',
      zh: '覆盖地中海、北欧与加勒比海的国际大型邮轮。',
      ja: '地中海・北欧・カリブ海を巡る国際的大型客船。',
      ru: 'Международные мегалайнеры по Средиземноморью, Северной Европе и Карибам.',
    },
    lineNames: ['MSC Cruises', 'MSC'],
    accent: '#0b1f3a',
  },
  {
    id: 'costa',
    name: 'Costa Kreuzfahrten',
    envKey: 'NEXT_PUBLIC_CRUISE_COSTA_URL',
    fallbackUrl: 'https://www.costakreuzfahrten.de/',
    tagline: {
      de: 'Italienisches Lebensgefühl auf Routen rund um das Mittelmeer und weltweit.',
      en: 'Italian-style cruising in the Mediterranean and around the world.',
      fr: 'Art de vivre à l’italienne en Méditerranée et dans le monde.',
      es: 'Estilo italiano en rutas por el Mediterráneo y todo el mundo.',
      zh: '地中海及全球航线上的意式邮轮风情。',
      ja: '地中海と世界を巡るイタリアンスタイルのクルーズ。',
      ru: 'Итальянский стиль в круизах по Средиземноморью и всему миру.',
    },
    lineNames: ['Costa Cruises', 'Costa'],
    accent: '#d97706',
  },
  {
    id: 'rci',
    name: 'Royal Caribbean',
    envKey: 'NEXT_PUBLIC_CRUISE_RCI_URL',
    fallbackUrl: 'https://www.royalcaribbean.com/',
    tagline: {
      de: 'Erlebnisschiffe mit Entertainment, Karibik- & Weltrouten.',
      en: 'Activity-packed ships with headline entertainment in the Caribbean and worldwide.',
      fr: 'Navires riches en activités et spectacles aux Caraïbes et dans le monde.',
      es: 'Barcos llenos de actividades y espectáculos en el Caribe y todo el mundo.',
      zh: '以丰富娱乐设施闻名的加勒比及全球航线邮轮。',
      ja: '充実したエンタメを備えたカリブ海・世界航路の客船。',
      ru: 'Лайнеры с масштабными развлечениями на Карибах и по всему миру.',
    },
    lineNames: ['Royal Caribbean'],
    accent: '#1d4ed8',
  },
  {
    id: 'ncl',
    name: 'Norwegian Cruise Line',
    envKey: 'NEXT_PUBLIC_CRUISE_NCL_URL',
    fallbackUrl: 'https://www.ncl.com/',
    tagline: {
      de: 'Freestyle Cruising ohne feste Essenszeiten auf weltweiten Routen.',
      en: 'Freestyle cruising without fixed dining times on worldwide itineraries.',
      fr: 'Croisières Freestyle sans horaires de repas imposés.',
      es: 'Cruceros Freestyle sin horarios fijos de comida en rutas globales.',
      zh: '无固定用餐时间的自由闲逸式全球邮轮体验。',
      ja: '食事時間に縛られないフリースタイル・クルージング。',
      ru: 'Свободный стиль круизов без фиксированного времени ужина.',
    },
    lineNames: ['Norwegian Cruise Line', 'NCL'],
    accent: '#0f766e',
  },
];

function readEnvUrl(key: string): string {
  // Statische Next.js-Ersetzung funktioniert nur für explizite process.env.NEXT_PUBLIC_* Zugriffe;
  // daher hier ein explizites Mapping für alle 6 Partner.
  const map: Record<string, string | undefined> = {
    NEXT_PUBLIC_CRUISE_AIDA_URL: process.env.NEXT_PUBLIC_CRUISE_AIDA_URL,
    NEXT_PUBLIC_CRUISE_TUI_URL: process.env.NEXT_PUBLIC_CRUISE_TUI_URL,
    NEXT_PUBLIC_CRUISE_MSC_URL: process.env.NEXT_PUBLIC_CRUISE_MSC_URL,
    NEXT_PUBLIC_CRUISE_COSTA_URL: process.env.NEXT_PUBLIC_CRUISE_COSTA_URL,
    NEXT_PUBLIC_CRUISE_RCI_URL: process.env.NEXT_PUBLIC_CRUISE_RCI_URL,
    NEXT_PUBLIC_CRUISE_NCL_URL: process.env.NEXT_PUBLIC_CRUISE_NCL_URL,
  };
  return (map[key] ?? '').trim();
}

export interface ResolvedCruisePartner extends CruiseLinePartner {
  url: string;
  isAffiliateConfigured: boolean;
  callsAtPort: boolean;
}

export function getCruisePartners(callingLines: string[] = []): ResolvedCruisePartner[] {
  const normalizedLines = callingLines.map((l) => l.toLowerCase());
  const resolved = PARTNERS.map((p) => {
    const customUrl = safeHttpsUrl(readEnvUrl(p.envKey), '');
    const callsAtPort = p.lineNames.some((n) => normalizedLines.some((c) => c.includes(n.toLowerCase())));
    return {
      ...p,
      url: customUrl || p.fallbackUrl,
      isAffiliateConfigured: customUrl !== '',
      callsAtPort,
    };
  });
  // Reedereien, die den aktuellen Hafen anlaufen, zuerst anzeigen
  return resolved.sort((a, b) => Number(b.callsAtPort) - Number(a.callsAtPort));
}

export function cruisePartnerTagline(p: CruiseLinePartner, lang: Lang): string {
  return p.tagline[lang] ?? p.tagline.en ?? p.tagline.de ?? '';
}
