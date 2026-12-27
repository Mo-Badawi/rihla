/**
 * Rihla data model.
 *
 *   World ─► Country ─► City ─► District ─► Place
 *                          └──► Activity (things to do: skydiving, archery…)
 *
 * Everything is plain data so that later it can be served by an API / CMS
 * without changing the screens. Adding a city = adding one data file and
 * registering it in `world.ts`.
 */

import type { TasteId } from './tastes';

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

/** Things to do, grouped by mood. */
export type ActivityCategory =
  | 'adrenaline'
  | 'water'
  | 'outdoors'
  | 'sports'
  | 'family'
  | 'culture'
  | 'calm'
  | 'spiritual';

export const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  'adrenaline',
  'water',
  'outdoors',
  'sports',
  'family',
  'culture',
  'calm',
  'spiritual',
];

export interface Place {
  id: string;
  /** Activities use the pseudo-district `'activities'`. */
  districtId: string;
  /** Set on things to do; plain places leave it out. */
  kind?: 'activity';
  category: PlaceCategory | ActivityCategory;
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

  // ── Activity extras (all optional) ──
  /** Where it happens, e.g. "Polonezköy, 35 km north-east". */
  area?: L10n;
  /** Best season / when it runs. */
  season?: L10n;
  /** Rough cost: 0 free … 3 splurge. */
  price?: 0 | 1 | 2 | 3;
  /** Book ahead. */
  book?: boolean;
  /** A sunnah sport (archery, horse riding, swimming). */
  sunnah?: boolean;
  /** Good with children. */
  family?: boolean;
  /** Outside the city: a half or full day trip. */
  dayTrip?: boolean;
  /** Maps search query, for things offered by several venues. */
  search?: string;
}

export type Activity = Place & { kind: 'activity'; category: ActivityCategory };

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
  /** Ticket code, like an airport's: IST. */
  code: string;
  center: { lat: number; lng: number };
  /** Empty list → the city is shown as "coming soon". */
  districts: District[];
  places: Place[];
  /** Things to do. They don't count towards finishing the city. */
  activities?: Activity[];
  /** What the trip planner needs to know. Without it a city can't be planned yet. */
  planning?: CityPlanning;
}

/** The moment of the day something belongs to. */
export type DayMoment = 'fajr' | 'morning' | 'jumuah' | 'sunset' | 'evening';

export interface PlanHint {
  /** Weekdays it is closed (0 = Sunday). */
  closed?: number[];
  /** The only weekdays it happens. */
  only?: number[];
  /** The only months it happens or is worth it (1 = January). */
  months?: number[];
  ramadan?: boolean;
  when?: DayMoment;
  /** Reached by a long ferry ride. */
  island?: boolean;
}

export interface CityPlanning {
  /** Place ids, most iconic first. */
  highlights: string[];
  hints: Record<string, PlanHint>;
  /** Ids of the things that belong to a specific taste (kinds of places match on their own). */
  tastes: Partial<Record<TasteId, string[]>>;
}

export interface Country {
  id: string;
  name: L10n;
  flag: string;
  cityIds: string[];
  /** Cities announced but not yet written. */
  upcoming: L10n[];
}
