import { istanbul } from './cities/istanbul';
import type { City, Country, Place } from './types';

/**
 * The world registry. To add a city: create `cities/<id>/index.ts`, import it
 * here, add it to CITIES and to its country's `cityIds`.
 */
export const CITIES: Record<string, City> = {
  [istanbul.id]: istanbul,
};

export const COUNTRIES: Country[] = [
  {
    id: 'tr',
    flag: '🇹🇷',
    name: { en: 'Türkiye', ar: 'تركيا', tr: 'Türkiye' },
    cityIds: ['istanbul'],
    upcoming: [
      { en: 'Cappadocia', ar: 'كابادوكيا', tr: 'Kapadokya' },
      { en: 'Bursa', ar: 'بورصة', tr: 'Bursa' },
      { en: 'Trabzon', ar: 'طرابزون', tr: 'Trabzon' },
      { en: 'Antalya', ar: 'أنطاليا', tr: 'Antalya' },
      { en: 'İzmir', ar: 'إزمير', tr: 'İzmir' },
    ],
  },
  { id: 'eg', flag: '🇪🇬', name: { en: 'Egypt', ar: 'مصر', tr: 'Mısır' }, cityIds: [], upcoming: [] },
  { id: 'ma', flag: '🇲🇦', name: { en: 'Morocco', ar: 'المغرب', tr: 'Fas' }, cityIds: [], upcoming: [] },
  { id: 'it', flag: '🇮🇹', name: { en: 'Italy', ar: 'إيطاليا', tr: 'İtalya' }, cityIds: [], upcoming: [] },
  { id: 'jp', flag: '🇯🇵', name: { en: 'Japan', ar: 'اليابان', tr: 'Japonya' }, cityIds: [], upcoming: [] },
  { id: 'ba', flag: '🇧🇦', name: { en: 'Bosnia & Herzegovina', ar: 'البوسنة والهرسك', tr: 'Bosna-Hersek' }, cityIds: [], upcoming: [] },
];

export const PLACES: Record<string, Place> = Object.fromEntries(
  Object.values(CITIES).flatMap((c) => [...c.places, ...(c.activities ?? [])].map((p) => [p.id, p] as const)),
);

export const isActivity = (p: Place) => p.kind === 'activity';

export const cityOfPlace = (placeId: string): City | undefined => {
  const p = PLACES[placeId];
  return p ? Object.values(CITIES).find((c) => c.places.includes(p) || !!c.activities?.includes(p as never)) : undefined;
};
