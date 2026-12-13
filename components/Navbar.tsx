'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LANGS, LANG_LABELS, LANG_NAMES, isLang, type Lang } from '../lib/types';

interface Props {
  lang: Lang;
  labels: { home: string; imprint: string; privacy: string; language: string };
}

export default function Navbar({ lang, labels }: Props) {
  const pathname = usePathname() || `/${lang}/`;
  const segments = pathname.split('/').filter(Boolean);
  const rest = segments.slice(1).join('/');
  const hrefFor = (l: Lang) => (rest ? `/${l}/${rest}/` : `/${l}/`);

  function rememberLanguage(l: Lang) {
    if (!isLang(l)) return;
    // Technisch notwendiges Sprach-Cookie (vom Nutzer aktiv gewählt), 1 Jahr, nur First-Party.
    const secure = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : '';
    document.cookie = `lang=${l}; path=/; max-age=31536000; SameSite=Lax${secure}`;
  }

  return (
    <header className="navbar">
      <div className="container">
        <Link href={`/${lang}/`} className="brand">
          Cruise<span>Port</span> Guide
        </Link>
        <nav className="nav-links" aria-label="Main">
          <Link href={`/${lang}/`}>{labels.home}</Link>
          <Link href={`/${lang}/impressum/`}>{labels.imprint}</Link>
          <Link href={`/${lang}/datenschutz/`}>{labels.privacy}</Link>
          <div className="lang-switch" role="group" aria-label={labels.language}>
            {LANGS.map((l) => (
              <Link
                key={l}
                href={hrefFor(l)}
                hrefLang={l}
                lang={l}
                title={LANG_NAMES[l]}
                aria-current={l === lang ? 'true' : undefined}
                onClick={() => rememberLanguage(l)}
              >
                {LANG_LABELS[l]}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
