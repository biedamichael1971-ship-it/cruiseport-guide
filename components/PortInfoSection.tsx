import { dict, pick } from '../lib/i18n';
import type { Lang, Port } from '../lib/types';

export default function PortInfoSection({ port, lang }: { port: Port; lang: Lang }) {
  const guide = port.guide;
  if (!guide) return null;
  const d = dict(lang);
  const lines = Array.from(new Set(port.calls.map((c) => c.line).filter(Boolean)));

  return (
    <section className="block" aria-labelledby="port-info">
      <h2 id="port-info">{d.portInfoTitle}</h2>

      <div className="grid cols-2">
        <div className="card info-card">
          <h3>{d.centerDistLabel}</h3>
          <p>{pick(guide.centerDist, lang)}</p>
          <h3>{d.transferLabel}</h3>
          <p>{pick(guide.transfer, lang)}</p>
        </div>

        <div className="card info-card">
          <h3>{d.bestTimeLabel}</h3>
          <p>{pick(guide.bestTime, lang)}</p>
          <h3>{d.languageInfoLabel}</h3>
          <p>
            {pick(guide.language, lang)} · <strong>{d.currency}:</strong> {port.currency}
          </p>
        </div>

        <div className="card info-card">
          <h3>{d.entryLabel}</h3>
          <p>{pick(guide.entry, lang)}</p>
        </div>

        <div className="card info-card">
          <h3>{d.luggageLabel}</h3>
          <p>{pick(guide.luggage, lang)}</p>
          <h3>{d.accessibilityLabel}</h3>
          <p>{pick(guide.accessibility, lang)}</p>
        </div>
      </div>

      <h3 style={{ marginTop: '1.5rem' }}>{d.faqTitle}</h3>
      <div className="faq-list">
        <details className="faq-item" open>
          <summary>{d.faqCenterQ(port.name)}</summary>
          <p>
            {pick(guide.centerDist, lang)} {pick(guide.transfer, lang)}
          </p>
        </details>

        <details className="faq-item">
          <summary>{d.faqTerminalsQ(port.name)}</summary>
          <p>{port.terminals.join(' · ')}</p>
        </details>

        <details className="faq-item">
          <summary>{d.faqLinesQ(port.name)}</summary>
          <p>{lines.length > 0 ? lines.join(', ') : d.faqNoLines}</p>
        </details>

        <details className="faq-item">
          <summary>{d.faqEntryQ}</summary>
          <p>
            {pick(guide.entry, lang)} {d.languageInfoLabel}: {pick(guide.language, lang)} · {d.currency}:{' '}
            {port.currency}.
          </p>
        </details>

        <details className="faq-item">
          <summary>{d.faqAccessQ}</summary>
          <p>
            {pick(guide.luggage, lang)} {pick(guide.accessibility, lang)}
          </p>
        </details>
      </div>
    </section>
  );
}
