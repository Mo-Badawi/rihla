import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { CONFIG } from '@/config';
import type { City } from '@/data/types';
import { cityOfPlace, PLACES } from '@/data/world';
import { playSound, vibrate } from '@/services/feedback';
import type { TripPlan } from '@/services/planner';
import { syncProgress } from '@/services/progressSync';
import { useAuth } from './auth';
import { adoptGuest, EMPTY, mergeProgress, type ProgressState } from './progressState';
import { useSettings } from './settings';
import { loadJSON, saveJSON } from './storage';

export type Celebration =
  | { kind: 'district'; cityId: string; districtId: string }
  | { kind: 'city'; cityId: string };

interface ProgressCtx extends ProgressState {
  ready: boolean;
  isVisited: (placeId: string) => boolean;
  toggleVisit: (placeId: string) => void;
  setNote: (placeId: string, note: string) => void;
  startCity: (cityId: string) => void;
  /** Save a trip plan, or delete it with null. */
  setPlan: (plan: TripPlan | null) => void;
  cityStats: (city: City) => { done: number; total: number; pct: number };
  districtStats: (city: City, districtId: string) => { done: number; total: number };
  /** Things to do (separate from finishing the city). */
  activityStats: (city: City) => { done: number; total: number };
  /** Most recent check-in in a city (used as the "you are here" fallback). */
  lastVisitIn: (city: City) => string | null;
  celebration: Celebration | null;
  dismissCelebration: () => void;
  reset: () => void;
}

/** A guest's progress on this device. Each cloud account has its own copy next to it. */
const KEY = 'rihla.progress.v1';
const keyOf = (account: string | null) => (account ? `${KEY}.${account}` : KEY);
const Ctx = createContext<ProgressCtx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { sound, haptics } = useSettings();
  const { session, ready: authReady } = useAuth();
  const account = CONFIG.CLOUD ? (session?.user.id ?? null) : null;
  /** The progress on screen and whose it is (undefined = not loaded yet). */
  const [store, setStore] = useState<{ owner: string | null | undefined; state: ProgressState }>({ owner: undefined, state: EMPTY });
  const { owner, state } = store;
  const ready = owner !== undefined;
  const [celebration, setCelebration] = useState<Celebration | null>(null);
  const fx = useRef({ sound, haptics });
  useEffect(() => {
    fx.current = { sound, haptics };
  }, [sound, haptics]);

  // Open the right copy when someone signs in or out.
  useEffect(() => {
    if (!authReady) return;
    let current = true;
    (async () => {
      let next = await loadJSON(keyOf(account), EMPTY);
      if (account) {
        // What they did as a guest moves into their account.
        const guest = await loadJSON(KEY, EMPTY);
        if (!current) return;
        if (guest.updatedAt) {
          next = adoptGuest(next, guest);
          await saveJSON(keyOf(account), next);
          await saveJSON(KEY, EMPTY);
        }
      }
      if (current) setStore({ owner: account, state: next });
    })();
    return () => {
      current = false;
    };
  }, [authReady, account]);

  // Signed in: keep this copy and the cloud the same.
  const latest = useRef(state);
  const sync = useRef<ReturnType<typeof syncProgress> | null>(null);
  useEffect(() => {
    if (!owner) return;
    const s = syncProgress(
      owner,
      () => latest.current,
      (remote) => setStore((prev) => (prev.owner === owner ? { owner, state: mergeProgress(prev.state, remote) } : prev)),
    );
    sync.current = s;
    return () => {
      s.stop();
      sync.current = null;
    };
  }, [owner]);

  // Every change is saved on the device first, then sent.
  useEffect(() => {
    latest.current = state;
    if (owner === undefined || !state.updatedAt) return;
    saveJSON(keyOf(owner), state);
    sync.current?.push();
  }, [owner, state]);

  const commit = useCallback((updater: (s: ProgressState) => ProgressState) => {
    setStore((prev) => ({ ...prev, state: { ...updater(prev.state), updatedAt: new Date().toISOString() } }));
  }, []);

  const toggleVisit = useCallback(
    (placeId: string) => {
      const place = PLACES[placeId];
      if (!place) return;
      const city = cityOfPlace(placeId);
      if (!city) return;
      const activity = place.kind === 'activity';
      const wasVisited = !!state.visits[placeId];

      const now = new Date().toISOString();
      const visits = { ...state.visits };
      const removed = { ...state.removed };
      if (wasVisited) {
        delete visits[placeId];
        removed[placeId] = now;
      } else {
        visits[placeId] = { at: now };
        delete removed[placeId];
      }

      // Work out whether this check-in completes a district or the city.
      let event: Celebration | null = null;
      if (!wasVisited && !activity) {
        const cityDone = city.places.every((p) => visits[p.id]);
        const districtDone = city.places
          .filter((p) => p.districtId === place.districtId)
          .every((p) => visits[p.id]);
        if (cityDone) event = { kind: 'city', cityId: city.id };
        else if (districtDone) event = { kind: 'district', cityId: city.id, districtId: place.districtId };
      }

      commit((s) => {
        const completed = { ...s.completed };
        if (event?.kind === 'city') completed[city.id] = new Date().toISOString();
        if (wasVisited && !activity) delete completed[city.id];
        return {
          ...s,
          visits,
          removed,
          completed,
          currentCityId: city.id,
          started: s.started[city.id] ? s.started : { ...s.started, [city.id]: new Date().toISOString() },
        };
      });

      const sfx = event?.kind ?? (wasVisited ? 'uncheck' : 'check');
      playSound(sfx, fx.current.sound);
      vibrate(sfx, fx.current.haptics);
      if (event) setCelebration(event);
    },
    [state.visits, state.removed, commit],
  );

  const value = useMemo<ProgressCtx>(
    () => ({
      ...state,
      ready,
      celebration,
      isVisited: (id) => !!state.visits[id],
      toggleVisit,
      setNote: (id, note) =>
        commit((s) =>
          s.visits[id] ? { ...s, visits: { ...s.visits, [id]: { ...s.visits[id], note, u: new Date().toISOString() } } } : s,
        ),
      startCity: (cityId) => {
        playSound('start', fx.current.sound);
        vibrate('start', fx.current.haptics);
        commit((s) => ({
          ...s,
          currentCityId: cityId,
          started: s.started[cityId] ? s.started : { ...s.started, [cityId]: new Date().toISOString() },
        }));
      },
      setPlan: (plan) => commit((s) => ({ ...s, plan, planAt: new Date().toISOString() })),
      cityStats: (city) => {
        const total = city.places.length;
        const done = city.places.filter((p) => state.visits[p.id]).length;
        return { done, total, pct: total ? done / total : 0 };
      },
      activityStats: (city) => {
        const as = city.activities ?? [];
        return { done: as.filter((a) => state.visits[a.id]).length, total: as.length };
      },
      districtStats: (city, districtId) => {
        const ps = city.places.filter((p) => p.districtId === districtId);
        return { done: ps.filter((p) => state.visits[p.id]).length, total: ps.length };
      },
      lastVisitIn: (city) => {
        let best: string | null = null;
        let at = '';
        for (const p of city.places) {
          const v = state.visits[p.id];
          if (v && v.at > at) {
            at = v.at;
            best = p.id;
          }
        }
        return best;
      },
      dismissCelebration: () => setCelebration(null),
      reset: () => commit(() => ({ ...EMPTY, resetAt: new Date().toISOString() })),
    }),
    [state, ready, celebration, toggleVisit, commit],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useProgress(): ProgressCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error('useProgress outside ProgressProvider');
  return c;
}
