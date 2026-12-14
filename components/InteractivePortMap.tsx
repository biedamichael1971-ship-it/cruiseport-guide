'use client';

import 'leaflet/dist/leaflet.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import type * as LeafletNS from 'leaflet';

export interface MapSightItem {
  index: number;
  name: string;
  description: string;
  ll: [number, number];
  distanceKm: number;
  distanceLabel: string;
  quickRouteSummary: string;
  walkUrl: string;
  transitUrl: string;
  taxiUrl: string;
}

export interface InteractiveMapLabels {
  terminalLabel: string;
  overviewBtn: string;
  liveMapBtn: string;
  liveMapConsent: string;
  centerAll: string;
  airDistance: string;
  routeWalk: string;
  routeTransit: string;
  routeTaxi: string;
  openPortMaps: string;
  terminalsHeading: string;
  clickMarkerHint: string;
}

interface Props {
  portName: string;
  anchor: [number, number];
  portMapsUrl: string;
  terminals: string[];
  sights: MapSightItem[];
  labels: InteractiveMapLabels;
}

interface ProjectedPoint {
  x: number;
  y: number;
}

function projectOverview(anchor: [number, number], sights: MapSightItem[]) {
  const all: Array<[number, number]> = [anchor, ...sights.map((s) => s.ll)];
  const cosLat = Math.cos((anchor[0] * Math.PI) / 180) || 1;
  const raw = all.map(([lat, lng]) => ({ x: lng * cosLat, y: -lat }));

  const xs = raw.map((p) => p.x);
  const ys = raw.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  const spanX = Math.max(maxX - minX, 0.004);
  const spanY = Math.max(maxY - minY, 0.004);

  // Einheitliche Skalierung, damit Proportionen & Maßstab realistisch bleiben
  const padX = 92;
  const padY = 58;
  const boxW = 680 - padX * 2;
  const boxH = 340 - padY * 2;
  const scale = Math.min(boxW / spanX, boxH / spanY);

  const usedW = spanX * scale;
  const usedH = spanY * scale;
  const offX = padX + (boxW - usedW) / 2;
  const offY = padY + (boxH - usedH) / 2;

  const points: ProjectedPoint[] = raw.map((p) => ({
    x: offX + (p.x - minX) * scale,
    y: offY + (p.y - minY) * scale,
  }));

  // 1 Grad Breite ≈ 111,32 km -> Maßstabsbalken berechnen
  const kmPerPx = 111.32 / scale;
  const targetKm = kmPerPx * 95;
  const niceSteps = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100];
  const barKm = niceSteps.find((s) => s >= targetKm * 0.65) ?? niceSteps[niceSteps.length - 1];
  const barPx = Math.max(40, Math.min(140, barKm / kmPerPx));
  const barLabel = barKm < 1 ? `${Math.round(barKm * 1000)} m` : `${barKm} km`;

  return { points, barPx, barLabel };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatCoord(lat: number, lng: number): string {
  const ns = lat >= 0 ? 'N' : 'S';
  const ew = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(3)}° ${ns}, ${Math.abs(lng).toFixed(3)}° ${ew}`;
}

export default function InteractivePortMap({ portName, anchor, portMapsUrl, terminals, sights, labels }: Props) {
  const [mode, setMode] = useState<'overview' | 'live'>('overview');
  const [selected, setSelected] = useState<number | 'terminal'>(sights.length > 0 ? 0 : 'terminal');
  const [mapReady, setMapReady] = useState(false);

  const mapElRef = useRef<HTMLDivElement | null>(null);
  const leafletRef = useRef<typeof LeafletNS | null>(null);
  const mapRef = useRef<LeafletNS.Map | null>(null);
  const markersRef = useRef<Map<string, LeafletNS.Marker>>(new Map());
  const boundsRef = useRef<LeafletNS.LatLngBounds | null>(null);

  const { points, barPx, barLabel } = useMemo(() => projectOverview(anchor, sights), [anchor, sights]);
  const terminalPt = points[0];
  const sightPts = points.slice(1);

  // Leaflet-Karte erst nach aktivem Klick auf "Interaktive Straßen- & Fjordkarte" laden (DSGVO 2-Klick)
  useEffect(() => {
    if (mode !== 'live' || !mapElRef.current) return;

    let cancelled = false;
    setMapReady(false);

    (async () => {
      const L = (await import('leaflet')).default;
      if (cancelled || !mapElRef.current) return;

      leafletRef.current = L;

      const map = L.map(mapElRef.current, {
        center: anchor,
        zoom: 13,
        scrollWheelZoom: false,
      });
      mapRef.current = map;

      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
      }).addTo(map);

      const boundsPoints: Array<[number, number]> = [anchor];
      markersRef.current.clear();

      // Gestrichelte Routenlinien vom Terminal zu den Sehenswürdigkeiten
      for (const s of sights) {
        boundsPoints.push(s.ll);
        L.polyline([anchor, s.ll], {
          color: '#0284c7',
          weight: 2.5,
          dashArray: '6 6',
          opacity: 0.78,
        }).addTo(map);
      }

      // Terminal-Marker
      const termIcon = L.divIcon({
        className: 'leaflet-port-pin-wrap',
        html: `<div class="leaflet-port-pin terminal" title="${escapeHtml(labels.terminalLabel)}">⚓</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -18],
      });
      const termMarker = L.marker(anchor, { icon: termIcon, zIndexOffset: 200 }).addTo(map);
      termMarker.bindPopup(
        `<div class="leaflet-port-popup">
          <strong>⚓ ${escapeHtml(portName)} – ${escapeHtml(labels.terminalLabel)}</strong>
          <p>${escapeHtml(terminals.join(' · '))}</p>
          <a href="${escapeHtml(portMapsUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels.openPortMaps)}</a>
        </div>`,
      );
      termMarker.on('click', () => setSelected('terminal'));
      markersRef.current.set('terminal', termMarker);

      // Sehenswürdigkeiten-Marker
      for (const s of sights) {
        const sightIcon = L.divIcon({
          className: 'leaflet-port-pin-wrap',
          html: `<div class="leaflet-port-pin sight" title="${escapeHtml(s.name)}">${s.index + 1}</div>`,
          iconSize: [30, 30],
          iconAnchor: [15, 15],
          popupAnchor: [0, -16],
        });
        const marker = L.marker(s.ll, { icon: sightIcon, zIndexOffset: 100 }).addTo(map);
        marker.bindPopup(
          `<div class="leaflet-port-popup">
            <strong>#${s.index + 1} ${escapeHtml(s.name)}</strong>
            <div class="leaflet-popup-dist">${escapeHtml(labels.airDistance)}: ${escapeHtml(s.distanceLabel)}</div>
            <p>${escapeHtml(s.description)}</p>
            <div class="leaflet-popup-links">
              <a href="${escapeHtml(s.walkUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels.routeWalk)}</a>
              <a href="${escapeHtml(s.transitUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels.routeTransit)}</a>
              <a href="${escapeHtml(s.taxiUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels.routeTaxi)}</a>
            </div>
          </div>`,
        );
        marker.on('click', () => setSelected(s.index));
        markersRef.current.set(String(s.index), marker);
      }

      const bounds = L.latLngBounds(boundsPoints);
      boundsRef.current = bounds;
      map.fitBounds(bounds, { padding: [46, 46], maxZoom: 15 });
      setMapReady(true);
    })();

    return () => {
      cancelled = true;
      markersRef.current.clear();
      boundsRef.current = null;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [mode, anchor, portName, portMapsUrl, terminals, sights, labels]);

  function focusMarker(target: number | 'terminal') {
    setSelected(target);
    if (mode !== 'live' || !mapRef.current) return;
    const key = target === 'terminal' ? 'terminal' : String(target);
    const marker = markersRef.current.get(key);
    if (marker) {
      const ll = marker.getLatLng();
      mapRef.current.flyTo(ll, Math.max(mapRef.current.getZoom(), 14), { duration: 0.5 });
      marker.openPopup();
    }
  }

  function handleCenterAll() {
    if (mode !== 'live' || !mapRef.current || !boundsRef.current) return;
    mapRef.current.fitBounds(boundsRef.current, { padding: [46, 46], maxZoom: 15 });
  }

  const activeSight = typeof selected === 'number' ? sights[selected] : null;

  return (
    <div className="card map-card">
      <div className="map-toolbar">
        <div className="map-mode-tabs" role="tablist" aria-label="Kartenmodus">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'overview'}
            className={mode === 'overview' ? 'btn secondary map-tab-btn' : 'btn-outline map-tab-btn'}
            onClick={() => setMode('overview')}
          >
            🧭 {labels.overviewBtn}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'live'}
            className={mode === 'live' ? 'btn secondary map-tab-btn' : 'btn-outline map-tab-btn'}
            onClick={() => setMode('live')}
          >
            🗺️ {labels.liveMapBtn}
          </button>
        </div>

        <div className="map-toolbar-right">
          {mode === 'live' && mapReady && (
            <button type="button" className="btn-outline map-tab-btn" onClick={handleCenterAll}>
              ⌖ {labels.centerAll}
            </button>
          )}
          <a href={portMapsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline map-tab-btn">
            ↗ {labels.openPortMaps}
          </a>
        </div>
      </div>

      {mode === 'overview' ? (
        <div className="overview-map-wrap">
          <svg
            className="port-svg"
            viewBox="0 0 680 340"
            role="img"
            aria-label={`${portName} – ${labels.overviewBtn}`}
          >
            <defs>
              <linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#e0f2fe" />
                <stop offset="55%" stopColor="#f0f9ff" />
                <stop offset="100%" stopColor="#f8fafc" />
              </linearGradient>
              <pattern id="nauticalGrid" width="34" height="34" patternUnits="userSpaceOnUse">
                <path d="M 34 0 L 0 0 0 34" fill="none" stroke="#bae6fd" strokeWidth="0.8" opacity="0.7" />
              </pattern>
              <filter id="pinShadow" x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#0b1f3a" floodOpacity="0.22" />
              </filter>
            </defs>

            <rect width="680" height="340" rx="12" fill="url(#seaGrad)" />
            <rect width="680" height="340" rx="12" fill="url(#nauticalGrid)" />

            {/* Dekorative nautische Kompassrose oben rechts */}
            <g transform="translate(636, 38)" aria-hidden="true">
              <circle cx="0" cy="0" r="20" fill="#ffffff" fillOpacity="0.92" stroke="#94a3b8" strokeWidth="1.2" />
              <polygon points="0,-13 3.5,-2 0,-5 -3.5,-2" fill="#0b1f3a" />
              <polygon points="0,13 3.5,2 0,5 -3.5,2" fill="#cbd5e1" />
              <text x="0" y="-14" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0b1f3a" dy="2">
                N
              </text>
            </g>

            {/* Koordinaten-Hinweis oben links */}
            <g transform="translate(14, 24)" aria-hidden="true">
              <rect x="0" y="-14" width="168" height="20" rx="6" fill="#ffffff" fillOpacity="0.88" stroke="#cbd5e1" strokeWidth="1" />
              <text x="8" y="0" fontSize="10" fontWeight="600" fill="#334155">
                ⚓ {formatCoord(anchor[0], anchor[1])}
              </text>
            </g>

            {/* Routen-Bögen + Luftlinien-Entfernung */}
            {sightPts.map((pt, i) => {
              const s = sights[i];
              const isSelected = selected === i;
              const midX = (terminalPt.x + pt.x) / 2;
              const midY = (terminalPt.y + pt.y) / 2;
              const dx = pt.x - terminalPt.x;
              const dy = pt.y - terminalPt.y;
              const distPx = Math.hypot(dx, dy) || 1;
              // Leichte Kurvenwölbung, damit sich Linien & Distanz-Badges nicht überlagern
              const bend = (i % 2 === 0 ? -1 : 1) * Math.min(28, distPx * 0.14);
              const ctrlX = midX + (-dy / distPx) * bend;
              const ctrlY = midY + (dx / distPx) * bend;
              const labelX = 0.25 * terminalPt.x + 0.5 * ctrlX + 0.25 * pt.x;
              const labelY = 0.25 * terminalPt.y + 0.5 * ctrlY + 0.25 * pt.y;

              return (
                <g key={`arc-${i}`}>
                  <path
                    d={`M ${terminalPt.x} ${terminalPt.y} Q ${ctrlX} ${ctrlY} ${pt.x} ${pt.y}`}
                    fill="none"
                    stroke={isSelected ? '#d97706' : '#0284c7'}
                    strokeWidth={isSelected ? 3 : 2}
                    strokeDasharray="6 5"
                    opacity={isSelected ? 0.95 : 0.72}
                  />
                  {distPx > 65 && (
                    <g transform={`translate(${labelX}, ${labelY})`}>
                      <rect
                        x="-28"
                        y="-9"
                        width="56"
                        height="18"
                        rx="9"
                        fill={isSelected ? '#fef3c7' : '#ffffff'}
                        stroke={isSelected ? '#f59e0b' : '#7dd3fc'}
                        strokeWidth="1.2"
                      />
                      <text
                        x="0"
                        y="3.5"
                        textAnchor="middle"
                        fontSize="9.5"
                        fontWeight="700"
                        fill={isSelected ? '#92400e' : '#0369a1'}
                      >
                        {s.distanceLabel}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Terminal-Marker (klickbar) */}
            {(() => {
              const isSelected = selected === 'terminal';
              const halfW = 64;
              const tDx =
                terminalPt.x - halfW < 10
                  ? 10 - (terminalPt.x - halfW)
                  : terminalPt.x + halfW > 670
                    ? 670 - (terminalPt.x + halfW)
                    : 0;
              return (
                <g
                  transform={`translate(${terminalPt.x}, ${terminalPt.y})`}
                  onClick={() => focusMarker('terminal')}
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${portName} ${labels.terminalLabel}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      focusMarker('terminal');
                    }
                  }}
                >
                  {isSelected && <circle cx="0" cy="0" r="23" fill="#0b1f3a" opacity="0.16" />}
                  <circle
                    cx="0"
                    cy="0"
                    r="16"
                    fill="#0b1f3a"
                    stroke={isSelected ? '#f59e0b' : '#ffffff'}
                    strokeWidth="3"
                    filter="url(#pinShadow)"
                  />
                  <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
                    ⚓
                  </text>
                  <rect x={-halfW + tDx} y="21" width={halfW * 2} height="20" rx="5" fill="#0b1f3a" opacity="0.94" />
                  <text x={tDx} y="34" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">
                    {labels.terminalLabel}
                  </text>
                </g>
              );
            })()}

            {/* Sehenswürdigkeiten-Marker (klickbar) */}
            {sightPts.map((pt, i) => {
              const s = sights[i];
              const isSelected = selected === i;
              const shortLabel = s.name.length > 28 ? `${s.name.slice(0, 26)}…` : s.name;
              const placeAbove = pt.y > 250;
              const boxY = placeAbove ? -39 : 19;
              const labelY = placeAbove ? -26 : 32;
              const halfW = 86;
              const dx =
                pt.x - halfW < 10 ? 10 - (pt.x - halfW) : pt.x + halfW > 670 ? 670 - (pt.x + halfW) : 0;

              return (
                <g
                  key={`sight-pin-${i}`}
                  transform={`translate(${pt.x}, ${pt.y})`}
                  onClick={() => focusMarker(i)}
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  aria-label={`#${i + 1} ${s.name}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      focusMarker(i);
                    }
                  }}
                >
                  {isSelected && <circle cx="0" cy="0" r="22" fill="#d97706" opacity="0.2" />}
                  <circle
                    cx="0"
                    cy="0"
                    r="14"
                    fill={isSelected ? '#d97706' : '#0284c7'}
                    stroke="#ffffff"
                    strokeWidth="2.8"
                    filter="url(#pinShadow)"
                  />
                  <text x="0" y="4.5" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">
                    {i + 1}
                  </text>
                  <rect
                    x={-halfW + dx}
                    y={boxY}
                    width={halfW * 2}
                    height="20"
                    rx="5"
                    fill={isSelected ? '#fffbeb' : '#ffffff'}
                    stroke={isSelected ? '#f59e0b' : '#cbd5e1'}
                    strokeWidth="1.2"
                  />
                  <text x={dx} y={labelY} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">
                    {shortLabel}
                  </text>
                </g>
              );
            })}

            {/* Dynamischer Maßstabsbalken unten links */}
            <g transform="translate(18, 316)" aria-hidden="true">
              <rect x="-6" y="-14" width={barPx + 58} height="22" rx="6" fill="#ffffff" fillOpacity="0.9" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="0" y1="0" x2={barPx} y2="0" stroke="#0b1f3a" strokeWidth="2.5" />
              <line x1="0" y1="-4" x2="0" y2="4" stroke="#0b1f3a" strokeWidth="2" />
              <line x1={barPx} y1="-4" x2={barPx} y2="4" stroke="#0b1f3a" strokeWidth="2" />
              <text x={barPx + 8} y="3.5" fontSize="10" fontWeight="700" fill="#0b1f3a">
                {barLabel}
              </text>
            </g>
          </svg>

          <p className="map-consent-hint">
            {labels.clickMarkerHint} · {labels.liveMapConsent}
          </p>
        </div>
      ) : (
        <div className="live-map-wrap">
          <div ref={mapElRef} className="leaflet-map-canvas" aria-label={`${portName} OpenStreetMap`} />
        </div>
      )}

      {/* Schnellauswahl-Leiste für Terminal & Sehenswürdigkeiten */}
      <div className="map-chips" role="group" aria-label={portName}>
        <button
          type="button"
          className={`map-chip ${selected === 'terminal' ? 'active' : ''}`}
          onClick={() => focusMarker('terminal')}
        >
          ⚓ {labels.terminalLabel}
        </button>
        {sights.map((s) => (
          <button
            key={s.name}
            type="button"
            className={`map-chip ${selected === s.index ? 'active' : ''}`}
            onClick={() => focusMarker(s.index)}
          >
            <span className="map-chip-num">{s.index + 1}</span>
            <span>{s.name}</span>
            <small>· {s.distanceLabel}</small>
          </button>
        ))}
      </div>

      {/* Aktive Detail-Leiste für den gewählten Punkt */}
      <div className="map-detail-bar">
        {activeSight ? (
          <>
            <div className="map-detail-head">
              <strong>
                #{activeSight.index + 1} {activeSight.name}
              </strong>
              <span className="badge">
                {labels.airDistance}: {activeSight.distanceLabel}
              </span>
              {activeSight.quickRouteSummary && <span className="badge good">{activeSight.quickRouteSummary}</span>}
            </div>
            <p className="map-detail-desc">{activeSight.description}</p>
            <div className="route-actions">
              <a className="btn-outline" href={activeSight.walkUrl} target="_blank" rel="noopener noreferrer">
                {labels.routeWalk}
              </a>
              <a className="btn-outline" href={activeSight.transitUrl} target="_blank" rel="noopener noreferrer">
                {labels.routeTransit}
              </a>
              <a className="btn-outline" href={activeSight.taxiUrl} target="_blank" rel="noopener noreferrer">
                {labels.routeTaxi}
              </a>
            </div>
          </>
        ) : (
          <>
            <div className="map-detail-head">
              <strong>
                ⚓ {portName} – {labels.terminalLabel}
              </strong>
              <span className="badge">{formatCoord(anchor[0], anchor[1])}</span>
            </div>
            <p className="map-detail-desc">
              <strong>{labels.terminalsHeading}:</strong> {terminals.join(' · ')}
            </p>
            <div className="route-actions">
              <a className="btn-outline" href={portMapsUrl} target="_blank" rel="noopener noreferrer">
                ↗ {labels.openPortMaps}
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
