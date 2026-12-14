import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import CruiseLines from '../../../../components/CruiseLines';
import CustomerTips from '../../../../components/CustomerTips';
import PortInfoSection from '../../../../components/PortInfoSection';
import PortMap from '../../../../components/PortMap';
import UnverbindlichBanner from '../../../../components/UnverbindlichBanner';
import {
  AFFILIATE_REL,
  buildAffiliateLink,
  portAffiliateLinks,
  withAffiliateParams,
} from '../../../../lib/affiliateLinks';
import { getPort, getPorts } from '../../../../lib/data';
import { LOCALES, countryName, dict, formatDate, formatDuration, formatPrice, pick } from '../../../../lib/i18n';
import { OG_LOCALE, SITE_NAME, absoluteUrl, alternatesFor, jsonLdString, localePath, safeHttpsUrl } from '../../../../lib/site';
import { LANGS, isLang, type Excursion, type Lang, type Port } from '../../../../lib/types';

export const dynamicParams = false;

export function generateStaticParams() {
  const ports = getPorts();
  return LANGS.flatMap((lang) => ports.map((p) => ({ lang, slug: p.slug })));
}

function upcomingShips(port: Port, max = 3): string[] {
  return Array.from(new Set(port.calls.map((c) => c.ship))).slice(0, max);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const port = getPort(slug);
  if (!isLang(lang) || !port) return {};
  const d = dict(lang);
  const date = formatDate(port.updatedAt, lang);
  const country = countryName(port.cc, lang);
  const ships = upcomingShips(port);
  const title = `${port.name} – ${d.nextShips} & ${d.sightsTitle} (${date})`;
  const description = `${date} · ${d.aiText({
    name: port.name,
    country,
    locode: port.locode,
    terminals: port.terminals.length,
    ships,
  })}`;
  return {
    title,
    description,
    alternates: alternatesFor(lang, `port/${slug}`),
    openGraph: {
      title,
      description,
      type: 'article',
      siteName: SITE_NAME,
      locale: OG_LOCALE[lang],
      modifiedTime: port.updatedAt,
      url: localePath(lang, `port/${slug}`),
    },
  };
}

function Stars({ value }: { value: number }) {
  const full = Math.round(value);
  return (
    <span className="stars" role="img" aria-label={`${value.toFixed(1)} / 5`}>
      {'★'.repeat(full)}
      {'☆'.repeat(Math.max(0, 5 - full))}
    </span>
  );
}

function excursionUrl(port: Port, ex: Excursion, lang: Lang): string {
  const direct = ex.url ? withAffiliateParams(ex.provider, ex.url, port.slug) : '';
  return direct || buildAffiliateLink(ex.provider, lang, port.name, { campaign: port.slug, topic: ex.topic });
}

