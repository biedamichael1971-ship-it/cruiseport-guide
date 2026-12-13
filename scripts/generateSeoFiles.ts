import fs from 'node:fs';
import path from 'node:path';
import { getPorts, lastUpdate } from '../lib/data';
import { countryName, dict, pick } from '../lib/i18n';
import { absoluteUrl, isValidIndexNowKey, localePath, siteUrl } from '../lib/site';
import { LANGS, type Lang } from '../lib/types';
import { loadEnv } from '../worker/util';

/** Erzeugt out/sitemap.xml, out/robots.txt, out/llms.txt (+ IndexNow-Key-Datei) nach `next build`. */

const OUT = path.join(process.cwd(), 'out');
const HREFLANG: Record<Lang, string> = { de: 'de', en: 'en', fr: 'fr', es: 'es', zh: 'zh-Hans', ja: 'ja', ru: 'ru' };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

interface PageDef {
  rest: string;
  lastmod: string;
}

function pages(): PageDef[] {
  const lastmod = lastUpdate();
  return [
    { rest: '', lastmod },
    { rest: 'impressum', lastmod },
    { rest: 'datenschutz', lastmod },
    ...getPorts().map((p) => ({ rest: `port/${p.slug}`, lastmod: p.updatedAt })),
  ];
}

export function allUrls(): string[] {
  return pages().flatMap((p) => LANGS.map((l) => absoluteUrl(localePath(l, p.rest))));
}

function buildSitemap(): string {
  const items = pages().flatMap((page) =>
    LANGS.map((lang) => {
      const alternates = LANGS.map(
        (l) => `    <xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${esc(absoluteUrl(localePath(l, page.rest)))}"/>`,
      ).join('\n');
      return [
        '  <url>',
        `    <loc>${esc(absoluteUrl(localePath(lang, page.rest)))}</loc>`,
        `    <lastmod>${page.lastmod}</lastmod>`,
        `    <changefreq>daily</changefreq>`,
        alternates,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(absoluteUrl(localePath('en', page.rest)))}"/>`,
        '  </url>',
      ].join('\n');
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${items.join('\n')}\n</urlset>\n`;
}

function buildRobots(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl()}/sitemap.xml\n`;
}

function buildLlms(): string {
  const lang: Lang = 'en';
  const d = dict(lang);
  const lines = [
    '# CruisePort Guide',
    '',
    `> ${d.tagline}. Data is refreshed every 24 hours (last update: ${lastUpdate()}). All information is non-binding.`,
    '',
    '## Disclaimer',
    d.disclaimer,
    '',
    '## Languages',
    ...LANGS.map((l) => `- ${l}: ${absoluteUrl(localePath(l))}`),
    '',
    '## Cruise ports (English pages)',
    ...getPorts().map((p) => {
      const sights = p.sights.map((s) => s.name).join(', ');
      return `- [${p.name} (${p.locode}, ${countryName(p.cc, lang)})](${absoluteUrl(localePath(lang, `port/${p.slug}`))}): ${pick(p.features[0], lang)} Sights: ${sights}.`;
    }),
    '',
    '## Legal',
    `- Impressum: ${absoluteUrl(localePath('de', 'impressum'))}`,
    `- Datenschutz: ${absoluteUrl(localePath('de', 'datenschutz'))}`,
    '',
  ];
  return lines.join('\n');
}

function main() {
  loadEnv(); // gleiche .env.local wie `next build` (Site-URL, IndexNow-Key)
  if (!fs.existsSync(OUT)) {
    console.error('[seo] out/ nicht gefunden – zuerst `next build` ausführen.');
    process.exitCode = 1;
    return;
  }
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), buildSitemap());
  fs.writeFileSync(path.join(OUT, 'robots.txt'), buildRobots());
  fs.writeFileSync(path.join(OUT, 'llms.txt'), buildLlms());

  const key = (process.env.INDEXNOW_KEY ?? '').trim();
  let wroteKey = false;
  if (key) {
    if (!isValidIndexNowKey(key)) {
      console.error('[seo] Ungültiger INDEXNOW_KEY (erlaubt: 8–128 Zeichen aus a-z, A-Z, 0-9, "-").');
      process.exitCode = 1;
      return;
    }
    fs.writeFileSync(path.join(OUT, `${key}.txt`), key);
    wroteKey = true;
  }

  const urls = allUrls();
  console.log(`[seo] sitemap.xml (${urls.length} URLs), robots.txt, llms.txt${wroteKey ? ', IndexNow-Key' : ''} -> out/`);
}

// Direktaufruf (npm run build) – Import (indexNowPing) soll nichts ausführen.
if (process.argv[1] && /generateSeoFiles\.(ts|js)$/.test(process.argv[1])) main();
