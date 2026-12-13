import fs from 'node:fs';
import path from 'node:path';
import { buildSeedPorts } from '../data/seedPorts';
import type { Port, Snapshot } from './types';

export const SNAPSHOT_PATH = path.join(process.cwd(), 'data', 'generated', 'ports.snapshot.json');

let cache: Snapshot | null = null;

/**
 * Lädt die Hafendaten für den Build.
 * 1. Live-/Worker-Snapshot (data/generated/ports.snapshot.json), falls vorhanden
 * 2. Beta-Fallback: eingebaute Seed-Daten (Build bricht NIE wegen fehlender API-Keys ab)
 */
export function loadSnapshot(): Snapshot {
  if (cache) return cache;
  try {
    if (fs.existsSync(SNAPSHOT_PATH)) {
      const parsed = JSON.parse(fs.readFileSync(SNAPSHOT_PATH, 'utf8')) as Snapshot;
      if (Array.isArray(parsed.ports) && parsed.ports.length > 0) {
        cache = parsed;
        return cache;
      }
    }
  } catch (err) {
    console.warn('[data] Snapshot nicht lesbar, nutze Seed-Daten:', err);
  }
  const now = new Date();
  cache = { generatedAt: now.toISOString(), ports: buildSeedPorts(now) };
  return cache;
}

export function getPorts(): Port[] {
  return loadSnapshot().ports;
}

export function getPort(slug: string): Port | undefined {
  return getPorts().find((p) => p.slug === slug);
}

export function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
}

export function lastUpdate(): string {
  return loadSnapshot().generatedAt;
}
