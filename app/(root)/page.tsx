'use client';

import { useEffect } from 'react';
import { LANGS, LANG_NAMES, DEFAULT_LANG, isLang } from '../../lib/types';

/**
 * Fallback für "/" – auf Strato übernimmt normalerweise die .htaccess die
 * Accept-Language-Weiterleitung. Diese Seite deckt lokale Tests und Hosting
 * ohne Apache ab.
 */
export default function RootRedirectPage() {
  useEffect(() => {
    const cookie = document.cookie.match(/(?:^|; )lang=([a-z]{2})/)?.[1];
    const browser = (navigator.language || '').slice(0, 2).toLowerCase();
    const target = cookie && isLang(cookie) ? cookie : isLang(browser) ? browser : DEFAULT_LANG;
    window.location.replace(`/${target}/`);
  }, []);

  return (
    <main style={{ maxWidth: 560, margin: '4rem auto', padding: '0 1rem', textAlign: 'center' }}>
      <h1>CruisePort Guide</h1>
      <p>
        {LANGS.map((l, i) => (
          <span key={l}>
            {i > 0 && ' · '}
            <a href={`/${l}/`} hrefLang={l}>
              {LANG_NAMES[l]}
            </a>
          </span>
        ))}
      </p>
    </main>
  );
}
