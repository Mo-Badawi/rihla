/**
 * Sound effects + haptics. Players are created lazily once and reused.
 */
import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

const SOURCES = {
  tap: require('../../assets/sounds/tap.wav'),
  check: require('../../assets/sounds/check.wav'),
  uncheck: require('../../assets/sounds/uncheck.wav'),
  district: require('../../assets/sounds/district.wav'),
  city: require('../../assets/sounds/city.wav'),
  start: require('../../assets/sounds/start.wav'),
} as const;

export type SoundName = keyof typeof SOURCES;

const players: Partial<Record<SoundName, AudioPlayer>> = {};
let modeSet = false;

function player(name: SoundName): AudioPlayer | null {
  try {
    if (!modeSet) {
      modeSet = true;
      // Short effects that mix with the user's music. They can be turned off in Settings.
      setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers' }).catch(() => {});
    }
    if (!players[name]) players[name] = createAudioPlayer(SOURCES[name]);
    return players[name] ?? null;
  } catch {
    return null;
  }
}

/** Warm up the players so the first check-in has no delay. */
export function preloadSounds() {
  (Object.keys(SOURCES) as SoundName[]).forEach(player);
}

export function playSound(name: SoundName, enabled: boolean) {
  if (!enabled) return;
  const p = player(name);
  if (!p) return;
  try {
    p.volume = name === 'tap' ? 0.4 : 0.8;
    p.seekTo(0).catch(() => {});
    p.play();
  } catch {
    // audio is a nice-to-have; never crash for it
  }
}

const HAPTIC: Record<SoundName, () => Promise<void>> = {
  tap: () => Haptics.selectionAsync(),
  check: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium),
  uncheck: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light),
  district: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  city: () => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success),
  start: () => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy),
};

export function vibrate(name: SoundName, enabled: boolean) {
  if (!enabled || Platform.OS === 'web') return;
  HAPTIC[name]().catch(() => {});
}
