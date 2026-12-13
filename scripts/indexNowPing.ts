import { isValidIndexNowKey, safeHttpsUrl } from '../lib/site';
import { allUrls } from './generateSeoFiles';
import { loadEnv } from '../worker/util';

/** Sendet alle URLs per IndexNow an Bing/Microsoft Copilot (Key-Datei liegt unter /<KEY>.txt). */
async function main() {
  loadEnv();
  const key = (process.env.INDEXNOW_KEY ?? '').trim();
  const site = safeHttpsUrl(process.env.NEXT_PUBLIC_SITE_URL).replace(/\/+$/, '');
  if (!key || !site) {
    console.log('[indexnow] INDEXNOW_KEY oder gültige https:// NEXT_PUBLIC_SITE_URL fehlt – übersprungen.');
    return;
  }
  if (!isValidIndexNowKey(key)) {
    console.error('[indexnow] Ungültiger INDEXNOW_KEY (erlaubt: 8–128 Zeichen aus a-z, A-Z, 0-9, "-").');
    process.exitCode = 1;
    return;
  }
  const host = new URL(site).host;
  const urlList = allUrls();
  for (let i = 0; i < urlList.length; i += 9000) {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host, key, keyLocation: `${site}/${key}.txt`, urlList: urlList.slice(i, i + 9000) }),
    });
    console.log(`[indexnow] ${res.status} ${res.statusText} (${Math.min(9000, urlList.length - i)} URLs)`);
    if (!res.ok && res.status !== 202) process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error('[indexnow] Fehler:', err);
  process.exitCode = 1;
});
