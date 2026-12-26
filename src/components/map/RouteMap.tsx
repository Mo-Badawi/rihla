'use dom';

/**
 * Interactive map (Leaflet). Tiles: OpenStreetMap (no key needed), or CARTO
 * when a CARTO basemaps key is configured (EXPO_PUBLIC_CARTO_KEY).
 *
 * This is an Expo DOM component: on iOS/Android it runs inside a WebView,
 * on the web it renders directly. Props must be JSON-serialisable, except
 * callbacks, which Expo bridges back to the native side.
 */
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';
import type { DOMProps } from 'expo/dom';

export interface MapPoint {
  id: string;
  name: string;
  /** Second line in the popup, e.g. "Mosque · 40 min". */
  sub: string;
  lat: number;
  lng: number;
  done: boolean;
  kind: 'gem' | 'must' | 'normal';
  /** Position in the smart route (1-based), null if not on the route. */
  order: number | null;
}

export interface MapStart {
  lat: number;
  lng: number;
  kind: 'here' | 'last' | 'center';
}

interface Props {
  points: MapPoint[];
  /** [lat, lng] pairs: start point, then every stop in route order. */
  route: number[][];
  start: MapStart | null;
  dark: boolean;
  rtl: boolean;
  openLabel: string;
  youLabel: string;
  /** Change this to re-fit the map to its content (e.g. when filters change). */
  fitKey: string;
  /** Place to centre on and open, if any. */
  focusId?: string | null;
  height: number;
  rounded?: boolean;
  /** Space kept free at the bottom (e.g. for a floating card), in px. */
  bottomInset?: number;
  /** Optional CARTO basemaps key; without it OpenStreetMap tiles are used. */
  cartoKey?: string;
  onOpenPlace: (id: string) => void;
  dom?: DOMProps;
}

const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';

