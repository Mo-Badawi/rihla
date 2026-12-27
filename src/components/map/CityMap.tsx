import { router } from 'expo-router';
import { useMemo } from 'react';
import type { City, Place } from '@/data/types';
import { CONFIG } from '@/config';
import { PLACES } from '@/data/world';
import { planRoute, type LatLng } from '@/services/geo';
import { useLocation } from '@/store/location';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';
import { formatMinutes } from '../format';
import RouteMap, { type MapPoint, type MapStart } from './RouteMap';

/** Where the route starts: real GPS > last check-in > city center. */
export function useRouteStart(city: City): { start: LatLng; kind: MapStart['kind'] } {
  const { here } = useLocation();
  const { lastVisitIn } = useProgress();
  const lastId = lastVisitIn(city);
  if (here) return { start: here, kind: 'here' };
  if (lastId) return { start: PLACES[lastId], kind: 'last' };
  return { start: city.center, kind: 'center' };
}

export function CityMap({
  city,
  places,
  height,
  fitKey,
  focusId,
  rounded = true,
  bottomInset = 0,
  fixed,
}: {
  city: City;
  /** Places to show (already filtered). Unvisited ones form the route. */
  places: Place[];
  height: number;
  fitKey: string;
  focusId?: string | null;
  rounded?: boolean;
  bottomInset?: number;
  /** Keep the places in the given order (a planned day) instead of working out a route. */
  fixed?: boolean;
}) {
  const { t, l, isDark, isRTL } = useSettings();
  const { visits } = useProgress();
  const { start, kind } = useRouteStart(city);

  const { points, route } = useMemo(() => {
    const steps = fixed ? places.map((place) => ({ place })) : planRoute(start, places.filter((p) => !visits[p.id]));
    const order = new Map(steps.map((s, i) => [s.place.id, i + 1]));
    const pts: MapPoint[] = places.map((p) => ({
      id: p.id,
      name: l(p.name),
      sub: `${t(`cat_${p.category}`)} · ${formatMinutes(p.minutes, t)}`,
      lat: p.lat,
      lng: p.lng,
      done: !!visits[p.id],
      kind: p.gem ? 'gem' : p.must ? 'must' : 'normal',
      order: order.get(p.id) ?? null,
    }));
    const line = steps.length ? [...(fixed ? [] : [[start.lat, start.lng]]), ...steps.map((s) => [s.place.lat, s.place.lng])] : [];
    return { points: pts, route: line };
  }, [places, visits, start, l, t, fixed]);

  const startProp = useMemo<MapStart>(() => ({ lat: start.lat, lng: start.lng, kind }), [start.lat, start.lng, kind]);

  return (
    <RouteMap
      points={points}
      route={route}
      start={fixed ? null : startProp}
      dark={isDark}
      rtl={isRTL}
      openLabel={t('openPlace')}
      youLabel={kind === 'here' ? t('youAreHere') : kind === 'last' ? t('lastCheckIn') : t('cityCenter')}
      fitKey={`${fitKey}|${kind}`}
      focusId={focusId ?? null}
      height={height}
      rounded={rounded}
      bottomInset={bottomInset}
      cartoKey={CONFIG.CARTO_KEY}
      onOpenPlace={(id: string) => {
        router.push(`/place/${id}`);
      }}
      dom={{
        scrollEnabled: false,
        style: { height, width: '100%', borderRadius: rounded ? 20 : 0, overflow: 'hidden', backgroundColor: 'transparent' },
      }}
    />
  );
}
