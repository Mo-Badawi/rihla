import {
  Rubik_400Regular,
  Rubik_500Medium,
  Rubik_600SemiBold,
  Rubik_700Bold,
  Rubik_800ExtraBold,
  Rubik_900Black,
} from '@expo-google-fonts/rubik';
import type { TextStyle } from 'react-native';

/**
 * One strong typeface for all three languages: Rubik. Slightly rounded
 * corners (playful) on a solid geometric build (strong), with full Latin,
 * Turkish and Arabic coverage, so a screen never mixes two fonts.
 *
 * Each weight is its own font file, so the family is picked by weight instead
 * of relying on `fontWeight` (which would make the browser fake a bold).
 */
export const FONT_FILES = {
  Rubik_400Regular,
  Rubik_500Medium,
  Rubik_600SemiBold,
  Rubik_700Bold,
  Rubik_800ExtraBold,
  Rubik_900Black,
};

const FAMILY: Record<number, string> = {
  400: 'Rubik_400Regular',
  500: 'Rubik_500Medium',
  600: 'Rubik_600SemiBold',
  700: 'Rubik_700Bold',
  800: 'Rubik_800ExtraBold',
  900: 'Rubik_900Black',
};

function toWeight(w: TextStyle['fontWeight']): number {
  const n = w === 'bold' ? 700 : w === 'normal' || w === undefined ? 400 : Number(w);
  return Math.min(900, Math.max(400, Math.round(n / 100) * 100));
}

/** The font family for a weight. */
export function fontFor(weight: TextStyle['fontWeight']): string {
  return FAMILY[toWeight(weight)];
}

/** CSS font stack for the map (a web view): the app font when present, then system fonts. */
export const CSS_FONT_STACK = '"Rubik_500Medium", "Rubik", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
