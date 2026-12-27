/**
 * Trip planner: turns "2 days, I like action and calm" into a day-by-day plan.
 *
 * 1. One thing from every favourite category gets a place first.
 * 2. The most iconic places fill the days, grouped by area: what is close to
 *    the rest of a day is worth more than what is far away.
 * 3. Closing days, seasons, Ramadan, prayer times, travel and lunch are part of
 *    every step, so a plan can really be done.
 *
 * Works on the device, no server. It plans one city; a trip is a list of
 * cities (`legs`), so a journey through several cities is one call per leg.
 */
import { isTaste, matches, type Interest, type TasteGroup } from '@/data/tastes';
import type { ActivityCategory, City, DayMoment, Place, PlaceCategory, PlanHint } from '@/data/types';
import { distanceKm, type LatLng } from './geo';

export type Pace = 'relaxed' | 'balanced' | 'full';

export interface TripPlan {
  /** Local date `YYYY-MM-DD`; null = not decided yet. */
  startDate: string | null;
  interests: Interest[];
  pace: Pace;
  /** One leg per city, in travel order. */
  legs: { cityId: string; days: { stops: string[] }[] }[];
  /** Swapped out or removed by the traveller: don't suggest again. */
  skipped: string[];
}

export const MAX_DAYS = 14;

/** Active minutes in a day (visits, travel, lunch) and the most stops. */
const PACE: Record<Pace, { minutes: number; stops: number }> = {
  relaxed: { minutes: 420, stops: 5 },
  balanced: { minutes: 570, stops: 6 },
  full: { minutes: 700, stops: 8 },
};
/** The longest day there is, for faraway things. */
const LONGEST_DAY = 840;
const LUNCH = 60;

/** Earliest and latest arrival for things that belong to one moment. */
const MOMENTS: Record<DayMoment, [number, number]> = {
  fajr: [330, 420],
  morning: [480, 630],
  jumuah: [720, 765],
  sunset: [990, 1140],
  evening: [1080, 1200],
};

/** When a visit must be over (minutes after midnight). */
const CLOSES: Partial<Record<PlaceCategory | ActivityCategory, number>> = {
  museum: 1050,
  palace: 1050,
  historic: 1080,
  mosque: 1080,
  church: 1050,
  bazaar: 1110,
  nature: 1170,
  neighborhood: 1260,
  viewpoint: 1290,
  experience: 1260,
  calm: 1200,
};

/** Places that suit someone who likes a whole group. */
const RELATED: Record<TasteGroup, PlaceCategory[]> = {
  history: [],
  adrenaline: [],
  water: ['experience'],
  outdoors: ['nature', 'viewpoint'],
  sports: [],
  family: ['nature', 'experience'],
  culture: ['bazaar', 'museum'],
  calm: ['nature', 'viewpoint', 'neighborhood'],
  spiritual: ['mosque'],
};

/* ─────────────────────────── Dates ─────────────────────────── */

export const toISODate = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Local midday of a plan's day, or null when the trip has no date yet. */
export function dateOfDay(startDate: string | null, day: number): Date | null {
  if (!startDate) return null;
  const [y, m, d] = startDate.split('-').map(Number);
  return new Date(y, m - 1, d + day, 12);
}

/** Ramadan by the Umm al-Qura calendar; the moon can move it by a day. */
const RAMADAN = [
  ['2027-02-08', '2027-03-08'],
  ['2028-01-28', '2028-02-25'],
  ['2029-01-16', '2029-02-13'],
  ['2030-01-05', '2030-02-03'],
  ['2030-12-26', '2031-01-23'],
  ['2031-12-16', '2032-01-13'],
];

export function isRamadan(date: Date): boolean {
  const iso = toISODate(date);
  return RAMADAN.some(([a, b]) => iso >= a && iso <= b);
}

