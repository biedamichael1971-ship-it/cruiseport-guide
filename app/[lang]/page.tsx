import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CruiseLines from '../../components/CruiseLines';
import PortAndShipSearch, { type SearchEntry } from '../../components/PortAndShipSearch';
import { getPorts, lastUpdate, normalize } from '../../lib/data';
import { countryName, dict, formatDate } from '../../lib/i18n';
import { alternatesFor } from '../../lib/site';
import { LANGS, isLang, type RegionKey } from '../../lib/types';

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const d = dict(lang);
  return {
    title: { absolute: `CruisePort Guide – ${d.heroTitle}` },
    description: d.tagline,
    alternates: alternatesFor(lang),
  };
}

const REGION_ORDER: RegionKey[] = [
  'mediterranean',
  'canary-islands',
  'northern-europe',
  'norwegian-fjords',
  'north-america',
  'caribbean',
  'asia-pacific',
  'middle-east',
];

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = dict(lang);
  const ports = getPorts();

  const entries: SearchEntry[] = ports.map((p) => {
    const ships = Array.from(new Set(p.calls.map((c) => c.ship)));
    const country = countryName(p.cc, lang);
    const regionLabel = d.regions[p.region];
    return {
      slug: p.slug,
      name: p.name,
      country,
      region: p.region,
      regionLabel,
      ships,
      nextShips: ships.slice(0, 2),
      haystack: normalize(
        [p.name, country, regionLabel, p.region, p.locode, d.regions[p.region], ...ships, ...p.terminals].join(' '),
      ),
    };
  });

  const regions = REGION_ORDER.map((key) => ({ key, label: d.regions[key] }));

  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>{d.heroTitle}</h1>
          <p>{d.heroSub}</p>
          <p className="meta">
            <span>
              {d.updated}: {formatDate(lastUpdate(), lang, true)}
            </span>
          </p>
        </div>
      </section>
      <div className="container" style={{ paddingTop: '0.5rem' }}>
        <PortAndShipSearch
          lang={lang}
          entries={entries}
          regions={regions}
          labels={{
            search: d.searchLabel,
            placeholder: d.searchPlaceholder,
            allRegions: d.allRegions,
            noResults: d.noResults,
            nextShips: d.nextShips,
            countOne: d.portsCount(1),
            countMany: d.portsCount(9999).replace('9999', '{n}'),
          }}
        />
        <CruiseLines lang={lang} />
      </div>
    </>
  );
}