/** CARTO raster tiles need a key since 2026; without one we use OpenStreetMap. */
function tileSource(dark: boolean, cartoKey?: string) {
  if (cartoKey) {
    const style = dark ? 'dark_all' : 'rastertiles/voyager';
    return {
      url: `https://{s}.basemaps.cartocdn.com/${style}/{z}/{x}/{y}{r}.png?key=${encodeURIComponent(cartoKey)}`,
      attribution: `${OSM_ATTRIBUTION} &copy; <a href="https://carto.com/attributions">CARTO</a>`,
      subdomains: 'abcd',
      filterDark: false,
    };
  }
  return {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: OSM_ATTRIBUTION,
    subdomains: '',
    filterDark: dark,
  };
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const CSS = `
html, body { margin: 0; padding: 0; height: 100%; background: transparent; }
.rm-wrap { position: relative; width: 100%; overflow: hidden; }
.rm-wrap .leaflet-container { width: 100%; height: 100%; font: 14px/1.4 "Rubik_500Medium", "Rubik", system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans Arabic", sans-serif; }
.rm-pin { width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
  color: #fff; font-weight: 900; font-size: 12px; border: 2.5px solid #fff; box-shadow: 0 3px 0 rgba(0,0,0,.28); box-sizing: border-box; }
.rm-normal { background: #005A62; }
.rm-must { background: #C48000; }
.rm-gem { background: #7C3AED; }
.rm-done { background: #147643; width: 22px; height: 22px; font-size: 12px; opacity: .9; }
.rm-next { transform: scale(1.25); box-shadow: 0 0 0 5px rgba(192,43,56,.4), 0 3px 0 rgba(0,0,0,.28); }
.rm-you { width: 18px; height: 18px; border-radius: 50%; background: #2563EB; border: 3px solid #fff;
  box-shadow: 0 0 0 6px rgba(37,99,235,.25); box-sizing: border-box; }
.rm-flag { font-size: 22px; line-height: 22px; text-shadow: 0 1px 3px rgba(0,0,0,.4); }
.rm-pop { min-width: 160px; }
.rm-wrap .leaflet-popup-content-wrapper { border-radius: 20px; border: 2px solid #E6DECF; box-shadow: 0 4px 0 #D6CBB6; }
.rm-pop b { display: block; font-size: 15px; margin-bottom: 2px; font-family: "Rubik_800ExtraBold", inherit; font-weight: 900; }
.rm-pop small { color: #6B7280; }
.rm-pop button { margin-top: 10px; width: 100%; border: 0; border-radius: 14px; padding: 9px 10px; font-family: inherit;
  background: #C02B38; color: #fff; font-weight: 800; font-size: 14px; cursor: pointer; box-shadow: 0 4px 0 #961A26; }
.rm-pop[dir="rtl"], .rm-pop[dir="rtl"] b, .rm-pop[dir="rtl"] button { font-family: "Cairo_600SemiBold", "Cairo", "Noto Sans Arabic", sans-serif; }
.rm-pop[dir="rtl"] b { font-family: "Cairo_800ExtraBold", "Cairo", sans-serif; }
.rm-pop button:active { transform: translateY(4px); box-shadow: none; }
.rm-filter .leaflet-tile-pane { filter: invert(1) hue-rotate(180deg) brightness(.9) contrast(.9) saturate(.6); }
.rm-dark .leaflet-popup-content-wrapper, .rm-dark .leaflet-popup-tip { background: #0D1117; color: #E6EDF3; }
.rm-dark .leaflet-popup-content-wrapper { border-color: #30363D; box-shadow: 0 4px 0 #000; }
.rm-dark .rm-pop small { color: #93A1B2; }
.rm-dark .leaflet-control-zoom a { background: #0D1117; color: #E6EDF3; border-color: #30363D; }
.rm-dark .leaflet-control-attribution { background: rgba(13,17,23,.8); color: #9198A1; }
.rm-dark .leaflet-control-attribution a { color: #40CED2; }
`;

export default function RouteMap(props: Props) {
  const { points, route, start, dark, rtl, openLabel, youLabel, fitKey, focusId, height, rounded = true, bottomInset = 0, cartoKey, onOpenPlace } = props;
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const tiles = useRef<L.TileLayer | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const markers = useRef<Record<string, L.Marker>>({});
  const openRef = useRef(onOpenPlace);
  const lastFit = useRef<string>('');
  const fitBounds = useRef<L.LatLngBounds | null>(null);
  const userMoved = useRef(false);

  const refit = () => {
    const m = map.current;
    const b = fitBounds.current;
    if (!m || !b) return;
    if (b.getNorthEast().equals(b.getSouthWest())) m.setView(b.getCenter(), 15);
    else m.fitBounds(b, { padding: [36, 36], maxZoom: 16 });
  };

  useEffect(() => {
    openRef.current = onOpenPlace;
  }, [onOpenPlace]);

  // Create the map once.
  useEffect(() => {
    if (!el.current || map.current) return;
    // Zoom buttons only on the embedded map; full screen uses pinch / wheel.
    const m = L.map(el.current, {
      zoomControl: rounded,
      // Embedded in a scrolling page: the wheel must scroll the page, not zoom the map.
      scrollWheelZoom: !rounded,
      attributionControl: true,
      tap: true,
    } as L.MapOptions);
    m.attributionControl.setPrefix(false);
    m.setView([41.0082, 28.9784], 12);
    layer.current = L.layerGroup().addTo(m);
    m.on('popupopen', (e) => {
      const btn = e.popup.getElement()?.querySelector<HTMLButtonElement>('button[data-id]');
      if (btn) btn.onclick = () => openRef.current?.(btn.dataset.id!);
    });
    m.on('dragstart zoomstart', (e: L.LeafletEvent) => {
      // Only count gestures by the traveller, not our own fitBounds.
      if ((e as L.LeafletEvent & { originalEvent?: Event }).originalEvent || e.type === 'dragstart') userMoved.current = true;
    });
    map.current = m;
    // The box gets its final size after mount (especially inside a WebView):
    // re-measure, and re-fit as long as the traveller hasn't moved the map.
    const ro = new ResizeObserver(() => {
      m.invalidateSize();
      if (!userMoved.current) refit();
    });
    ro.observe(el.current);
    return () => {
      ro.disconnect();
      m.remove();
      map.current = null;
    };
    // Created once; `rounded` never changes for a given map.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Theme: swap tiles.
  useEffect(() => {
    const m = map.current;
    if (!m) return;
    tiles.current?.remove();
    const src = tileSource(dark, cartoKey);
    tiles.current = L.tileLayer(src.url, {
      attribution: src.attribution,
      ...(src.subdomains ? { subdomains: src.subdomains } : {}),
      maxZoom: 19,
      detectRetina: !!cartoKey,
    }).addTo(m);
  }, [dark, cartoKey]);

  // Markers + route line.
  useEffect(() => {
    const m = map.current;
    const g = layer.current;
    if (!m || !g) return;
    g.clearLayers();
    markers.current = {};

    if (route.length > 1) {
      const latlngs = route.map(([a, b]) => [a, b] as L.LatLngTuple);
      L.polyline(latlngs, { color: dark ? '#0B1118' : '#ffffff', weight: 7, opacity: 0.7 }).addTo(g);
      L.polyline(latlngs, { color: '#C02B38', weight: 4, opacity: 0.95, dashArray: '8 8', lineCap: 'round' }).addTo(g);
    }

    // Visited first so the route stops are drawn on top.
    const sorted = [...points].sort((a, b) => Number(b.done) - Number(a.done));
    for (const p of sorted) {
      const cls = p.done ? 'rm-done' : `rm-${p.kind}`;
      const label = p.done ? '✓' : p.order != null ? String(p.order) : '';
      const next = !p.done && p.order === 1 ? ' rm-next' : '';
      const size = p.done ? 22 : 28;
      const icon = L.divIcon({
        className: '',
        html: `<div class="rm-pin ${cls}${next}">${label}</div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -size / 2],
      });
      const mk = L.marker([p.lat, p.lng], { icon, zIndexOffset: p.done ? 0 : 1000 - (p.order ?? 500) })
        .bindPopup(
          `<div class="rm-pop" dir="${rtl ? 'rtl' : 'ltr'}"><b>${esc(p.name)}</b><small>${esc(p.sub)}</small>` +
            `<button data-id="${esc(p.id)}">${esc(openLabel)}</button></div>`,
        )
        .addTo(g);
      markers.current[p.id] = mk;
    }

    if (start) {
      const icon =
        start.kind === 'here'
          ? L.divIcon({ className: '', html: '<div class="rm-you"></div>', iconSize: [18, 18], iconAnchor: [9, 9] })
          : L.divIcon({ className: '', html: '<div class="rm-flag">🚩</div>', iconSize: [22, 22], iconAnchor: [4, 20] });
      L.marker([start.lat, start.lng], { icon, zIndexOffset: 2000, interactive: start.kind === 'here' })
        .bindTooltip(youLabel)
        .addTo(g);
    }

    // Re-fit only when asked to (so checking a place doesn't jump the view).
    if (lastFit.current !== fitKey) {
      lastFit.current = fitKey;
      const pts: L.LatLngTuple[] = points.map((p) => [p.lat, p.lng]);
      if (start) pts.push([start.lat, start.lng]);
      if (pts.length) {
        fitBounds.current = L.latLngBounds(pts);
        userMoved.current = false;
        refit();
      }
    }
  }, [points, route, start, dark, rtl, openLabel, youLabel, fitKey]);

  // Focus a single place (used by the place screen's "show on map").
  useEffect(() => {
    if (!focusId || !map.current) return;
    const mk = markers.current[focusId];
    if (mk) {
      userMoved.current = true; // keep the focus, don't re-fit
      map.current.setView(mk.getLatLng(), 16);
      mk.openPopup();
    }
  }, [focusId, points]);

  return (
    <div className={`rm-wrap${dark ? ' rm-dark' : ''}${dark && !cartoKey ? ' rm-filter' : ''}`} style={{ height, borderRadius: rounded ? 20 : 0 }}>
      <style>{CSS + (bottomInset ? `.rm-wrap .leaflet-bottom{bottom:${bottomInset}px}` : '')}</style>
      <div ref={el} style={{ width: '100%', height: '100%' }} />
    </div>
  );
}
