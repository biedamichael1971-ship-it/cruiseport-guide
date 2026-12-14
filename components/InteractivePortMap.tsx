'use client';

import 'leaflet/dist/leaflet.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import type * as LeafletNS from 'leaflet';
import type { PoiCategory } from '../lib/types';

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

export interface MapPoiItem {
  id: string;
  category: PoiCategory;
  name: string;
  description: string;
  hours?: string;
  ll: [number, number];
  distanceKm: number;
  distanceLabel: string;
  walkUrl: string;
  transitUrl: string;
  taxiUrl: string;
}

export interface InteractiveMapLabels {
  terminalLabel: string;
  overviewBtn: string;
  liveMapBtn: string;
  centerAll: string;
  airDistance: string;
  hoursLabel: string;
  filterAll: string;
  filterSights: string;
  poiCategories: Record<PoiCategory, string>;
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
  pois: MapPoiItem[];
  labels: InteractiveMapLabels;
}

type CategoryFilter = 'all' | 'sight' | PoiCategory;
type SelectedTarget = { kind: 'terminal' } | { kind: 'sight'; index: number } | { kind: 'poi'; id: string };

const POI_ICONS: Record<PoiCategory, string> = {
  market: '🛒',
  cable: '🚡',
  ferry: '⛴️',
  excursion: '📍',
};

const POI_COLORS: Record<PoiCategory, string> = {
  market: '#d97706',
  cable: '#7c3aed',
  ferry: '#0369a1',
  excursion: '#059669',
};

interface ProjectedPoint {
  x: number;
  y: number;
}

