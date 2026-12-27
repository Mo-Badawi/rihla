import { CITIES } from '@/data/world';
import type { TripPlan } from '@/services/planner';

export interface Visit {
  /** When the traveller checked in (ISO date). */
  at: string;
  note?: string;
  /** Last change (check-in or note); `at` when missing. */
  u?: string;
}

export interface ProgressState {
  visits: Record<string, Visit>;
  /** Places that were unchecked, and when, so another device doesn't bring them back. */
  removed: Record<string, string>;
  /** When the traveller pressed "Here we go" for a city. */
  started: Record<string, string>;
  /** When a city was fully completed. */
  completed: Record<string, string>;
  /** Last city the traveller worked on. */
  currentCityId: string | null;
  /** The planned trip, and when it last changed (also when it was deleted). */
  plan: TripPlan | null;
  planAt: string;
  /** Everything before this was wiped by "Reset all progress". */
  resetAt: string;
  updatedAt: string;
}

export const EMPTY: ProgressState = {
  visits: {},
  removed: {},
  started: {},
  completed: {},
  currentCityId: null,
  plan: null,
  planAt: '',
  resetAt: '',
  updatedAt: '',
};

const changed = (v: Visit) => v.u ?? v.at;
const later = (a = '', b = '') => (a > b ? a : b);

/** A city is complete exactly when all of its places are visited. */
function withCompleted(s: ProgressState): ProgressState {
  const completed: Record<string, string> = {};
  for (const c of Object.values(CITIES)) {
    if (!c.places.length || !c.places.every((p) => s.visits[p.id])) continue;
    completed[c.id] = s.completed[c.id] ?? c.places.reduce((m, p) => later(m, s.visits[p.id].at), '');
  }
  return { ...s, completed };
}

/**
 * Combine two copies of one traveller's progress (phone and PC, device and
 * cloud). Decided place by place: the latest change wins, so nothing that was
 * only done on one device is lost. The order of the arguments doesn't matter.
 */
export function mergeProgress(a: ProgressState, b: ProgressState): ProgressState {
  const resetAt = later(a.resetAt, b.resetAt);
  const visits: Record<string, Visit> = {};
  const removed: Record<string, string> = {};
  const ids = new Set([a.visits, b.visits, a.removed, b.removed].flatMap((m) => Object.keys(m)));
  for (const id of ids) {
    const x = a.visits[id];
    const y = b.visits[id];
    const pick = x && y ? (changed(x) >= changed(y) ? x : y) : (x ?? y);
    const gone = later(a.removed[id], b.removed[id]);
    if (pick && changed(pick) > gone) {
      if (changed(pick) <= resetAt) continue;
      // Never lose a note because the other copy didn't have one.
      const note = pick.note ?? (pick === x ? y : x)?.note;
      visits[id] = note === undefined ? pick : { ...pick, note };
    } else if (gone > resetAt) removed[id] = gone;
  }
  const started: Record<string, string> = {};
  for (const [id, at] of [...Object.entries(a.started), ...Object.entries(b.started)]) {
    if (at > resetAt && (!started[id] || at < started[id])) started[id] = at;
  }
  // The plan is one thing: the last version wins as a whole.
  const planned = a.planAt === b.planAt ? (JSON.stringify(a.plan) >= JSON.stringify(b.plan) ? a : b) : a.planAt > b.planAt ? a : b;
  const keepPlan = planned.planAt > resetAt;
  const newest = a.updatedAt >= b.updatedAt ? a : b;
  return withCompleted({
    visits,
    removed,
    started,
    completed: { ...b.completed, ...a.completed },
    currentCityId: newest.currentCityId ?? a.currentCityId ?? b.currentCityId,
    plan: keepPlan ? planned.plan : null,
    planAt: keepPlan ? planned.planAt : '',
    resetAt,
    updatedAt: later(a.updatedAt, b.updatedAt),
  });
}

/** Add what a guest did on this device to their account. A guest never removes anything from it. */
export const adoptGuest = (account: ProgressState, guest: ProgressState) =>
  mergeProgress(account, { ...guest, removed: {}, resetAt: '', planAt: guest.plan ? guest.planAt : '' });

/** The same text for the same progress, whatever the key order. */
export const fingerprint = (s: ProgressState) =>
  JSON.stringify(s, (_, v) => (v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).sort(([x], [y]) => (x < y ? -1 : 1))) : v));
