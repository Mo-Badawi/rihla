import {
  BalooBhaijaan2_400Regular,
  BalooBhaijaan2_600SemiBold,
  BalooBhaijaan2_700Bold,
  BalooBhaijaan2_800ExtraBold,
} from '@expo-google-fonts/baloo-bhaijaan-2';
import {
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
  Nunito_900Black,
} from '@expo-google-fonts/nunito';
import type { TextStyle } from 'react-native';

/**
 * Rounded, friendly type: Nunito for Latin (English, Turkish) and
 * Baloo Bhaijaan 2 for Arabic. Each weight is its own font file, so we pick
 * the family by weight instead of relying on `fontWeight` (which would make
 * the browser fake a bold on top).
 */
export const FONT_FILES = {
  Nunito_400Regular,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
  Nunito_900Black,
  BalooBhaijaan2_400Regular,
  BalooBhaijaan2_600SemiBold,
  BalooBhaijaan2_700Bold,
  BalooBhaijaan2_800ExtraBold,
};

type Weight = 400 | 600 | 700 | 800 | 900;

const LATIN: Record<Weight, string> = {
  400: 'Nunito_400Regular',
  600: 'Nunito_600SemiBold',
  700: 'Nunito_700Bold',
  800: 'Nunito_800ExtraBold',
  900: 'Nunito_900Black',
};

const ARABIC: Record<Weight, string> = {
  400: 'BalooBhaijaan2_400Regular',
  600: 'BalooBhaijaan2_600SemiBold',
  700: 'BalooBhaijaan2_700Bold',
  800: 'BalooBhaijaan2_800ExtraBold',
  900: 'BalooBhaijaan2_800ExtraBold',
};

function toWeight(w: TextStyle['fontWeight']): Weight {
  const n = w === 'bold' ? 700 : w === 'normal' || w === undefined ? 400 : Number(w);
  if (n >= 900) return 900;
  if (n >= 800) return 800;
  if (n >= 700) return 700;
  if (n >= 500) return 600;
  return 400;
}

/** The font family for a weight, in the script of the current language. */
export function fontFor(weight: TextStyle['fontWeight'], arabic: boolean): string {
  return (arabic ? ARABIC : LATIN)[toWeight(weight)];
}

/** CSS font stack for the map (a web view): the app fonts when present, then system fonts. */
export const CSS_FONT_STACK =
  '"Nunito_700Bold", "BalooBhaijaan2_600SemiBold", "Nunito", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