/** Can it be done on this date? Without a date, anything tied to one is left out. */
function openOn(h: PlanHint, date: Date | null): boolean {
  if (!date) return !h.only && !h.months && !h.ramadan;
  const wd = date.getDay();
  if (h.closed?.includes(wd) || (h.only && !h.only.includes(wd))) return false;
  if (h.months && !h.months.includes(date.getMonth() + 1)) return false;
  return !h.ramadan || isRamadan(date);
}

/* ─────────────────────────── One day, minute by minute ─────────────────────────── */

const isIsland = (city: City, p: LatLng) => 'id' in p && !!city.planning?.hints[(p as Place).id]?.island;

export interface Leg {
  minutes: number;
  walk: boolean;
}

const legs = new WeakMap<LatLng, WeakMap<LatLng, Leg>>();

/** Door-to-door estimate, remembered: planning asks for the same pairs thousands of times. */
export function travel(city: City, a: LatLng, b: LatLng): Leg {
  let from = legs.get(a);
  if (!from) legs.set(a, (from = new WeakMap()));
  let leg = from.get(b);
  if (!leg) from.set(b, (leg = estimate(city, a, b)));
  return leg;
}

/** On foot when close, otherwise public transport or car. */
function estimate(city: City, a: LatLng, b: LatLng): Leg {
  const straight = distanceKm(a, b);
  const km = straight * 1.3;
  if (km <= 1.8) return { minutes: Math.max(3, Math.round((km / 4.5) * 60)), walk: true };
  let minutes = 10 + (Math.min(km, 12) / 18) * 60 + (Math.max(0, km - 12) / 75) * 60;
  if (isIsland(city, a) !== isIsland(city, b)) minutes += 25;
  else if (isIsland(city, a) && straight > 2.5) minutes += 20;
  return { minutes: Math.round(minutes / 5) * 5, walk: false };
}

export interface TimedStop {
  place: Place;
  /** Arrival, minutes after midnight. */
  at: number;
  /** How to get here from the stop before (null for the first one). */
  leg: Leg | null;
  /** Lunch break before going here. */
  lunchBefore: boolean;
  when?: DayMoment;
}

interface DayRun {
  stops: TimedStop[];
  /** Visits, travel (there and back) and lunch. */
  active: number;
  /** Minutes of arriving or finishing too late; 0 = the day works. */
  late: number;
  /** Travel plus waiting around: what the order of a day is judged by. */
  cost: number;
  /** The same with little weight on waiting, as later stops will fill it: what adding a stop is judged by. */
  road: number;
}

/** Walk through a day in this order and see how it goes. */
function runDay(city: City, order: Place[]): DayRun {
  const hints = city.planning?.hints ?? {};
  const far = order.some((p) => p.dayTrip);
  let t = far ? 420 : 510;
  let prev: LatLng = city.center;
  let moving = 0;
  let active = 0;
  let late = 0;
  let idle = 0;
  let lunch = false;
  const stops: TimedStop[] = [];
  order.forEach((place, i) => {
    const when = hints[place.id]?.when;
    const [from, to] = when ? MOMENTS[when] : [far ? 480 : 540, Infinity];
    const leg = travel(city, prev, place);
    const lunchBefore = !lunch && i > 0 && t >= 720 && t < 930 && when !== 'jumuah';
    if (lunchBefore) {
      lunch = true;
      t += LUNCH;
      active += LUNCH;
    }
    let at = t + leg.minutes;
    if (at < from) {
      // Empty hours count from 9:00 on; between Fajr and then it is breakfast and rest.
      idle += Math.max(0, from - Math.max(at, 540));
      at = from;
    }
    // Before-dawn things simply start earlier.
    if (when === 'fajr') at = i === 0 ? 345 : at;
    late += Math.max(0, at - to);
    // The evening closes the day: no sightseeing after iftar or the sunset.
    if (i > 0 && !when && (stops[i - 1].when === 'sunset' || stops[i - 1].when === 'evening')) late += 60;
    const end = at + place.minutes;
    late += Math.max(0, end - (when ? 1320 : (CLOSES[place.category] ?? 1110)));
    stops.push({ place, at, leg: i ? leg : null, lunchBefore, when });
    moving += leg.minutes;
    active += leg.minutes + place.minutes;
    t = end;
    prev = place;
  });
  const back = order.length ? travel(city, prev, city.center).minutes : 0;
  return { stops, active: active + back, late, cost: moving + back + idle * 0.8, road: moving + back + idle * 0.15 };
}

