import { AFFILIATE_REL } from '../lib/affiliateLinks';
import { cruisePartnerTagline, getCruisePartners } from '../lib/cruiseLines';
import { dict } from '../lib/i18n';
import type { Lang } from '../lib/types';

export default function CruiseLines({
  lang,
  callingLines = [],
}: {
  lang: Lang;
  callingLines?: string[];
}) {
  const d = dict(lang);
  const partners = getCruisePartners(callingLines);

  return (
    <section className="block" aria-labelledby="cruise-lines">
      <h2 id="cruise-lines">{d.cruiseTitle}</h2>
      <p className="map-note">{d.cruiseIntro}</p>
      <div className="grid cols-3">
        {partners.map((p) => (
          <article key={p.id} className="card cruise-card" style={{ borderTop: `4px solid ${p.accent}` }}>
            <div className="cruise-head">
              <span className="badge sample">{d.cruiseBadge}</span>
              {p.callsAtPort && <span className="badge good">✓ {d.cruiseCallsHere}</span>}
            </div>
            <h3>{p.name}</h3>
            <p className="cruise-tagline">{cruisePartnerTagline(p, lang)}</p>
            <a className="btn secondary" href={p.url} target="_blank" rel={AFFILIATE_REL}>
              {d.cruiseCta}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
