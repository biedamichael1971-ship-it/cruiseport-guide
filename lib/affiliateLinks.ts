import type { Lang, Provider, Topic } from './types';

/**
 * Mehrsprachiger Affiliate-Deep-Link-Generator für GetYourGuide & Viator.
 *
 * - Funktioniert ab Tag 1, sobald NEXT_PUBLIC_GYG_PARTNER_ID bzw.
 *   NEXT_PUBLIC_VIATOR_PARTNER_ID gesetzt sind – auch ohne Partner-API.
 * - Ohne Partner-ID werden neutrale (nicht provisionierte) Suchlinks erzeugt,
 *   damit die Seite nie kaputte Links enthält.
 *
 * Hinweis: Die Parameter-Namen entsprechen den Standard-Linkformaten der
 * Partnerprogramme (GYG: partner_id / cmp, Viator: pid / mcid). Bitte im
 * jeweiligen Partner-Portal gegenprüfen, falls dort andere Formate vorgegeben werden.
 */

export const AFFILIATE_REL = 'nofollow sponsored noopener noreferrer';

/** Lokalisierte Suchbegriffe je Thema. */
export const TOPIC_TERMS: Record<Topic, Record<Lang, string>> = {
  shore: {
    de: 'Kreuzfahrt Landausflug',
    en: 'Shore Excursion',
    fr: 'Excursion croisière',
    es: 'Excursión crucero',
    zh: '邮轮岸上观光',
    ja: 'クルーズ寄港地ツアー',
    ru: 'Береговая экскурсия',
  },
  city: {
    de: 'Stadtrundfahrt',
    en: 'City Tour',
    fr: 'Visite de la ville',
    es: 'Tour por la ciudad',
    zh: '城市观光',
    ja: '市内観光ツアー',
    ru: 'Обзорная экскурсия по городу',
  },
  food: {
    de: 'Food Tour Kulinarik',
    en: 'Food Tour',
    fr: 'Tour gastronomique',
    es: 'Tour gastronómico',
    zh: '美食之旅',
    ja: 'グルメツアー',
    ru: 'Гастрономический тур',
  },
  panorama: {
    de: 'Bootstour Panorama',
    en: 'Boat Tour Panorama',
    fr: 'Excursion en bateau panoramique',
    es: 'Paseo en barco panorámico',
    zh: '观光船之旅',
    ja: 'クルーズ遊覧ツアー',
    ru: 'Прогулка на катере',
  },
};

const GYG_DOMAINS: Record<Lang, string> = {
  de: 'www.getyourguide.de',
  en: 'www.getyourguide.com',
  fr: 'www.getyourguide.fr',
  es: 'www.getyourguide.es',
  zh: 'www.getyourguide.com',
  ja: 'www.getyourguide.com',
  ru: 'www.getyourguide.com',
};

/** Viator-Sprachpfade ('' = Standard-Englisch). */
const VIATOR_LOCALES: Record<Lang, string> = {
  de: '/de-DE',
  en: '',
  fr: '/fr-FR',
  es: '/es-ES',
  zh: '/zh-CN',
  ja: '/ja-JP',
  ru: '',
};

export interface AffiliateIds {
  gyg: string;
  viatorPid: string;
  viatorMcid: string;
}

export function getAffiliateIds(): AffiliateIds {
  return {
    gyg: (process.env.NEXT_PUBLIC_GYG_PARTNER_ID ?? '').trim(),
    viatorPid: (process.env.NEXT_PUBLIC_VIATOR_PARTNER_ID ?? '').trim(),
    viatorMcid: (process.env.NEXT_PUBLIC_VIATOR_MCID ?? '42383').trim(),
  };
}

export function isAffiliateConfigured(provider: Provider): boolean {
  const ids = getAffiliateIds();
  return provider === 'getyourguide' ? ids.gyg !== '' : ids.viatorPid !== '';
}

export interface LinkOptions {
  /** Eigene Kampagnenkennung für Reporting, z. B. der Hafen-Slug. */
  campaign?: string;
  topic?: Topic;
}

function cleanCampaign(value?: string): string {
  return (value ?? 'cruiseportguide').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 60) || 'cruiseportguide';
}

export function buildSearchQuery(lang: Lang, portName: string, topic: Topic = 'shore'): string {
  return `${portName} ${TOPIC_TERMS[topic][lang]}`;
}

/** GetYourGuide-Suchlink in Zielsprache inkl. Partner-ID. */
export function buildGetYourGuideLink(lang: Lang, portName: string, opts: LinkOptions = {}): string {
  const { gyg } = getAffiliateIds();
  const url = new URL(`https://${GYG_DOMAINS[lang]}/s/`);
  url.searchParams.set('q', buildSearchQuery(lang, portName, opts.topic));
  if (gyg) {
    url.searchParams.set('partner_id', gyg);
    url.searchParams.set('utm_medium', 'online_publisher');
    url.searchParams.set('cmp', cleanCampaign(opts.campaign));
  }
  return url.toString();
}

/** Viator-Suchlink in Zielsprache inkl. Partner-ID. */
export function buildViatorLink(lang: Lang, portName: string, opts: LinkOptions = {}): string {
  const { viatorPid, viatorMcid } = getAffiliateIds();
  const url = new URL(`https://www.viator.com${VIATOR_LOCALES[lang]}/searchResults/all`);
  url.searchParams.set('text', buildSearchQuery(lang, portName, opts.topic));
  if (viatorPid) {
    url.searchParams.set('pid', viatorPid);
    url.searchParams.set('mcid', viatorMcid);
    url.searchParams.set('medium', 'link');
    url.searchParams.set('campaign', cleanCampaign(opts.campaign));
  }
  return url.toString();
}

export function buildAffiliateLink(
  provider: Provider,
  lang: Lang,
  portName: string,
  opts: LinkOptions = {},
): string {
  return provider === 'getyourguide'
    ? buildGetYourGuideLink(lang, portName, opts)
    : buildViatorLink(lang, portName, opts);
}

/** Ergänzt eine direkte Produkt-URL (nur https://) aus einer Partner-API um die Partner-Parameter. */
export function withAffiliateParams(provider: Provider, rawUrl: string, campaign?: string): string {
  try {
    const url = new URL(rawUrl.trim());
    if (url.protocol !== 'https:') return '';
    const { gyg, viatorPid, viatorMcid } = getAffiliateIds();
    if (provider === 'getyourguide' && gyg) {
      url.searchParams.set('partner_id', gyg);
      url.searchParams.set('utm_medium', 'online_publisher');
      url.searchParams.set('cmp', cleanCampaign(campaign));
    }
    if (provider === 'viator' && viatorPid) {
      url.searchParams.set('pid', viatorPid);
      url.searchParams.set('mcid', viatorMcid);
      url.searchParams.set('medium', 'link');
      url.searchParams.set('campaign', cleanCampaign(campaign));
    }
    return url.toString();
  } catch {
    return '';
  }
}

export interface PortAffiliateLinks {
  getyourguide: string;
  viator: string;
}

/** Beide Hafen-Deep-Links (Gesamtübersicht aller Landausflüge) in einer Sprache. */
export function portAffiliateLinks(lang: Lang, portName: string, slug: string): PortAffiliateLinks {
  return {
    getyourguide: buildGetYourGuideLink(lang, portName, { campaign: slug }),
    viator: buildViatorLink(lang, portName, { campaign: slug }),
  };
}
