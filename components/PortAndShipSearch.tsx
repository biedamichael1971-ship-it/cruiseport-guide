'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { Lang } from '../lib/types';

export interface SearchEntry {
  slug: string;
  name: string;
  country: string;
  region: string;
  regionLabel: string;
  /** Alle bekannten Schiffe, die den Hafen anlaufen */
  ships: string[];
  /** Kurzliste der nächsten Schiffe (Anzeige) */
  nextShips: string[];
  /** Vorab normalisierter Suchtext */
  haystack: string;
}

interface Props {
  lang: Lang;
  entries: SearchEntry[];
  regions: Array<{ key: string; label: string }>;
  labels: {
    search: string;
    placeholder: string;
    allRegions: string;
    noResults: string;
    nextShips: string;
    countOne: string;
    countMany: string; // enthält "{n}"
  };
}

function normalize(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export default function PortAndShipSearch({ lang, entries, regions, labels }: Props) {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('all');

  const results = useMemo(() => {
    const q = normalize(query);
    return entries.filter(
      (e) => (region === 'all' || e.region === region) && (q === '' || e.haystack.includes(q)),
    );
  }, [entries, query, region]);

  return (
    <div>
      <div className="search-box">
        <label htmlFor="port-search" className="sr-only">
          {labels.search}
        </label>
        <div className="search-row">
          <input
            id="port-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.placeholder}
            autoComplete="off"
            aria-controls="port-results"
          />
          <select
            aria-label={labels.allRegions}
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          >
            <option value="all">{labels.allRegions}</option>
            {regions.map((r) => (
              <option key={r.key} value={r.key}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
        <div aria-live="polite">
          <span className="badge">
            {results.length === 1
              ? labels.countOne
              : labels.countMany.replace('{n}', String(results.length))}
          </span>
        </div>
      </div>

      <div id="port-results" style={{ marginTop: '1.25rem' }}>
        {results.length === 0 ? (
          <p>{labels.noResults}</p>
        ) : (
          <div className="grid ports">
            {results.map((e) => (
              <Link key={e.slug} href={`/${lang}/port/${e.slug}/`} className="card port-card">
                <h3>{e.name}</h3>
                <div className="sub">
                  {e.country} · {e.regionLabel}
                </div>
                {e.nextShips.length > 0 && (
                  <div className="ships">
                    <strong>{labels.nextShips}:</strong> {e.nextShips.join(', ')}
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
