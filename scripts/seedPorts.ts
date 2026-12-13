import { buildSeedPorts } from '../data/seedPorts';
import { translatePorts, hasDeepLKey } from '../worker/deepl';
import { SNAPSHOT_FILE, writeSnapshot } from '../worker/dailyPortSync';
import { hasSupabaseConfig, upsertPortsToSupabase } from '../worker/supabaseSync';
import { loadEnv } from '../worker/util';

/**
 * Seed für den sofortigen Beta-Start: Top-25-Häfen inkl. Terminals, Beispiel-Anläufen,
 * Geheimtipps und Review-Platzhaltern.
 *  - schreibt immer den lokalen Snapshot (data/generated/ports.snapshot.json)
 *  - schreibt zusätzlich nach Supabase, falls SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY gesetzt sind
 */
async function main() {
  loadEnv();
  const now = new Date();
  const ports = buildSeedPorts(now);

  if (hasDeepLKey()) {
    const t = await translatePorts(ports);
    console.log(`[seed] DeepL: ${t.sent} neu übersetzt, ${t.cached} aus Cache`);
  }

  writeSnapshot(ports, now);
  console.log(`[seed] ${ports.length} Häfen -> ${SNAPSHOT_FILE}`);

  if (hasSupabaseConfig()) {
    await upsertPortsToSupabase(ports);
    console.log('[seed] Supabase befüllt.');
  } else {
    console.log('[seed] Supabase nicht konfiguriert – nur lokaler Snapshot erzeugt.');
  }
}

main().catch((err) => {
  console.error('[seed] Fehler:', err);
  process.exitCode = 1;
});
