import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { City } from '@/data/types';
import { cityOfPlace, PLACES } from '@/data/world';
import { playSound, vibrate } from '@/services/feedback';
import { pullProgress, pushProgress } from '@/services/sync';
import { useAuth } from './auth';
import { useSettings } from './settings';
import { loadJSON, saveJSON } from './storage';

export interface Visit {
  at: string; // ISO date
  note?: string;
}

export interface ProgressState {
  visits: Record<string, Visit>;
  /** When the traveller pressed "Here we go" for a city. */
  started: Record<string, string>;
  /** When a city was fully completed. */
  completed: Record<string, string>;
  /** Last city the traveller worked on. */
  currentCityId: string | null;
  updatedAt: string;
}

export type Celebration =
  | { kind: 'district'; cityId: string; districtId: string }
  | { kind: 'city'; cityId: string };

interface ProgressCtx extends ProgressState {
  ready: boolean;
  isVisited: (placeId: string) => boolean;
  toggleVisit: (placeId: string) => void;
  setNote: (placeId: string, note: string) => void;
  startCity: (cityId: string) => void;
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

const KEY = 'rihla.progress.v1';
const EMPTY: ProgressState = { visits: {}, started: {}, completed: {}, currentCityId: null, updatedAt: '' };
const Ctx = createContext<ProgressCtx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { sound, haptics } = useSettings();
  const { session } = useAuth();
  const [state, setState] = useState<ProgressState>(EMPTY);
  const [ready, setReady] = useState(false);
  const [celebration, setCelebration] = useState<Celebration | null>(null);
  const fx = useRef({ sound, haptics });
  useEffect(() => {
    fx.current = { sound, haptics };
  }, [sound, haptics]);

  useEffect(() => {
    loadJSON(KEY, EMPTY).then((s) => {
      setState(s);
      setReady(true);
    });
  }, []);

  // When a user signs in, take the server copy if it is newer.
  useEffect(() => {
    pullProgress(session).then((remote) => {
      if (remote && remote.updatedAt > state.updatedAt) {
        setState(remote);
        saveJSON(KEY, remote);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  const commit = useCallback(
    (updater: (s: ProgressState) => ProgressState) => {
      setState((prev) => {
        const next = { ...updater(prev), updatedAt: new Date().toISOString() };
        saveJSON(KEY, next);
        pushProgress(session, next);
        return next;
      });
    },
    [session],
  );

  const toggleVisit = useCallback(
    (placeId: string) => {
      const place = PLACES[placeId];
      if (!place) return;
      const city = cityOfPlace(placeId);
      if (!city) return;
      const activity = place.kind === 'activity';
      const wasVisited = !!state.visits[placeId];

      const visits = { ...state.visits };
      if (wasVisited) delete visits[placeId];
      else visits[placeId] = { at: new Date().toISOString() };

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
    [state.visits, commit],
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
          s.visits[id] ? { ...s, visits: { ...s.visits, [id]: { ...s.visits[id], note } } } : s,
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
      reset: () => commit(() => EMPTY),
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
