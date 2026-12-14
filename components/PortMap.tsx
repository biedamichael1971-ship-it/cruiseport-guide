import { dict, formatMoney, pick } from '../lib/i18n';
import type { Lang, Port, Route } from '../lib/types';
import InteractivePortMap, { type MapSightItem } from './InteractivePortMap';

function mapsDirUrl(origin: string, destination: string, mode: 'walking' | 'transit' | 'driving'): string {
  const qs = new URLSearchParams({
    api: '1',
    origin,
    destination,
    travelmode: mode,
  });
  return `https://www.google.com/maps/dir/?${qs.toString()}`;
}

function formatRoutePrice(route: Route, currency: string, lang: Lang): string | null {
  if (!route.price) return null;
  const d = dict(lang);
  const [min, max] = route.price;
  if (min === 0 && max === 0) return d.freeLabel;
  if (min === max) return `${d.approxPrice} ${formatMoney(min, currency, lang)}`;
  return `${d.approxPrice} ${formatMoney(min, currency, lang)}–${formatMoney(max, currency, lang)}`;
}

/** Haversine-Luftlinienentfernung in km. */
function haversineKm([lat1, lon1]: [number, number], [lat2, lon2]: [number, number]): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistance(km: number, lang: Lang): string {
  if (km < 1) return `${Math.max(50, Math.round((km * 1000) / 50) * 50)} m`;
  const formatted = new Intl.NumberFormat(lang === 'de' ? 'de-DE' : 'en-US', {
    maximumFractionDigits: km < 10 ? 1 : 0,
  }).format(km);
  return `${formatted} km`;
}

export default function PortMap({ port, lang }: { port: Port; lang: Lang }) {
  const guide = port.guide;
  if (!guide) return null;

  const d = dict(lang);

  const mapSights: MapSightItem[] = port.sights
    .map((sight, idx) => {
      const gs = guide.sights[idx];
      if (!gs) return null;
      const distKm = haversineKm(guide.anchor, gs.ll);
      const firstRoute = gs.routes[0];
      const quickRouteSummary = firstRoute
        ? `${d.modes[firstRoute.mode]} · ${d.approxPrice} ${firstRoute.min} ${d.minutesUnit}`
        : '';
      return {
        index: idx,
        name: sight.name,
        description: pick(sight.text, lang),
        ll: gs.ll,
        distanceKm: distKm,
        distanceLabel: formatDistance(distKm, lang),
        quickRouteSummary,
        walkUrl: mapsDirUrl(guide.pq, gs.q, 'walking'),
        transitUrl: mapsDirUrl(guide.pq, gs.q, 'transit'),
        taxiUrl: mapsDirUrl(guide.pq, gs.q, 'driving'),
      };
    })
    .filter((item): item is MapSightItem => item !== null);

  return (
    <section className="block" aria-labelledby="city-map">
      <h2 id="city-map">{d.mapTitle}</h2>
      <p className="map-note">{d.mapNote}</p>

      <InteractivePortMap
        portName={port.name}
        anchor={guide.anchor}
        portMapsUrl={port.mapsUri}
        terminals={port.terminals}
        sights={mapSights}
        labels={{
          terminalLabel: d.mapTerminal,
          overviewBtn: d.mapOverviewBtn,
          liveMapBtn: d.mapLiveBtn,
          liveMapConsent: d.mapLiveConsent,
          centerAll: d.mapCenterAll,
          airDistance: d.mapAirDistance,
          routeWalk: d.routeWalk,
          routeTransit: d.routeTransit,
          routeTaxi: d.routeTaxi,
          openPortMaps: d.openMapsPort,
          terminalsHeading: d.terminals,
          clickMarkerHint: d.mapClickHint,
        }}
      />

      <h3 style={{ marginTop: '1.5rem' }}>{d.transportTitle}</h3>
      <p className="map-note">{d.transportNote}</p>

      <div className="grid cols-2">
        {port.sights.map((sight, idx) => {
          const gs = guide.sights[idx];
          if (!gs) return null;
          const distLabel = formatDistance(haversineKm(guide.anchor, gs.ll), lang);
          return (
            <article key={sight.name} className="card transport-card">
              <div className="transport-head">
                <span className="rank" style={{ background: 'var(--teal)' }}>
                  {idx + 1}
                </span>
                <h3>{sight.name}</h3>
                <span className="badge" style={{ marginLeft: 'auto' }}>
                  {distLabel}
                </span>
              </div>
              <p className="transport-desc">{pick(sight.text, lang)}</p>

              <ul className="route-list">
                {gs.routes.map((r, rIdx) => {
                  const priceStr = formatRoutePrice(r, port.currency, lang);
                  return (
                    <li key={rIdx} className="route-item">
                      <div className="route-top">
                        <span className="badge">{d.modes[r.mode]}</span>
                        <span className="route-time">
                          {d.approxPrice} {r.min} {d.minutesUnit}
                        </span>
                        {priceStr && <span className="route-price">{priceStr}</span>}
                      </div>
                      {(r.line || r.from || r.to) && (
                        <div className="route-details">
                          {r.line && (
                            <span>
                              <strong>{d.lineLabel}:</strong> {r.line}
                            </span>
                          )}
                          {(r.from || r.to) && (
                            <span>
                              <strong>{d.stopLabel}:</strong> {r.from || d.mapTerminal} → {r.to || sight.name}
                            </span>
                          )}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>

              <div className="route-actions">
                <a
                  className="btn-outline"
                  href={mapsDirUrl(guide.pq, gs.q, 'walking')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {d.routeWalk}
                </a>
                <a
                  className="btn-outline"
                  href={mapsDirUrl(guide.pq, gs.q, 'transit')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {d.routeTransit}
                </a>
                <a
                  className="btn-outline"
                  href={mapsDirUrl(guide.pq, gs.q, 'driving')}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {d.routeTaxi}
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