/** A day trip gets the time it needs and little else. */
function roomFor(city: City, order: Place[], pace: Pace) {
  const trip = order.find((p) => p.dayTrip);
  return trip ? Math.min(LONGEST_DAY, Math.max(PACE[pace].minutes, runDay(city, [trip]).active + 90)) : PACE[pace].minutes;
}

/** The best way to fit `p` into a day, or null if it doesn't fit. */
function insert(city: City, order: Place[], p: Place, pace: Pace): { order: Place[]; run: DayRun } | null {
  if (order.length >= PACE[pace].stops) return null;
  const room = roomFor(city, [...order, p], pace);
  let best: { order: Place[]; run: DayRun } | null = null;
  for (let i = 0; i <= order.length; i++) {
    const next = [...order.slice(0, i), p, ...order.slice(i)];
    const run = runDay(city, next);
    if (run.late > 0 || run.active > room) continue;
    if (!best || run.cost < best.run.cost) best = { order: next, run };
  }
  return best;
}

/** Move single stops around until the day has no detours left. */
function tidy(city: City, order: Place[]): Place[] {
  let best = order;
  let cost = runDay(city, best).cost;
  for (let again = true; again; ) {
    again = false;
    for (let i = 0; i < best.length && !again; i++) {
      for (let k = 0; k < best.length && !again; k++) {
        if (i === k) continue;
        const next = best.filter((_, x) => x !== i);
        next.splice(k, 0, best[i]);
        const run = runDay(city, next);
        if (run.late === 0 && run.cost < cost - 0.5) {
          best = next;
          cost = run.cost;
          again = true;
        }
      }
    }
  }
  return best;
}

/* ─────────────────────────── Choosing ─────────────────────────── */

function scorer(city: City, interests: Interest[], days: number) {
  const rank = new Map(city.planning?.highlights.map((id, i) => [id, i]));
  const related = new Set<string>(interests.flatMap((i) => (isTaste(i) ? [] : RELATED[i])));
  const liked = (p: Place) => interests.some((i) => matches(city, i, p));

  /** How much this traveller would want it, whatever the day. */
  const want = (p: Place): number => {
    if (p.kind === 'activity') {
      const h = city.planning?.hints[p.id];
      // Only there for a few weeks a year: being here right now is worth a lot.
      const rare = h?.ramadan || h?.months?.length === 1 ? 45 : 0;
      const extra = (p.must ? 30 : p.gem ? 5 : 0) + rare;
      return (liked(p) ? 78 : interests.length ? 14 : 45) + extra;
    }
    const r = rank.get(p.id);
    const base = r !== undefined ? 130 - r * 3 : p.must ? 58 : p.gem ? 30 : 34;
    // A five-minute look isn't worth a place in the plan, and churches are never suggested on their own.
    if (r === undefined && !liked(p) && (p.minutes < 20 || p.category === 'church')) return -200;
    return base + (liked(p) ? 42 : related.has(p.category) ? 18 : 0);
  };

  /** Worth of adding `p` to a day that already has `day` (and the trip has `all`). */
  const gain = (p: Place, day: Place[], all: Place[], addedCost: number): number => {
    const sameDay = day.filter((q) => q.category === p.category).length;
    const sameTrip = all.filter((q) => q.category === p.category).length;
    // On a longer trip a big day out is worth the road.
    const road = p.dayTrip && days >= 4 ? 0.2 : 0.6;
    const again = p.kind === 'activity' ? 24 * sameTrip + 16 * day.filter((q) => q.kind === 'activity').length : 9 * sameDay + 2 * sameTrip;
    return want(p) - road * addedCost - 0.13 * p.minutes - again;
  };
  return { gain };
}

