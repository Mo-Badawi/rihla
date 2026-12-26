import {
  Rubik_400Regular,
  Rubik_500Medium,
  Rubik_600SemiBold,
  Rubik_700Bold,
  Rubik_800ExtraBold,
  Rubik_900Black,
} from '@expo-google-fonts/rubik';
import {
  Cairo_400Regular,
  Cairo_500Medium,
  Cairo_600SemiBold,
  Cairo_700Bold,
  Cairo_800ExtraBold,
  Cairo_900Black,
} from '@expo-google-fonts/cairo';
import { BricolageGrotesque_700Bold, BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque';
import type { TextStyle } from 'react-native';

/**
 * Headings and big numbers: Bricolage Grotesque, a poster face with character.
 * Text: Rubik. Arabic: Cairo for everything.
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
  Cairo_400Regular,
  Cairo_500Medium,
  Cairo_600SemiBold,
  Cairo_700Bold,
  Cairo_800ExtraBold,
  Cairo_900Black,
  BricolageGrotesque_700Bold,
  BricolageGrotesque_800ExtraBold,
};

const FAMILY: Record<number, string> = {
  400: 'Rubik_400Regular',
  500: 'Rubik_500Medium',
  600: 'Rubik_600SemiBold',
  700: 'Rubik_700Bold',
  800: 'Rubik_800ExtraBold',
  900: 'Rubik_900Black',
};

const ARABIC: Record<number, string> = {
  400: 'Cairo_400Regular',
  500: 'Cairo_500Medium',
  600: 'Cairo_600SemiBold',
  700: 'Cairo_700Bold',
  800: 'Cairo_800ExtraBold',
  900: 'Cairo_900Black',
};

function toWeight(w: TextStyle['fontWeight']): number {
  const n = w === 'bold' ? 700 : w === 'normal' || w === undefined ? 400 : Number(w);
  return Math.min(900, Math.max(400, Math.round(n / 100) * 100));
}

/** The font family for a weight, in the script of the current language. */
export function fontFor(weight: TextStyle['fontWeight'], arabic = false, display = false): string {
  const w = toWeight(weight);
  if (display && !arabic) return w >= 800 ? 'BricolageGrotesque_800ExtraBold' : 'BricolageGrotesque_700Bold';
  return (arabic ? ARABIC : FAMILY)[w];
}

/** CSS font stack for the map (a web view): the app font when present, then system fonts. */
export const CSS_FONT_STACK = '"Rubik_500Medium", "Cairo_600SemiBold", "Rubik", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
