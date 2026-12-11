/**
 * Geo helpers. This is the seed of the future maps/route feature: it already
 * plans a walking order so the traveller never zig-zags across the city.
 */
import type { Place } from '@/data/types';

export interface LatLng {
  lat: number;
  lng: number;
}

const R = 6371; // km

/** Great-circle distance in km. */
export function distanceKm(a: LatLng, b: LatLng): number {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export function formatDistance(km: number, units: { m: string; km: string }): string {
  if (km < 1) return `${Math.max(50, Math.round((km * 1000) / 50) * 50)} ${units.m}`;
  return `${km < 10 ? km.toFixed(1) : Math.round(km)} ${units.km}`;
}

/** The unvisited place nearest to `from`. */
export function nearest(from: LatLng, places: Place[]): { place: Place; km: number } | null {
  let best: { place: Place; km: number } | null = null;
  for (const p of places) {
    const km = distanceKm(from, p);
    if (!best || km < best.km) best = { place: p, km };
  }
  return best;
}

export interface RouteStep {
  place: Place;
  /** Distance from the previous step (or from the start point). */
  legKm: number;
}

/**
 * Smart route: greedy nearest-neighbour ordering from a start point, improved
 * with a 2-opt pass. Good enough for ~100 stops, instant on a phone.
 * Later this can be swapped for a real routing API (walking/transit times).
 */
export function planRoute(start: LatLng, places: Place[]): RouteStep[] {
  if (places.length === 0) return [];
  const remaining = [...places];
  const order: Place[] = [];
  let cur: LatLng = start;
  while (remaining.length) {
    let bi = 0;
    let bd = Infinity;
    remaining.forEach((p, i) => {
      const d = distanceKm(cur, p);
      if (d < bd) {
        bd = d;
        bi = i;
      }
    });
    const [p] = remaining.splice(bi, 1);
    order.push(p);
    cur = p;
  }

  // 2-opt improvement (open path anchored at `start`)
  const pts: LatLng[] = [start, ...order];
  // The path is open, so an edge to "past the end" costs nothing.
  const d = (i: number, j: number) => (j >= pts.length ? 0 : distanceKm(pts[i], pts[j]));
  let improved = true;
  let guard = 0;
  while (improved && guard++ < 50) {
    improved = false;
    for (let i = 1; i < pts.length - 1; i++) {
      for (let k = i + 1; k < pts.length; k++) {
        const before = d(i - 1, i) + d(k, k + 1);
        const after = d(i - 1, k) + d(i, k + 1);
        if (after + 1e-9 < before) {
          pts.splice(i, k - i + 1, ...pts.slice(i, k + 1).reverse());
          improved = true;
        }
      }
    }
  }
  const final = pts.slice(1) as Place[];
  return final.map((place, i) => ({
    place,
    legKm: distanceKm(i === 0 ? start : final[i - 1], place),
  }));
}

/** Opens directions in the device's maps app (Google Maps URL works everywhere). */
export function directionsUrl(p: LatLng & { search?: string; kind?: string }): string {
  // Several venues offer it → let Maps show them all.
  if (p.search) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.search)}`;
  // Activities can be far away: let Maps pick the transport.
  const mode = p.kind === 'activity' ? '' : '&travelmode=walking';
  return `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}${mode}`;
}