export interface PlanRequest {
  days: number;
  startDate: string | null;
  interests: Interest[];
  pace: Pace;
  /** Already visited, or not wanted. */
  exclude?: (id: string) => boolean;
  /** First day of this leg within the whole trip. */
  firstDay?: number;
}

/** Plan one city: place ids for every day, in visiting order. */
export function planCity(city: City, { days, startDate, interests, pace, exclude, firstDay = 0 }: PlanRequest): { stops: string[] }[] {
  const hints = city.planning?.hints ?? {};
  const pool = [...city.places, ...(city.activities ?? [])].filter((p) => !exclude?.(p.id));
  const dates = Array.from({ length: days }, (_, i) => dateOfDay(startDate, firstDay + i));
  const plan: Place[][] = dates.map(() => []);
  const costs = plan.map(() => 0);
  const roads = plan.map(() => 0);
  const { gain } = scorer(city, interests, days);
  const maxTrips = Math.floor(days / 3);

  const used = new Set<string>();
  /** Best way in for every place and day; only the changed day is worked out again. */
  const fits = new Map<string, ReturnType<typeof insert>[]>();
  const fit = (p: Place, d: number) => {
    let row = fits.get(p.id);
    if (!row) fits.set(p.id, (row = []));
    if (row[d] === undefined) row[d] = openOn(hints[p.id] ?? {}, dates[d]) ? insert(city, plan[d], p, pace) : null;
    return row[d];
  };

  const addBest = (from: Place[], min: number, onlyDays?: (d: number) => boolean): Place | null => {
    const all = plan.flat();
    const trips = plan.filter((day) => day.some((p) => p.dayTrip)).length;
    let best: { p: Place; d: number; g: number } | null = null;
    for (const p of from) {
      if (used.has(p.id)) continue;
      for (let d = 0; d < days; d++) {
        if (onlyDays && !onlyDays(d)) continue;
        if (p.dayTrip && trips >= maxTrips && !plan[d].some((q) => q.dayTrip)) continue;
        const f = fit(p, d);
        if (!f) continue;
        const g = gain(p, plan[d], all, f.run.road - roads[d]);
        if (g > min && (!best || g > best.g)) best = { p, d, g };
      }
    }
    if (!best) return null;
    const { p, d } = best;
    plan[d] = tidy(city, fit(p, d)!.order);
    const run = runDay(city, plan[d]);
    [costs[d], roads[d]] = [run.cost, run.road];
    used.add(p.id);
    fits.forEach((row) => (row[d] = undefined as never));
    return p;
  };

  // 1. A place for every favourite, as long as they leave room for the icons.
  let seeds = Math.max(1, Math.round(days * PACE[pace].stops * 0.4));
  for (const i of interests) {
    if (seeds <= 0) break;
    if (plan.flat().some((p) => matches(city, i, p))) continue;
    if (
      addBest(
        pool.filter((p) => matches(city, i, p)),
        -Infinity,
      )
    )
      seeds--;
  }
  /** Move or trade stops between days while that saves real travel. */
  const untangle = () => {
    const open = (p: Place, d: number) => openOn(hints[p.id] ?? {}, dates[d]);
    const without = (d: number, p: Place) => plan[d].filter((q) => q !== p);
    const better = (a: number, b: number, na: Place[], nb: Place[]) => {
      const ca = runDay(city, na);
      const cb = runDay(city, nb);
      if (ca.late || cb.late || ca.cost + cb.cost > costs[a] + costs[b] - 8) return false;
      [plan[a], plan[b], costs[a], costs[b], roads[a], roads[b]] = [na, nb, ca.cost, cb.cost, ca.road, cb.road];
      fits.forEach((row) => (row[a] = row[b] = undefined as never));
      return true;
    };
    /** Try every move and trade for one stop; true when one of them helped. */
    const relieve = (a: number, p: Place) => {
      for (let b = 0; b < days; b++) {
        if (a === b || !open(p, b)) continue;
        const move = plan[a].length > 1 && insert(city, plan[b], p, pace);
        if (move && better(a, b, without(a, p), move.order)) return true;
        if (b < a) continue;
        for (const q of plan[b]) {
          if (!open(q, a)) continue;
          const na = insert(city, without(a, p), q, pace);
          const nb = na && insert(city, without(b, q), p, pace);
          if (na && nb && better(a, b, na.order, nb.order)) return true;
        }
      }
      return false;
    };
    for (let pass = 0, again = true; again && pass < 3; pass++) {
      again = false;
      for (let a = 0; a < days; a++) for (const p of [...plan[a]]) if (plan[a].includes(p) && relieve(a, p)) again = true;
    }
  };

  // 2. The best of everything, then tidy up and use the time that saved.
  while (addBest(pool, 0));
  untangle();
  while (addBest(pool, 0));
  while (addBest(pool, -Infinity, (d) => !plan[d].length));
  // 3. Don't leave a day half empty.
  const thin = (d: number) => runDay(city, plan[d]).active < PACE[pace].minutes * 0.7;
  while (addBest(pool, -70, thin));
  untangle();

  // The richest city days first when nothing is tied to a date.
  if (!startDate) {
    const { highlights = [] } = city.planning ?? {};
    const shine = (day: Place[]) => day.reduce((s, p) => s + (highlights.includes(p.id) ? highlights.length - highlights.indexOf(p.id) : 0), 0);
    plan.sort((a, b) => shine(b) - shine(a));
  }
  return plan.map((day) => ({ stops: day.map((p) => p.id) }));
}

