import fs from 'node:fs';
import path from 'node:path';
import { buildSeedPorts } from '../data/seedPorts';
import type { Port, Snapshot } from '../lib/types';
import { translatePorts, hasDeepLKey } from './deepl';
import { fetchGoogleData, hasGoogleKey } from './googlePlaces';
import { upsertPortsToSupabase, hasSupabaseConfig } from './supabaseSync';
import { syncExcursions, syncPortCalls } from './syncPortCallsAndExcursions';
import { loadEnv } from './util';

/**
 * 24h-Worker: erzeugt data/generated/ports.snapshot.json für den statischen Build.
 * Läuft ohne API-Keys komplett im Beta-Fallback-Modus (Seed-Daten) und beendet sich mit Code 0.
 */

export const SNAPSHOT_FILE = path.join(process.cwd(), 'data', 'generated', 'ports.snapshot.json');

export function writeSnapshot(ports: Port[], now: Date): void {
  const snapshot: Snapshot = { generatedAt: now.toISOString(), ports };
  fs.mkdirSync(path.dirname(SNAPSHOT_FILE), { recursive: true });
  fs.writeFileSync(SNAPSHOT_FILE, JSON.stringify(snapshot));
}

export async function runDailySync(): Promise<void> {
  loadEnv();
  const now = new Date();
  const ports = buildSeedPorts(now);

  console.log(
    `[sync] Start ${now.toISOString()} – Modus: Google=${hasGoogleKey() ? 'live' : 'fallback'}, ` +
      `DeepL=${hasDeepLKey() ? 'live' : 'fallback'}, Supabase=${hasSupabaseConfig() ? 'live' : 'aus'}`,
  );

  for (const [index, port] of ports.entries()) {
    try {
      if (hasGoogleKey()) {
        const g = await fetchGoogleData(port);
        if (g.placeId) port.googlePlaceId = g.placeId;
        if (g.mapsUri) port.mapsUri = g.mapsUri;
        if (g.reviews.length > 0) port.reviews = g.reviews;
        if (g.shops.length > 0) port.shops = g.shops;
      }
    } catch (err) {
      console.warn(`[sync] ${port.slug}: Google-Daten nicht abrufbar, Fallback aktiv:`, (err as Error).message);
    }

    port.calls = await syncPortCalls(port, index, now);
    port.excursions = await syncExcursions(port);
    port.updatedAt = now.toISOString();
    port.isSeed = port.calls.some((c) => c.isSample) || port.reviews.some((r) => r.isSample);
    console.log(
      `[sync] ${port.slug}: ${port.calls.length} Anläufe, ${port.reviews.length} Reviews, ${port.excursions.length} Ausflüge`,
    );
  }

  const t = await translatePorts(ports);
  if (hasDeepLKey()) console.log(`[sync] DeepL: ${t.sent} neu übersetzt, ${t.cached} aus Hash-Cache`);

  writeSnapshot(ports, now);
  console.log(`[sync] Snapshot geschrieben: ${SNAPSHOT_FILE}`);

  if (hasSupabaseConfig()) {
    try {
      await upsertPortsToSupabase(ports);
      console.log('[sync] Supabase aktualisiert');
    } catch (err) {
      console.warn('[sync] Supabase-Update fehlgeschlagen (Build läuft mit Snapshot weiter):', (err as Error).message);
    }
  }
}

// Direktaufruf: npm run sync
if (process.argv[1] && /dailyPortSync\.(ts|js)$/.test(process.argv[1])) {
  runDailySync().catch((err) => {
    console.error('[sync] Unerwarteter Fehler:', err);
    process.exitCode = 1;
  });
}
