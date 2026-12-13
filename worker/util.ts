import fs from 'node:fs';

/** Lädt .env.local / .env (falls vorhanden). In CI kommen die Variablen aus den GitHub-Secrets. */
export function loadEnv(): void {
  for (const file of ['.env.local', '.env']) {
    try {
      if (fs.existsSync(file)) process.loadEnvFile(file);
    } catch (err) {
      console.warn(`[env] ${file} konnte nicht geladen werden:`, (err as Error).message);
    }
  }
}

export function env(name: string): string {
  return (process.env[name] ?? '').trim();
}

/** fetch mit Timeout; wirft bei HTTP-Fehlern. */
export async function fetchJson<T>(url: string, init: RequestInit = {}, timeoutMs = 20000): Promise<T> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...init, signal: ctrl.signal });
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      throw new Error(`HTTP ${res.status} ${res.statusText} – ${body.slice(0, 200)}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}