/** Favourites a plan has nothing for, and whether other dates (or any date) would change that. */
export function missingFrom(city: City, plan: TripPlan, planned: Place[]): { interest: Interest; season: boolean }[] {
  const days = plan.legs[0].days.map((_, d) => dateOfDay(plan.startDate, d));
  const all = [...city.places, ...(city.activities ?? [])];
  return plan.interests
    .filter((i) => !planned.some((p) => matches(city, i, p)))
    .map((interest) => ({
      interest,
      season: !all.some((p) => matches(city, interest, p) && days.some((d) => openOn(city.planning?.hints[p.id] ?? {}, d))),
    }));
}

/** The timetable of a planned day. */
export const timeDay = (city: City, stops: Place[]): TimedStop[] => runDay(city, stops).stops;

/** Something else for this day instead of `outId`; null when nothing fits. */
export function swapStop(
  city: City,
  day: Place[],
  outId: string,
  { planned, exclude, ...req }: Omit<PlanRequest, 'days' | 'firstDay'> & { planned: Place[]; day: number; days: number },
): string[] | null {
  const out = day.find((p) => p.id === outId);
  const rest = day.filter((p) => p.id !== outId);
  const hints = city.planning?.hints ?? {};
  const date = dateOfDay(req.startDate, req.day);
  const { gain } = scorer(city, req.interests, req.days);
  const base = runDay(city, rest).road;
  const others = planned.filter((p) => p.id !== outId);
  let best: { order: Place[]; g: number } | null = null;
  for (const p of [...city.places, ...(city.activities ?? [])]) {
    if (p.id === outId || exclude?.(p.id) || others.some((q) => q.id === p.id) || !openOn(hints[p.id] ?? {}, date)) continue;
    if (p.dayTrip && !out?.dayTrip) continue;
    const f = insert(city, rest, p, req.pace);
    if (!f) continue;
    // Like for like: an action activity is best replaced by another one.
    const g = gain(p, rest, others, f.run.road - base) + (p.category === out?.category ? 45 : 0);
    if (!best || g > best.g) best = { order: f.order, g };
  }
  return best && best.order.map((p) => p.id);
}
