import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { LANGS, type Lang, type Loc, type Port } from '../lib/types';
import { env, fetchJson } from './util';

/**
 * DeepL-Übersetzung mit SHA-256-Hash-Check: Nur Texte, deren Quelltext sich geändert hat
 * (oder die noch nie übersetzt wurden), gehen an die API. Cache: data/generated/translation-cache.json
 */

const CACHE_PATH = path.join(process.cwd(), 'data', 'generated', 'translation-cache.json');

const DEEPL_TARGET: Record<Lang, string> = {
  de: 'DE',
  en: 'EN-GB',
  fr: 'FR',
  es: 'ES',
  zh: 'ZH-HANS',
  ja: 'JA',
  ru: 'RU',
};
const DEEPL_SOURCE: Record<Lang, string> = {
  de: 'DE',
  en: 'EN',
  fr: 'FR',
  es: 'ES',
  zh: 'ZH',
  ja: 'JA',
  ru: 'RU',
};

type Cache = Record<string, string>; // `${lang}:${sha256(source)}` -> Übersetzung

export const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');

function loadCache(): Cache {
  try {
    return JSON.parse(fs.readFileSync(CACHE_PATH, 'utf8')) as Cache;
  } catch {
    return {};
  }
}

function saveCache(cache: Cache): void {
  fs.mkdirSync(path.dirname(CACHE_PATH), { recursive: true });
  fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 1));
}

export function hasDeepLKey(): boolean {
  return env('DEEPL_API_KEY') !== '';
}

function endpoint(): string {
  const plan = env('DEEPL_PLAN') || (env('DEEPL_API_KEY').endsWith(':fx') ? 'free' : 'pro');
  return plan === 'free' ? 'https://api-free.deepl.com/v2/translate' : 'https://api.deepl.com/v2/translate';
}

async function translateBatch(texts: string[], source: Lang, target: Lang): Promise<string[]> {
  const res = await fetchJson<{ translations: Array<{ text: string }> }>(endpoint(), {
    method: 'POST',
    headers: {
      Authorization: `DeepL-Auth-Key ${env('DEEPL_API_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text: texts,
      source_lang: DEEPL_SOURCE[source],
      target_lang: DEEPL_TARGET[target],
    }),
  });
  return res.translations.map((t) => t.text);
}

/** Sammelt alle übersetzbaren Loc-Objekte eines Hafens. */
function collectLocs(port: Port): Loc[] {
  const locs: Loc[] = [];
  port.sights.forEach((s) => locs.push(s.text));
  port.shops.forEach((s) => locs.push(s.text));
  port.features.forEach((f) => locs.push(f));
  port.tips.forEach((t) => locs.push(t));
  port.reviews.filter((r) => !r.isSample).forEach((r) => locs.push(r.text));
  port.excursions.forEach((e) => e.title && locs.push(e.title));
  if (port.guide) {
    locs.push(port.guide.history);
    port.guide.rules.forEach((r) => locs.push(r));
    for (const field of ['centerDist', 'transfer', 'bestTime', 'language', 'entry', 'luggage', 'accessibility'] as const) {
      const val = port.guide[field];
      if (val) locs.push(val);
    }
  }
  return locs;
}

function sourceOf(loc: Loc): { lang: Lang; text: string } | null {
  if (loc.en?.trim()) return { lang: 'en', text: loc.en };
  if (loc.de?.trim()) return { lang: 'de', text: loc.de };
  return null;
}

/**
 * Ergänzt fehlende Sprachen in allen Loc-Objekten der Häfen.
 * Gibt die Anzahl tatsächlich an DeepL gesendeter Texte zurück.
 */
export async function translatePorts(ports: Port[]): Promise<{ sent: number; cached: number }> {
  if (!hasDeepLKey()) return { sent: 0, cached: 0 };
  const cache = loadCache();
  let sent = 0;
  let cached = 0;

  // pending[lang] = Map<Quelltext, Loc[]>
  const pending = new Map<string, { source: Lang; target: Lang; text: string; locs: Loc[] }>();

  for (const port of ports) {
    for (const loc of collectLocs(port)) {
      const src = sourceOf(loc);
      if (!src) continue;
      const hash = sha256(src.text);
      for (const target of LANGS) {
        if (loc[target]) continue;
        const key = `${target}:${hash}`;
        if (cache[key]) {
          loc[target] = cache[key];
          cached++;
        } else {
          const entry = pending.get(key) ?? { source: src.lang, target, text: src.text, locs: [] };
          entry.locs.push(loc);
          pending.set(key, entry);
        }
      }
    }
  }

  // Nach (Quell-, Ziel-)Sprache bündeln, max. 40 Texte je Request
  const groups = new Map<string, Array<[string, { source: Lang; target: Lang; text: string; locs: Loc[] }]>>();
  for (const [key, entry] of pending) {
    const g = `${entry.source}>${entry.target}`;
    const list = groups.get(g) ?? [];
    list.push([key, entry]);
    groups.set(g, list);
  }

  for (const list of groups.values()) {
    for (let i = 0; i < list.length; i += 40) {
      const chunk = list.slice(i, i + 40);
      try {
        const out = await translateBatch(
          chunk.map(([, e]) => e.text),
          chunk[0][1].source,
          chunk[0][1].target,
        );
        chunk.forEach(([key, entry], idx) => {
          const translated = out[idx];
          if (!translated) return;
          cache[key] = translated;
          entry.locs.forEach((l) => (l[entry.target] = translated));
          sent++;
        });
      } catch (err) {
        console.warn('[deepl] Batch fehlgeschlagen (Fallback auf Quellsprache):', (err as Error).message);
      }
    }
  }

  saveCache(cache);
  return { sent, cached };
}
