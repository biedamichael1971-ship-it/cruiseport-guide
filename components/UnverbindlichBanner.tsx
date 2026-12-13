import { dict } from '../lib/i18n';
import type { Lang } from '../lib/types';

function InfoIcon() {
  return (
    <svg className="notice-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="5" r="2" />
      <path d="M12 7v13" />
      <path d="M8 11h8" />
      <path d="M5 15a7 7 0 0 0 14 0" />
    </svg>
  );
}

/**
 * Unverbindlichkeits-Hinweis.
 * - variant "bar": schmaler globaler Top-Banner (Header)
 * - variant "panel": ausführliches maritimes Info-Panel (Hafen-Module, Liegezeiten, Ausflüge, Footer)
 */
export default function UnverbindlichBanner({
  lang,
  variant = 'panel',
  id,
}: {
  lang: Lang;
  variant?: 'bar' | 'panel';
  id?: string;
}) {
  const d = dict(lang);
  if (variant === 'bar') {
    return (
      <div className="notice-bar" role="note" id={id}>
        <div className="container">
          <InfoIcon />
          <span>{d.bannerShort}</span>
        </div>
      </div>
    );
  }
  return (
    <aside className="notice-panel" role="note" id={id}>
      <InfoIcon />
      <div>
        <strong>{d.disclaimerTitle}</strong>
        <p>{d.disclaimer}</p>
      </div>
    </aside>
  );
}