export default async function PortPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const port = getPort(slug);
  if (!isLang(lang) || !port) notFound();

  const d = dict(lang);
  const country = countryName(port.cc, lang);
  const ships = upcomingShips(port);
  const links = portAffiliateLinks(lang, port.name, port.slug);
  const calls = [...port.calls].sort((a, b) => (a.date + a.eta).localeCompare(b.date + b.eta));
  const hasSampleCalls = calls.some((c) => c.isSample);
  const hasSampleExc = port.excursions.some((e) => e.isSample);
  const hasLiveReviews = port.reviews.some((r) => !r.isSample);
  const hasSampleReviews = port.reviews.some((r) => r.isSample);
  const reviews = [...port.reviews].sort((a, b) => a.rank - b.rank).slice(0, 5);
  const pageUrl = absoluteUrl(localePath(lang, `port/${slug}`));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: port.name,
      description: d.aiText({ name: port.name, country, locode: port.locode, terminals: port.terminals.length, ships }),
      url: pageUrl,
      address: { '@type': 'PostalAddress', addressCountry: port.cc },
      touristType: 'Cruise passengers',
      includesAttraction: port.sights.map((s) => ({
        '@type': 'TouristAttraction',
        name: s.name,
        description: pick(s.text, lang),
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${port.name} – ${d.nextShips} & ${d.sightsTitle}`,
      inLanguage: lang,
      dateModified: port.updatedAt,
      datePublished: port.updatedAt,
      mainEntityOfPage: pageUrl,
      author: { '@type': 'Organization', name: SITE_NAME },
      publisher: { '@type': 'Organization', name: SITE_NAME },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: d.sightsTitle,
      itemListElement: port.sights.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: s.name,
      })),
    },
  ];

  return (
    <>
      {jsonLd.map((entry, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(entry) }} />
      ))}

      <section className="hero">
        <div className="container">
          <h1>{port.name}</h1>
          <p>
            {country} · {d.regions[port.region]}
          </p>
          <p className="meta">
            <span>
              {d.locode}: {port.locode}
            </span>
            <span>
              {d.updated}: <time dateTime={port.updatedAt}>{formatDate(port.updatedAt, lang, true)}</time>
            </span>
            {safeHttpsUrl(port.mapsUri) && (
              <a href={safeHttpsUrl(port.mapsUri)} target="_blank" rel="noopener noreferrer" style={{ color: '#bae6fd' }}>
                {d.openMapsPort}
              </a>
            )}
          </p>
        </div>
      </section>

      <div className="container">
        <dl className="quick-facts">
          <div className="fact">
            <dt>{d.country}</dt>
            <dd>{country}</dd>
          </div>
          <div className="fact">
            <dt>{d.locode}</dt>
            <dd>{port.locode}</dd>
          </div>
          <div className="fact">
            <dt>{d.terminals}</dt>
            <dd>{port.terminals.length}</dd>
          </div>
          <div className="fact">
            <dt>{d.currency}</dt>
            <dd>{port.currency}</dd>
          </div>
          <div className="fact">
            <dt>{d.timezone}</dt>
            <dd>{port.tz}</dd>
          </div>
        </dl>

        <div className="ai-box">
          <h2>{d.aiTitle}</h2>
          <p>
            {d.aiText({
              name: port.name,
              country,
              locode: port.locode,
              terminals: port.terminals.length,
              ships,
            })}
          </p>
        </div>

        <nav className="anchor-nav" aria-label={d.anchorNavLabel}>
          <a href="#berths">{d.navBerths}</a>
          <a href="#excursions">{d.navExcursions}</a>
          <a href="#discover">{d.navDiscover}</a>
          <a href="#port-info">{d.navPortInfo}</a>
          <a href="#city-map">{d.navMap}</a>
          <a href="#history-extra">{d.navHistory}</a>
          <a href="#reviews">{d.navReviews}</a>
          <a href="#customer-tips">{d.navCustomerTips}</a>
          <a href="#cruise-lines">{d.navCruises}</a>
        </nav>

        <UnverbindlichBanner lang={lang} variant="panel" id="disclaimer-berths" />

        <section className="block" aria-labelledby="berths">
          <h2 id="berths">{d.berthsTitle}</h2>
          {hasSampleCalls && <p><span className="badge sample">{d.sampleNote}</span></p>}
          {calls.length === 0 ? (
            <p>{d.noCalls}</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>{d.date}</th>
                    <th>{d.ship}</th>
                    <th>{d.line}</th>
                    <th>{d.terminal}</th>
                    <th>{d.eta}</th>
                    <th>{d.etd}</th>
                    <th>{d.nextPort}</th>
                  </tr>
                </thead>
                <tbody>
                  {calls.map((c) => (
                    <tr key={`${c.date}-${c.ship}`}>
                      <td>{formatDate(c.date, lang)}</td>
                      <td>
                        <strong>{c.ship}</strong>
                      </td>
                      <td>{c.line}</td>
                      <td>{c.terminal}</td>
                      <td>{c.eta}</td>
                      <td>{c.etd}</td>
                      <td>
                        {c.nextPort ? (
                          c.nextPortSlug ? (
                            <Link href={`/${lang}/port/${c.nextPortSlug}/`}>{c.nextPort}</Link>
                          ) : (
                            c.nextPort
                          )
                        ) : (
                          '–'
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="block" aria-labelledby="excursions">
          <h2 id="excursions">{d.excTitle}</h2>
          <UnverbindlichBanner lang={lang} variant="panel" id="disclaimer-excursions" />
          <p>{d.excIntro}</p>
          {hasSampleExc && <p><span className="badge sample">{d.sampleNote}</span></p>}
          <div className="grid cols-3">
            {port.excursions.map((ex) => (
              <article key={ex.id} className="card excursion">
                <h3>{pick(ex.title, lang) || d.excursionTitle(ex.topic, port.name)}</h3>
                <div className="meta">
                  {ex.durationMin ? (
                    <span>
                      {d.duration}: {formatDuration(ex.durationMin, d)}
                    </span>
                  ) : null}
                  {ex.rating ? (
                    <span>
                      <Stars value={ex.rating} /> {ex.rating.toFixed(1)}
                      {ex.reviewCount ? ` (${ex.reviewCount})` : ''}
                    </span>
                  ) : null}
                </div>
                {ex.guarantee && <span className="badge good">✓ {d.guarantee}</span>}
                {ex.priceFrom ? (
                  <div className="price">
                    <small>{d.from} </small>
                    {formatPrice(ex.priceFrom, ex.currency, lang)}
                    {ex.isSample && <small> ({d.indicativePrice})</small>}
                  </div>
                ) : null}
                <a className="btn" href={excursionUrl(port, ex, lang)} target="_blank" rel={AFFILIATE_REL}>
                  {d.book} · {ex.provider === 'getyourguide' ? 'GetYourGuide' : 'Viator'}
                </a>
              </article>
            ))}
          </div>
          <div className="btn-row">
            <a className="btn" href={links.getyourguide} target="_blank" rel={AFFILIATE_REL}>
              {d.seeAllGyg(port.name)}
            </a>
            <a className="btn secondary" href={links.viator} target="_blank" rel={AFFILIATE_REL}>
              {d.seeAllViator(port.name)}
            </a>
          </div>
        </section>

        <section className="block" aria-labelledby="discover">
          <h2 id="discover">
            {d.sightsTitle} · {d.featuresTitle} · {d.shopsTitle} · {d.tipsTitle}
          </h2>
          <div className="grid cols-2">
            <div className="card">
              <h3>{d.sightsTitle}</h3>
              <ul className="list">
                {port.sights.map((s) => (
                  <li key={s.name}>
                    <strong>{s.name}</strong>
                    <br />
                    {pick(s.text, lang)}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3>{d.featuresTitle}</h3>
              <ul className="list">
                {port.features.map((f, i) => (
                  <li key={i}>{pick(f, lang)}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h3>{d.shopsTitle}</h3>
              <ul className="list">
                {port.shops.map((s) => {
                  const shopUri = safeHttpsUrl(s.mapsUri);
                  return (
                    <li key={s.name}>
                      <strong>
                        {shopUri ? (
                          <a href={shopUri} target="_blank" rel="noopener noreferrer">
                            {s.name}
                          </a>
                        ) : (
                          s.name
                        )}
                      </strong>
                      <br />
                      {pick(s.text, lang)}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="card">
              <h3>{d.tipsTitle}</h3>
              <ul className="list">
                {port.tips.map((t, i) => (
                  <li key={i}>{pick(t, lang)}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="block" aria-labelledby="reviews">
          <h2 id="reviews">{d.reviewsTitle}</h2>
          {hasSampleReviews && (
            <p>
              <span className="badge sample">{d.sampleReviewNote}</span>
            </p>
          )}
          <div className="grid cols-5">
            {reviews.map((r) => {
              const reviewUri = safeHttpsUrl(r.mapsUri);
              return (
                <article key={r.rank} className="card review">
                  <div className="head">
                    <span className="rank">#{r.rank}</span>
                    <span>
                      <Stars value={r.rating} /> {r.rating.toFixed(1)}
                    </span>
                  </div>
                  <p>
                    {r.isSample ? d.sampleReviewText[(r.rank - 1) % d.sampleReviewText.length] : pick(r.text, lang)}
                  </p>
                  <small>{r.author || d.reviewAuthor}</small>
                  {reviewUri && (
                    <>
                      <br />
                      <a href={reviewUri} target="_blank" rel="noopener noreferrer">
                        {d.openMaps}
                      </a>
                    </>
                  )}
                </article>
              );
            })}
          </div>
          {hasLiveReviews && <p className="google-note">{d.poweredBy}</p>}
        </section>

        <PortInfoSection port={port} lang={lang} />

        <PortMap port={port} lang={lang} />

        {port.guide && (
          <section className="block" aria-labelledby="history-extra">
            <h2 id="history-extra">{d.historyTitle}</h2>
            <div className="grid cols-2">
              <div className="card">
                <h3>{d.historyLabel}</h3>
                <p>{pick(port.guide.history, lang)}</p>
                <p className="emergency-badge">
                  <strong>{d.emergencyLabel}:</strong> <span>{port.guide.emergency}</span>
                </p>
              </div>
              <div className="card">
                <h3>{d.rulesLabel}</h3>
                <ul className="list">
                  {port.guide.rules.map((rule, i) => (
                    <li key={i}>{pick(rule, lang)}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        <CustomerTips
          portSlug={port.slug}
          portName={port.name}
          lang={lang}
          locale={LOCALES[lang]}
          labels={{
            title: d.customerTipsTitle,
            intro: d.customerTipsIntro,
            empty: d.customerTipsEmpty,
            slotsTemplate: d.customerTipsSlots(9991, 9992).replace('9991', '{used}').replace('9992', '{max}'),
            fullNote: d.customerTipsFullNote,
            formTitle: d.customerTipsFormTitle,
            nameLabel: d.customerTipsNameLabel,
            namePlaceholder: d.customerTipsNamePlaceholder,
            textLabel: d.customerTipsTextLabel,
            textPlaceholder: d.customerTipsTextPlaceholder,
            submit: d.customerTipsSubmit,
            submitting: d.customerTipsSubmitting,
            noLoginNote: d.customerTipsNoLoginNote,
            success: d.customerTipsSuccess,
            errorValidation: d.customerTipsErrorValidation,
            errorGeneric: d.customerTipsErrorGeneric,
            setupNote: d.customerTipsSetupNote,
            loading: d.customerTipsLoading,
          }}
        />

        <CruiseLines lang={lang} callingLines={calls.map((c) => c.line)} />
      </div>
    </>
  );
}
