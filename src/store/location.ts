/**
 * The traveller's current GPS position, shared by every screen
 * (city checklist, full-screen map). Kept in memory only: a stale
 * position from yesterday would be worse than none.
 */
import * as Location from 'expo-location';
import { useSyncExternalStore } from 'react';
import type { LatLng } from '@/services/geo';

interface LocState {
  here: LatLng | null;
  locating: boolean;
  denied: boolean;
}

let state: LocState = { here: null, locating: false, denied: false };
const listeners = new Set<() => void>();
const emit = (patch: Partial<LocState>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

export async function locate(): Promise<void> {
  emit({ locating: true, denied: false });
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      emit({ denied: true });
      return;
    }
    const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    emit({ here: { lat: pos.coords.latitude, lng: pos.coords.longitude } });
  } catch {
    emit({ denied: true });
  } finally {
    emit({ locating: false });
  }
}

export function useLocation(): LocState & { locate: typeof locate } {
  const s = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => state,
  );
  return { ...s, locate };
}
