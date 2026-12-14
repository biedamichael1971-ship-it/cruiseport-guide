import { buildSampleCalls, buildSampleExcursions } from '../data/seedPorts';
import { safeHttpsUrl } from '../lib/site';
import type { Excursion, Port, PortCall } from '../lib/types';
import { env, fetchJson } from './util';

/**
 * Liegezeiten & Ausflüge.
 * Jede Funktion wirft NIE: Bei fehlenden Keys oder API-Fehlern wird der Beta-Fallback
 * (realistische Seed-Daten + Deep-Links aus lib/affiliateLinks.ts) geliefert.
 */

const GUARANTEE_RE = /(return to (the )?ship|back (to|on) (the )?(ship|time)|ship (departure )?guarantee|cruise(r)? guarantee|on[- ]time return)/i;

// ---------------------------------------------------------------- Liegezeiten

/**
 * Erwartetes JSON des Liegezeiten-Endpunkts (PORT_CALLS_API_URL?locode=XXXXX):
 * [{ "ship": "AIDAnova", "line": "AIDA Cruises", "terminal": "Terminal A",
 *    "date": "2026-12-05", "eta": "07:00", "etd": "17:00" }]
 * Bearer-Token optional über PORT_CALLS_API_KEY.
 */
interface RawCall {
  ship?: string;
  line?: string;
  terminal?: string;
  date?: string;
  eta?: string;
  etd?: string;
  nextPort?: string;
  next_port?: string;
}

export async function syncPortCalls(port: Port, portIndex: number, now: Date): Promise<PortCall[]> {
  const url = env('PORT_CALLS_API_URL');
  if (url) {
    try {
      const sep = url.includes('?') ? '&' : '?';
      const raw = await fetchJson<RawCall[] | { calls: RawCall[] }>(`${url}${sep}locode=${port.locode}`, {
        headers: env('PORT_CALLS_API_KEY') ? { Authorization: `Bearer ${env('PORT_CALLS_API_KEY')}` } : {},
      });
      const list = Array.isArray(raw) ? raw : raw.calls;
      const calls = (list ?? [])
        .filter((c) => c.ship && c.date && /^\d{4}-\d{2}-\d{2}$/.test(c.date))
        .map<PortCall>((c) => ({
          ship: c.ship as string,
          line: c.line ?? '',
          terminal: c.terminal ?? port.terminals[0] ?? '',
          date: c.date as string,
          eta: c.eta ?? '',
          etd: c.etd ?? '',
          nextPort: (c.nextPort ?? c.next_port ?? '').trim() || undefined,
          isSample: false,
        }))
        .sort((a, b) => (a.date + a.eta).localeCompare(b.date + b.eta))
        .slice(0, 30);
      if (calls.length > 0) return calls;
    } catch (err) {
      console.warn(`[calls] ${port.slug}: API-Fehler, nutze Fallback:`, (err as Error).message);
    }
  }
  return buildSampleCalls(portIndex, port.terminals, now, port.region, port.slug);
}

// ---------------------------------------------------------------- Ausflüge

interface ViatorProduct {
  productCode?: string;
  title?: string;
  description?: string;
  productUrl?: string;
  reviews?: { totalReviews?: number; combinedAverageRating?: number };
  duration?: { fixedDurationInMinutes?: number; variableDurationFromMinutes?: number };
  pricing?: { summary?: { fromPrice?: number }; currency?: string };
}

async function fetchViator(port: Port): Promise<Excursion[]> {
  const key = env('VIATOR_API_KEY');
  if (!key) return [];
  const res = await fetchJson<{ products?: { results?: ViatorProduct[] } }>('https://api.viator.com/partner/search/freetext', {
    method: 'POST',
    headers: {
      'exp-api-key': key,
      Accept: 'application/json;version=2.0',
      'Accept-Language': 'en-US',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      searchTerm: `${port.name} shore excursion`,
      searchTypes: [{ searchType: 'PRODUCTS', pagination: { start: 1, count: 3 } }],
      currency: 'EUR',
    }),
  });
  return (res.products?.results ?? [])
    .filter((p) => p.productCode && p.title && safeHttpsUrl(p.productUrl))
    .slice(0, 3)
    .map<Excursion>((p) => ({
      id: `viator-${p.productCode}`,
      provider: 'viator',
      topic: 'shore',
      title: { en: p.title as string },
      durationMin: p.duration?.fixedDurationInMinutes ?? p.duration?.variableDurationFromMinutes,
      rating: p.reviews?.combinedAverageRating,
      reviewCount: p.reviews?.totalReviews,
      priceFrom: p.pricing?.summary?.fromPrice,
      currency: p.pricing?.currency ?? 'EUR',
      url: safeHttpsUrl(p.productUrl),
      guarantee: GUARANTEE_RE.test(`${p.title} ${p.description ?? ''}`),
      isSample: false,
    }));
}

interface GygTour {
  tour_id?: number;
  title?: string;
  abstract?: string;
  overall_rating?: number;
  number_of_ratings?: number;
  url?: string;
  price?: { values?: { amount?: number } };
  duration?: number; // Stunden (best effort)
}

async function fetchGetYourGuide(port: Port): Promise<Excursion[]> {
  const key = env('GYG_API_KEY');
  if (!key) return [];
  const qs = new URLSearchParams({
    q: `${port.name} shore excursion`,
    cnt_language: 'en',
    currency: 'EUR',
    limit: '3',
  });
  const res = await fetchJson<{ data?: { tours?: GygTour[] } }>(`https://api.getyourguide.com/1/tours?${qs}`, {
    headers: { 'X-ACCESS-TOKEN': key, Accept: 'application/json' },
  });
  return (res.data?.tours ?? [])
    .filter((t) => t.tour_id && t.title)
    .slice(0, 3)
    .map<Excursion>((t) => ({
      id: `gyg-${t.tour_id}`,
      provider: 'getyourguide',
      topic: 'shore',
      title: { en: t.title as string },
      durationMin: t.duration ? Math.round(t.duration * 60) : undefined,
      rating: t.overall_rating,
      reviewCount: t.number_of_ratings,
      priceFrom: t.price?.values?.amount,
      currency: 'EUR',
      url: safeHttpsUrl(t.url) || `https://www.getyourguide.com/-t${t.tour_id}/`,
      guarantee: GUARANTEE_RE.test(`${t.title} ${t.abstract ?? ''}`),
      isSample: false,
    }));
}

export async function syncExcursions(port: Port): Promise<Excursion[]> {
  const live: Excursion[] = [];
  for (const [name, fn] of [
    ['viator', fetchViator],
    ['getyourguide', fetchGetYourGuide],
  ] as const) {
    try {
      live.push(...(await fn(port)));
    } catch (err) {
      console.warn(`[excursions] ${port.slug}/${name}: API-Fehler:`, (err as Error).message);
    }
  }
  // Fallback: Deep-Link-Karten (werden zur Renderzeit aus lib/affiliateLinks.ts erzeugt)
  return live.length > 0 ? live : buildSampleExcursions(port.slug);
}
