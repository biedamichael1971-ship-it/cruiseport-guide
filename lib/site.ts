import { LANGS, type Lang } from './types';

export const SITE_NAME = 'CruisePort Guide';

export const INDEXNOW_KEY_RE = /^[a-zA-Z0-9-]{8,128}$/;

export function isValidIndexNowKey(key: string): boolean {
  return INDEXNOW_KEY_RE.test(key);
}

/** Akzeptiert ausschließlich https://-URLs (verhindert javascript:/data:-Injection bei Fremddaten). */
export function safeHttpsUrl(raw: string | undefined, fallback = ''): string {
  if (!raw) return fallback;
  try {
    const url = new URL(raw.trim());
    return url.protocol === 'https:' ? url.toString() : fallback;
  } catch {
    return fallback;
  }
}

export function siteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.example.com').trim().replace(/\/+$/, '');
  try {
    const url = new URL(raw);
    const isLocalHttp = url.protocol === 'http:' && (url.hostname === 'localhost' || url.hostname === '127.0.0.1');
    if (url.protocol === 'https:' || isLocalHttp) return raw;
  } catch {
    /* Fallback unten */
  }
  return 'https://www.example.com';
}

/** Pfad inkl. Sprachpräfix und abschließendem Slash, z. B. /de/port/barcelona/ */
export function localePath(lang: Lang, rest = ''): string {
  const clean = rest.replace(/^\/+|\/+$/g, '');
  return clean ? `/${lang}/${clean}/` : `/${lang}/`;
}

export function absoluteUrl(pathname: string): string {
  return `${siteUrl()}${pathname}`;
}

const HREFLANG: Record<Lang, string> = {
  de: 'de',
  en: 'en',
  fr: 'fr',
  es: 'es',
  zh: 'zh-Hans',
  ja: 'ja',
  ru: 'ru',
};

/** hreflang-Alternates für Next-Metadata (relativ zu metadataBase). */
export function alternatesFor(lang: Lang, rest = '') {
  const languages: Record<string, string> = {};
  for (const l of LANGS) languages[HREFLANG[l]] = localePath(l, rest);
  languages['x-default'] = localePath('en', rest);
  return { canonical: localePath(lang, rest), languages };
}

/** JSON-LD sicher serialisieren (verhindert </script>-Injection & Line-Separator-Probleme). */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export const OG_LOCALE: Record<Lang, string> = {
  de: 'de_DE',
  en: 'en_GB',
  fr: 'fr_FR',
  es: 'es_ES',
  zh: 'zh_CN',
  ja: 'ja_JP',
  ru: 'ru_RU',
};