function projectOverview(anchor: [number, number], coords: Array<[number, number]>) {
  const all: Array<[number, number]> = [anchor, ...coords];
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

  const padX = 90;
  const padY = 58;
  const boxW = 680 - padX * 2;
  const boxH = 350 - padY * 2;
  const scale = Math.min(boxW / spanX, boxH / spanY);

  const usedW = spanX * scale;
  const usedH = spanY * scale;
  const offX = padX + (boxW - usedW) / 2;
  const offY = padY + (boxH - usedH) / 2;

  const points: ProjectedPoint[] = raw.map((p) => ({
    x: offX + (p.x - minX) * scale,
    y: offY + (p.y - minY) * scale,
  }));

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

export default function InteractivePortMap({
  portName,
  anchor,
  portMapsUrl,
  terminals,
  sights,
  pois,
  labels,
}: Props) {
  // Interaktive Straßen- & Fjordkarte (OpenStreetMap) standardmäßig aktiv
  const [mode, setMode] = useState<'live' | 'overview'>('live');
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [selected, setSelected] = useState<SelectedTarget>(
    sights.length > 0 ? { kind: 'sight', index: 0 } : { kind: 'terminal' },
  );
  const [mapReady, setMapReady] = useState(false);

  const mapElRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletNS.Map | null>(null);
  const layerGroupRef = useRef<LeafletNS.LayerGroup | null>(null);
  const leafletRef = useRef<typeof LeafletNS | null>(null);
  const markersRef = useRef<Map<string, LeafletNS.Marker>>(new Map());
  const boundsRef = useRef<LeafletNS.LatLngBounds | null>(null);

  const availableCategories = useMemo(() => {
    const order: PoiCategory[] = ['market', 'cable', 'ferry', 'excursion'];
    return order.filter((cat) => pois.some((p) => p.category === cat));
  }, [pois]);

  const visibleSights = useMemo(
    () => (filter === 'all' || filter === 'sight' ? sights : []),
    [filter, sights],
  );
  const visiblePois = useMemo(
    () => (filter === 'all' ? pois : filter === 'sight' ? [] : pois.filter((p) => p.category === filter)),
    [filter, pois],
  );

  const { points, barPx, barLabel } = useMemo(
    () =>
      projectOverview(anchor, [
        ...visibleSights.map((s) => s.ll),
        ...visiblePois.map((p) => p.ll),
      ]),
    [anchor, visibleSights, visiblePois],
  );
  const terminalPt = points[0];
  const sightPts = points.slice(1, 1 + visibleSights.length);
  const poiPts = points.slice(1 + visibleSights.length);

  // 1) Leaflet-Map initialisieren (sofort im Standardmodus 'live')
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
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>',
      }).addTo(map);

      layerGroupRef.current = L.layerGroup().addTo(map);
      setMapReady(true);
    })();

    return () => {
      cancelled = true;
      markersRef.current.clear();
      boundsRef.current = null;
      layerGroupRef.current = null;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [mode, anchor]);

  // 2) Marker, Routenlinien & Bounds bei Filter- oder Datenwechsel aktualisieren
  useEffect(() => {
    if (mode !== 'live' || !mapReady || !mapRef.current || !layerGroupRef.current || !leafletRef.current) return;

    const L = leafletRef.current;
    const map = mapRef.current;
    const group = layerGroupRef.current;
    group.clearLayers();
    markersRef.current.clear();

    const boundsPoints: Array<[number, number]> = [anchor];

    // Gestrichelte Routenlinien zu den Haupt-Sehenswürdigkeiten
    for (const s of visibleSights) {
      boundsPoints.push(s.ll);
      L.polyline([anchor, s.ll], {
        color: '#0284c7',
        weight: 2.5,
        dashArray: '6 6',
        opacity: 0.78,
      }).addTo(group);
    }

    // Feine Verbindungslinien zu Märkten, Seilbahnen, Fähren & Ausflugszielen
    for (const p of visiblePois) {
      boundsPoints.push(p.ll);
      L.polyline([anchor, p.ll], {
        color: POI_COLORS[p.category],
        weight: 1.8,
        dashArray: '3 6',
        opacity: 0.62,
      }).addTo(group);
    }

    // Terminal-Marker
    const termIcon = L.divIcon({
      className: 'leaflet-port-pin-wrap',
      html: `<div class="leaflet-port-pin terminal" title="${escapeHtml(labels.terminalLabel)}">⚓</div>`,
      iconSize: [34, 34],
      iconAnchor: [17, 17],
      popupAnchor: [0, -18],
    });
    const termMarker = L.marker(anchor, { icon: termIcon, zIndexOffset: 300 }).addTo(group);
    termMarker.bindPopup(
      `<div class="leaflet-port-popup">
        <strong>⚓ ${escapeHtml(portName)} – ${escapeHtml(labels.terminalLabel)}</strong>
        <p>${escapeHtml(terminals.join(' · '))}</p>
        <a href="${escapeHtml(portMapsUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels.openPortMaps)}</a>
      </div>`,
    );
    termMarker.on('click', () => setSelected({ kind: 'terminal' }));
    markersRef.current.set('terminal', termMarker);

    // Sehenswürdigkeiten-Marker
    for (const s of visibleSights) {
      const sightIcon = L.divIcon({
        className: 'leaflet-port-pin-wrap',
        html: `<div class="leaflet-port-pin sight" title="${escapeHtml(s.name)}">${s.index + 1}</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
        popupAnchor: [0, -16],
      });
      const marker = L.marker(s.ll, { icon: sightIcon, zIndexOffset: 200 }).addTo(group);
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
      marker.on('click', () => setSelected({ kind: 'sight', index: s.index }));
      markersRef.current.set(`sight-${s.index}`, marker);
    }

    // POI-Marker (Märkte mit Öffnungszeiten, Seilbahnen, Fähren, Ausflugsziele)
    for (const p of visiblePois) {
      const poiIcon = L.divIcon({
        className: 'leaflet-port-pin-wrap',
        html: `<div class="leaflet-port-pin poi-${p.category}" title="${escapeHtml(p.name)}">${POI_ICONS[p.category]}</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
        popupAnchor: [0, -16],
      });
      const marker = L.marker(p.ll, { icon: poiIcon, zIndexOffset: 150 }).addTo(group);
      const hoursHtml = p.hours
        ? `<div class="leaflet-popup-hours">🕒 ${escapeHtml(labels.hoursLabel)}: ${escapeHtml(p.hours)}</div>`
        : '';
      marker.bindPopup(
        `<div class="leaflet-port-popup">
          <div class="leaflet-popup-cat">${POI_ICONS[p.category]} ${escapeHtml(labels.poiCategories[p.category])}</div>
          <strong>${escapeHtml(p.name)}</strong>
          <div class="leaflet-popup-dist">${escapeHtml(labels.airDistance)}: ${escapeHtml(p.distanceLabel)}</div>
          ${hoursHtml}
          <p>${escapeHtml(p.description)}</p>
          <div class="leaflet-popup-links">
            <a href="${escapeHtml(p.walkUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels.routeWalk)}</a>
            <a href="${escapeHtml(p.transitUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels.routeTransit)}</a>
            <a href="${escapeHtml(p.taxiUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(labels.routeTaxi)}</a>
          </div>
        </div>`,
      );
      marker.on('click', () => setSelected({ kind: 'poi', id: p.id }));
      markersRef.current.set(`poi-${p.id}`, marker);
    }

    const bounds = L.latLngBounds(boundsPoints);
    boundsRef.current = bounds;
    map.fitBounds(bounds, { padding: [44, 44], maxZoom: 15 });
  }, [mode, mapReady, anchor, portName, portMapsUrl, terminals, visibleSights, visiblePois, labels]);

  function focusTarget(target: SelectedTarget) {
    setSelected(target);
    if (mode !== 'live' || !mapRef.current) return;
    const key =
      target.kind === 'terminal'
        ? 'terminal'
        : target.kind === 'sight'
          ? `sight-${target.index}`
          : `poi-${target.id}`;
    const marker = markersRef.current.get(key);
    if (marker) {
      const ll = marker.getLatLng();
      mapRef.current.flyTo(ll, Math.max(mapRef.current.getZoom(), 14), { duration: 0.45 });
      marker.openPopup();
    }
  }

  function handleCenterAll() {
    if (mode !== 'live' || !mapRef.current || !boundsRef.current) return;
    mapRef.current.fitBounds(boundsRef.current, { padding: [44, 44], maxZoom: 15 });
  }

  const activeSight = selected.kind === 'sight' ? sights[selected.index] ?? null : null;
  const activePoi = selected.kind === 'poi' ? pois.find((p) => p.id === selected.id) ?? null : null;

  return (
    <div className="card map-card">
      {/* Kopfzeile: Live-OSM-Karte (Standard) vs. Übersichtskarte */}
      <div className="map-toolbar">
        <div className="map-mode-tabs" role="tablist" aria-label="Kartenmodus">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'live'}
            className={mode === 'live' ? 'btn secondary map-tab-btn' : 'btn-outline map-tab-btn'}
            onClick={() => setMode('live')}
          >
            🗺️ {labels.liveMapBtn}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'overview'}
            className={mode === 'overview' ? 'btn secondary map-tab-btn' : 'btn-outline map-tab-btn'}
            onClick={() => setMode('overview')}
          >
            🧭 {labels.overviewBtn}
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

      {/* Kategorie-Filter für Sehenswürdigkeiten, Märkte, Seilbahnen, Fähren & Ausflugsziele */}
      <div className="map-filter-bar" role="group" aria-label="Karten-Filter">
        <button
          type="button"
          className={`map-filter-pill ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          {labels.filterAll} ({sights.length + pois.length})
        </button>
        <button
          type="button"
          className={`map-filter-pill ${filter === 'sight' ? 'active' : ''}`}
          onClick={() => setFilter('sight')}
        >
          ★ {labels.filterSights} ({sights.length})
        </button>
        {availableCategories.map((cat) => {
          const count = pois.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              className={`map-filter-pill poi-pill-${cat} ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {POI_ICONS[cat]} {labels.poiCategories[cat]} ({count})
            </button>
          );
        })}
      </div>

      {mode === 'live' ? (
        <div className="live-map-wrap">
          <div ref={mapElRef} className="leaflet-map-canvas" aria-label={`${portName} OpenStreetMap`} />
        </div>
      ) : (
        <div className="overview-map-wrap">
          <svg
            className="port-svg"
            viewBox="0 0 680 350"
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

            <rect width="680" height="350" rx="12" fill="url(#seaGrad)" />
            <rect width="680" height="350" rx="12" fill="url(#nauticalGrid)" />

            {/* Kompassrose */}
            <g transform="translate(636, 38)" aria-hidden="true">
              <circle cx="0" cy="0" r="20" fill="#ffffff" fillOpacity="0.92" stroke="#94a3b8" strokeWidth="1.2" />
              <polygon points="0,-13 3.5,-2 0,-5 -3.5,-2" fill="#0b1f3a" />
              <polygon points="0,13 3.5,2 0,5 -3.5,2" fill="#cbd5e1" />
              <text x="0" y="-14" textAnchor="middle" fontSize="8" fontWeight="800" fill="#0b1f3a" dy="2">
                N
              </text>
            </g>

            {/* Koordinaten oben links */}
            <g transform="translate(14, 24)" aria-hidden="true">
              <rect x="0" y="-14" width="168" height="20" rx="6" fill="#ffffff" fillOpacity="0.88" stroke="#cbd5e1" strokeWidth="1" />
              <text x="8" y="0" fontSize="10" fontWeight="600" fill="#334155">
                ⚓ {formatCoord(anchor[0], anchor[1])}
              </text>
            </g>

            {/* Linien zu POIs */}
            {poiPts.map((pt, i) => {
              const p = visiblePois[i];
              return (
                <line
                  key={`poi-line-${p.id}`}
                  x1={terminalPt.x}
                  y1={terminalPt.y}
                  x2={pt.x}
                  y2={pt.y}
                  stroke={POI_COLORS[p.category]}
                  strokeWidth="1.6"
                  strokeDasharray="3 5"
                  opacity="0.55"
                />
              );
            })}

            {/* Linien zu Sehenswürdigkeiten */}
            {sightPts.map((pt, i) => {
              const s = visibleSights[i];
              const isSelected = selected.kind === 'sight' && selected.index === s.index;
              return (
                <line
                  key={`sight-line-${s.index}`}
                  x1={terminalPt.x}
                  y1={terminalPt.y}
                  x2={pt.x}
                  y2={pt.y}
                  stroke={isSelected ? '#d97706' : '#0284c7'}
                  strokeWidth={isSelected ? 2.8 : 2}
                  strokeDasharray="6 5"
                  opacity="0.8"
                />
              );
            })}

            {/* Terminal-Marker */}
            <g
              transform={`translate(${terminalPt.x}, ${terminalPt.y})`}
              onClick={() => focusTarget({ kind: 'terminal' })}
              style={{ cursor: 'pointer' }}
            >
              <circle cx="0" cy="0" r="16" fill="#0b1f3a" stroke="#ffffff" strokeWidth="3" filter="url(#pinShadow)" />
              <text x="0" y="5" textAnchor="middle" fontSize="13" fill="#ffffff">
                ⚓
              </text>
            </g>

            {/* POI-Marker */}
            {poiPts.map((pt, i) => {
              const p = visiblePois[i];
              const isSelected = selected.kind === 'poi' && selected.id === p.id;
              return (
                <g
                  key={`svg-poi-${p.id}`}
                  transform={`translate(${pt.x}, ${pt.y})`}
                  onClick={() => focusTarget({ kind: 'poi', id: p.id })}
                  style={{ cursor: 'pointer' }}
                >
                  {isSelected && <circle cx="0" cy="0" r="20" fill={POI_COLORS[p.category]} opacity="0.22" />}
                  <circle
                    cx="0"
                    cy="0"
                    r="13"
                    fill={POI_COLORS[p.category]}
                    stroke="#ffffff"
                    strokeWidth="2.4"
                    filter="url(#pinShadow)"
                  />
                  <text x="0" y="4.5" textAnchor="middle" fontSize="11">
                    {POI_ICONS[p.category]}
                  </text>
                </g>
              );
            })}

            {/* Sehenswürdigkeiten-Marker */}
            {sightPts.map((pt, i) => {
              const s = visibleSights[i];
              const isSelected = selected.kind === 'sight' && selected.index === s.index;
              return (
                <g
                  key={`svg-sight-${s.index}`}
                  transform={`translate(${pt.x}, ${pt.y})`}
                  onClick={() => focusTarget({ kind: 'sight', index: s.index })}
                  style={{ cursor: 'pointer' }}
                >
                  {isSelected && <circle cx="0" cy="0" r="21" fill="#d97706" opacity="0.22" />}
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
                    {s.index + 1}
                  </text>
                </g>
              );
            })}

            {/* Maßstabsbalken */}
            <g transform="translate(18, 326)" aria-hidden="true">
              <rect x="-6" y="-14" width={barPx + 58} height="22" rx="6" fill="#ffffff" fillOpacity="0.9" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="0" y1="0" x2={barPx} y2="0" stroke="#0b1f3a" strokeWidth="2.5" />
              <line x1="0" y1="-4" x2="0" y2="4" stroke="#0b1f3a" strokeWidth="2" />
              <line x1={barPx} y1="-4" x2={barPx} y2="4" stroke="#0b1f3a" strokeWidth="2" />
              <text x={barPx + 8} y="3.5" fontSize="10" fontWeight="700" fill="#0b1f3a">
                {barLabel}
              </text>
            </g>
          </svg>
        </div>
      )}

      <p className="map-consent-hint" style={{ marginTop: '0.5rem' }}>
        {labels.clickMarkerHint}
      </p>

      {/* Schnellauswahl-Chips für Terminal, Sehenswürdigkeiten & POIs */}
      <div className="map-chips" role="group" aria-label={portName}>
        <button
          type="button"
          className={`map-chip ${selected.kind === 'terminal' ? 'active' : ''}`}
          onClick={() => focusTarget({ kind: 'terminal' })}
        >
          ⚓ {labels.terminalLabel}
        </button>
        {visibleSights.map((s) => (
          <button
            key={`chip-s-${s.index}`}
            type="button"
            className={`map-chip ${selected.kind === 'sight' && selected.index === s.index ? 'active' : ''}`}
            onClick={() => focusTarget({ kind: 'sight', index: s.index })}
          >
            <span className="map-chip-num">{s.index + 1}</span>
            <span>{s.name}</span>
            <small>· {s.distanceLabel}</small>
          </button>
        ))}
        {visiblePois.map((p) => (
          <button
            key={`chip-p-${p.id}`}
            type="button"
            className={`map-chip poi-chip-${p.category} ${selected.kind === 'poi' && selected.id === p.id ? 'active' : ''}`}
            onClick={() => focusTarget({ kind: 'poi', id: p.id })}
          >
            <span>{POI_ICONS[p.category]}</span>
            <span>{p.name}</span>
            <small>· {p.distanceLabel}</small>
          </button>
        ))}
      </div>

      {/* Aktive Detail-Leiste */}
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
        ) : activePoi ? (
          <>
            <div className="map-detail-head">
              <strong>
                {POI_ICONS[activePoi.category]} {activePoi.name}
              </strong>
              <span className={`badge poi-badge-${activePoi.category}`}>{labels.poiCategories[activePoi.category]}</span>
              <span className="badge">
                {labels.airDistance}: {activePoi.distanceLabel}
              </span>
            </div>
            {activePoi.hours && (
              <div className="poi-hours-line">
                <strong>🕒 {labels.hoursLabel}:</strong> {activePoi.hours}
              </div>
            )}
            <p className="map-detail-desc">{activePoi.description}</p>
            <div className="route-actions">
              <a className="btn-outline" href={activePoi.walkUrl} target="_blank" rel="noopener noreferrer">
                {labels.routeWalk}
              </a>
              <a className="btn-outline" href={activePoi.transitUrl} target="_blank" rel="noopener noreferrer">
                {labels.routeTransit}
              </a>
              <a className="btn-outline" href={activePoi.taxiUrl} target="_blank" rel="noopener noreferrer">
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
