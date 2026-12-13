'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import type { Lang } from '../lib/types';

interface Props {
  lang: Lang;
  text: string;
  ok: string;
  more: string;
}

const KEY = 'cp_notice_ack';

/** Schlanker Hinweis-Banner: nur technisch notwendige Speicherung, keine Tracking-Cookies. */
export default function CookieNotice({ lang, text, ok, more }: Props) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  function acknowledge() {
    try {
      window.localStorage.setItem(KEY, '1');
    } catch {
      /* Speicher nicht verfügbar – Banner nur für diese Sitzung ausblenden */
    }
    setVisible(false);
  }

  return (
    <div className="cookie-notice" role="region" aria-label="Cookie notice">
      <div className="container">
        <p>
          {text}{' '}
          <Link href={`/${lang}/datenschutz/`}>{more}</Link>
        </p>
        <button type="button" className="btn secondary" onClick={acknowledge}>
          {ok}
        </button>
      </div>
    </div>
  );
}
