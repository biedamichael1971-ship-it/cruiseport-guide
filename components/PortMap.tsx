import { dict, formatMoney, pick } from '../lib/i18n';
import type { Lang, Port, Route } from '../lib/types';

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

interface ProjectedPoint {
  x: number;
  y: number;
}

function projectPoints(anchor: [number, number], sightCoords: Array<[number, number]>): ProjectedPoint[] {
  const all = [anchor, ...sightCoords];
  const cosLat = Math.cos((anchor[0] * Math.PI) / 180) || 1;
  const raw = all.map(([lat, lng]) => ({ x: lng * cosLat, y: -lat }));

  const xs = raw.map((p) => p.x);
  const ys = raw.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  const spanX = maxX - minX || 0.01;
  const spanY = maxY - minY || 0.01;

  const padX = 75;
  const padY = 46;
  const width = 600 - padX * 2;
  const height = 270 - padY * 2;

  return raw.map((p) => ({
    x: padX + ((p.x - minX) / spanX) * width,
    y: padY + ((p.y - minY) / spanY) * height,
  }));
}

export default function PortMap({ port, lang }: { port: Port; lang: Lang }) {
  const guide = port.guide;
  if (!guide) return null;

  const d = dict(lang);
  const points = projectPoints(
    guide.anchor,
    guide.sights.map((s) => s.ll),
  );
  const terminalPt = points[0];
  const sightPts = points.slice(1);

  return (
    <section className="block" aria-labelledby="city-map">
      <h2 id="city-map">{d.mapTitle}</h2>
      <p className="map-note">{d.mapNote}</p>

      <div className="card map-card">
        <svg
          className="port-svg"
          viewBox="0 0 600 270"
          role="img"
          aria-label={`${port.name} – ${d.mapTitle}`}
        >
          <defs>
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#e2e8f0" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="600" height="270" rx="10" fill="#f8fafc" />
          <rect width="600" height="270" rx="10" fill="url(#grid)" />

          {/* Kompass Nord */}
          <g transform="translate(565, 28)" aria-hidden="true">
            <circle cx="0" cy="0" r="14" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0b1f3a">
              N
            </text>
          </g>

          {/* Verbindungslinien Terminal -> Sehenswürdigkeiten */}
          {sightPts.map((pt, i) => (
            <line
              key={`line-${i}`}
              x1={terminalPt.x}
              y1={terminalPt.y}
              x2={pt.x}
              y2={pt.y}
              stroke="#0284c7"
              strokeWidth="2"
              strokeDasharray="5 5"
              opacity="0.7"
            />
          ))}

          {/* Terminal-Marker */}
          {(() => {
            const halfW = 56;
            const tDx = terminalPt.x - halfW < 8 ? 8 - (terminalPt.x - halfW) : terminalPt.x + halfW > 592 ? 592 - (terminalPt.x + halfW) : 0;
            return (
              <g transform={`translate(${terminalPt.x}, ${terminalPt.y})`}>
                <circle cx="0" cy="0" r="15" fill="#0b1f3a" stroke="#ffffff" strokeWidth="2.5" />
                <text x="0" y="4" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
                  ⚓
                </text>
                <rect x={-halfW + tDx} y="19" width={halfW * 2} height="18" rx="4" fill="#0b1f3a" opacity="0.92" />
                <text x={tDx} y="31" textAnchor="middle" fontSize="10" fontWeight="600" fill="#ffffff">
                  {d.mapTerminal}
                </text>
              </g>
            );
          })()}

          {/* Sehenswürdigkeiten */}
          {sightPts.map((pt, i) => {
            const label = port.sights[i]?.name ?? `#${i + 1}`;
            const shortLabel = label.length > 26 ? `${label.slice(0, 24)}…` : label;
            const labelY = pt.y > 205 ? -22 : 29;
            const boxY = pt.y > 205 ? -34 : 17;
            const halfW = 78;
            const dx = pt.x - halfW < 8 ? 8 - (pt.x - halfW) : pt.x + halfW > 592 ? 592 - (pt.x + halfW) : 0;
            return (
              <g key={`sight-${i}`} transform={`translate(${pt.x}, ${pt.y})`}>
                <circle cx="0" cy="0" r="13" fill="#0284c7" stroke="#ffffff" strokeWidth="2.5" />
                <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
                  {i + 1}
                </text>
                <rect x={-halfW + dx} y={boxY} width={halfW * 2} height="17" rx="4" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
                <text x={dx} y={labelY} textAnchor="middle" fontSize="10" fontWeight="600" fill="#0f172a">
                  {shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <h3 style={{ marginTop: '1.5rem' }}>{d.transportTitle}</h3>
      <p className="map-note">{d.transportNote}</p>

      <div className="grid cols-2">
        {port.sights.map((sight, idx) => {
          const gs = guide.sights[idx];
          if (!gs) return null;
          return (
            <article key={sight.name} className="card transport-card">
              <div className="transport-head">
                <span className="rank" style={{ background: 'var(--teal)' }}>
                  {idx + 1}
                </span>
                <h3>{sight.name}</h3>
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
