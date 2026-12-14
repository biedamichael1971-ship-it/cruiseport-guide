import { createClient } from '@supabase/supabase-js';
import { LANGS, type Lang, type Port } from '../lib/types';
import { sha256 } from './deepl';
import { env } from './util';

export function hasSupabaseConfig(): boolean {
  return env('SUPABASE_URL') !== '' && env('SUPABASE_SERVICE_ROLE_KEY') !== '';
}

function localized(port: Port, lang: Lang) {
  const pick = (l: Partial<Record<Lang, string>>) => l[lang] ?? l.en ?? l.de ?? '';
  return {
    sights: port.sights.map((s) => ({ name: s.name, text: pick(s.text), maps_uri: s.mapsUri ?? null })),
    features: port.features.map(pick),
    tips: port.tips.map(pick),
    history: port.guide ? pick(port.guide.history) : '',
    rules: port.guide ? port.guide.rules.map(pick) : [],
    shops: port.shops.map((s) => ({ name: s.name, text: pick(s.text), maps_uri: s.mapsUri ?? null })),
  };
}

function check<T>(res: { error: { message: string } | null; data?: T }, what: string): T {
  if (res.error) throw new Error(`${what}: ${res.error.message}`);
  return res.data as T;
}

/** Schreibt die Häfen in Supabase (Service-Role-Key, nur im Worker/CI verwenden). */
export async function upsertPortsToSupabase(ports: Port[]): Promise<void> {
  if (!hasSupabaseConfig()) return;
  const sb = createClient(env('SUPABASE_URL'), env('SUPABASE_SERVICE_ROLE_KEY'), {
    auth: { persistSession: false },
  });

  for (const port of ports) {
    const row = check(
      await sb
        .from('ports')
        .upsert(
          {
            slug: port.slug,
            name: port.name,
            country_code: port.cc,
            locode: port.locode,
            region: port.region,
            timezone: port.tz,
            currency: port.currency,
            google_place_id: port.googlePlaceId ?? null,
            google_maps_uri: port.mapsUri,
            is_seed: port.isSeed,
            updated_at: port.updatedAt,
          },
          { onConflict: 'slug' },
        )
        .select('id')
        .single(),
      `ports ${port.slug}`,
    ) as { id: string };
    const portId = row.id;

    // Übersetzungen (7 Sprachen) inkl. Hash für Änderungserkennung
    const translations = LANGS.map((lang) => {
      const content = localized(port, lang);
      return {
        port_id: portId,
        lang,
        content,
        content_hash: sha256(JSON.stringify(content)),
        updated_at: port.updatedAt,
      };
    });
    check(await sb.from('port_translations').upsert(translations, { onConflict: 'port_id,lang' }), `translations ${port.slug}`);

    // Kind-Tabellen: ersetzen (Daten sind täglich frisch)
    for (const table of ['port_terminals', 'port_calls', 'port_google_reviews', 'port_excursions']) {
      check(await sb.from(table).delete().eq('port_id', portId), `delete ${table} ${port.slug}`);
    }

    if (port.terminals.length) {
      check(
        await sb.from('port_terminals').insert(port.terminals.map((name) => ({ port_id: portId, name }))),
        `terminals ${port.slug}`,
      );
    }
    if (port.calls.length) {
      check(
        await sb.from('port_calls').insert(
          port.calls.map((c) => ({
            port_id: portId,
            ship: c.ship,
            line: c.line,
            terminal: c.terminal,
            call_date: c.date,
            eta: c.eta || null,
            etd: c.etd || null,
            next_port: c.nextPort || null,
            is_sample: c.isSample,
          })),
        ),
        `calls ${port.slug}`,
      );
    }
    if (port.reviews.length) {
      check(
        await sb.from('port_google_reviews').insert(
          port.reviews.map((r) => ({
            port_id: portId,
            rank: r.rank,
            author: r.author,
            rating: r.rating,
            text: r.text,
            google_maps_uri: r.mapsUri,
            publish_time: r.publishTime ?? null,
            is_sample: r.isSample,
          })),
        ),
        `reviews ${port.slug}`,
      );
    }
    if (port.excursions.length) {
      check(
        await sb.from('port_excursions').insert(
          port.excursions.map((e) => ({
            port_id: portId,
            external_id: e.id,
            provider: e.provider,
            topic: e.topic,
            title: e.title ?? null,
            duration_min: e.durationMin ?? null,
            rating: e.rating ?? null,
            review_count: e.reviewCount ?? null,
            price_from: e.priceFrom ?? null,
            currency: e.currency,
            url: e.url ?? null,
            guarantee: e.guarantee,
            is_sample: e.isSample,
          })),
        ),
        `excursions ${port.slug}`,
      );
    }
  }
}
