/**
 * Rihla data model.
 *
 *   World ─► Country ─► City ─► District ─► Place
 *
 * Everything is plain data so that later it can be served by an API / CMS
 * without changing the screens. Adding a city = adding one data file and
 * registering it in `world.ts`.
 */

export type Lang = 'en' | 'ar' | 'tr';

/** A string translated to every supported language. */
export type L10n = Record<Lang, string>;

export type PlaceCategory =
  | 'mosque'
  | 'church'
  | 'palace'
  | 'museum'
  | 'bazaar'
  | 'viewpoint'
  | 'nature'
  | 'neighborhood'
  | 'historic'
  | 'experience';

export interface Place {
  id: string;
  districtId: string;
  category: PlaceCategory;
  /** Lesser-known place that few visitors find. */
  gem?: boolean;
  /** Iconic, don't-leave-without-it place. */
  must?: boolean;
  lat: number;
  lng: number;
  /** Suggested visit length in minutes. */
  minutes: number;
  /** Whether there's usually an entrance fee. */
  paid?: boolean;
  name: L10n;
  description: L10n;
  tip: L10n;
}

export interface District {
  id: string;
  name: L10n;
  emoji: string;
}

export interface City {
  id: string;
  countryId: string;
  name: L10n;
  tagline: L10n;
  emoji: string;
  /** Gradient used for the city's cover. */
  colors: [string, string];
  center: { lat: number; lng: number };
  /** Empty list → the city is shown as "coming soon". */
  districts: District[];
  places: Place[];
}

export interface Country {
  id: string;
  name: L10n;
  flag: string;
  cityIds: string[];
  /** Cities announced but not yet written. */
  upcoming: L10n[];
}
