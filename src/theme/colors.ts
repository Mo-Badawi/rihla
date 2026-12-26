/**
 * Rihla design tokens: "İznik tiles and a Bosphorus sunset".
 *
 * Light: limestone and ivory, turquoise and cobalt tiles, a sunset orange.
 * Dark:  near-black night (GitHub-style), with the same tiles lit up.
 *
 * Every colour that fills something has three tones:
 *   main (fills and text), soft (tinted backgrounds), ink (the 3D "edge"
 *   under buttons and tiles, and text on soft backgrounds).
 */
export interface Palette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  /** Hairlines and card rims. */
  border: string;
  /** The darker bottom edge that makes cards and buttons look pressable. */
  borderStrong: string;
  text: string;
  textDim: string;

  primary: string;
  primarySoft: string;
  primaryInk: string;
  /** Text on top of `primary`. */
  primaryText: string;

  accent: string;
  accentSoft: string;
  accentInk: string;

  cobalt: string;
  cobaltSoft: string;
  cobaltInk: string;

  gem: string;
  gemBg: string;
  gemInk: string;

  must: string;
  mustBg: string;
  mustInk: string;

  success: string;
  successBg: string;
  successInk: string;

  danger: string;
  dangerBg: string;

  overlay: string;
  /** Tile pattern strokes on the page background. */
  pattern: string;
}

export const light: Palette = {
  bg: '#FBF7F0',
  surface: '#FFFFFF',
  surfaceAlt: '#F4EEE3',
  border: '#E6DECF',
  borderStrong: '#D6CBB6',
  text: '#1C2336',
  textDim: '#5F6578',

  primary: '#00717A',
  primarySoft: '#D4F2F0',
  primaryInk: '#005A62',
  primaryText: '#FFFFFF',

  accent: '#E8590C',
  accentSoft: '#FFE8D9',
  accentInk: '#A63F06',

  cobalt: '#2452C4',
  cobaltSoft: '#E1E9FC',
  cobaltInk: '#163896',

  gem: '#7C3AED',
  gemBg: '#EFE7FF',
  gemInk: '#5521B5',

  must: '#F0A818',
  mustBg: '#FDF1CD',
  mustInk: '#7D5000',

  success: '#16A34A',
  successBg: '#DAF5E4',
  successInk: '#0E6E33',

  danger: '#C62533',
  dangerBg: '#FDE2E4',

  overlay: 'rgba(10,15,25,0.55)',
  pattern: '#00808F',
};

export const dark: Palette = {
  bg: '#010409',
  surface: '#0D1117',
  surfaceAlt: '#161B22',
  border: '#30363D',
  borderStrong: '#000000',
  text: '#E6EDF3',
  textDim: '#9198A1',

  primary: '#40CED2',
  primarySoft: '#09282C',
  primaryInk: '#148086',
  primaryText: '#010409',

  accent: '#FF8A3D',
  accentSoft: '#33190A',
  accentInk: '#B0541A',

  cobalt: '#58A6FF',
  cobaltSoft: '#0D1E34',
  cobaltInk: '#1F6FEB',

  gem: '#B794F6',
  gemBg: '#221839',
  gemInk: '#7C5BC9',

  must: '#E3B341',
  mustBg: '#281F09',
  mustInk: '#9E6A03',

  success: '#3FB950',
  successBg: '#0A2614',
  successInk: '#238636',

  danger: '#F85149',
  dangerBg: '#360E10',

  overlay: 'rgba(0,0,0,0.7)',
  pattern: '#48C8CC',
};

/** A tone = the three shades a coloured element needs. */
export interface Tone {
  main: string;
  soft: string;
  ink: string;
  /** Text on `main`. */
  on: string;
  /** Text and icons on `soft`. */
  onSoft: string;
}

export type ToneName = 'primary' | 'accent' | 'cobalt' | 'gem' | 'must' | 'success' | 'danger';

export function tone(c: Palette, name: ToneName): Tone {
  const t = rawTone(c, name);
  // On dark backgrounds the bright main colour reads better than the deep ink.
  return { ...t, onSoft: c.bg === dark.bg ? t.main : t.ink };
}

function rawTone(c: Palette, name: ToneName): Omit<Tone, 'onSoft'> {
  switch (name) {
    case 'primary':
      return { main: c.primary, soft: c.primarySoft, ink: c.primaryInk, on: c.primaryText };
    case 'accent':
      return { main: c.accent, soft: c.accentSoft, ink: c.accentInk, on: '#FFFFFF' };
    case 'cobalt':
      return { main: c.cobalt, soft: c.cobaltSoft, ink: c.cobaltInk, on: '#FFFFFF' };
    case 'gem':
      return { main: c.gem, soft: c.gemBg, ink: c.gemInk, on: '#FFFFFF' };
    case 'must':
      return { main: c.must, soft: c.mustBg, ink: c.mustInk, on: '#3C2600' };
    case 'success':
      return { main: c.success, soft: c.successBg, ink: c.successInk, on: '#FFFFFF' };
    case 'danger':
      return { main: c.danger, soft: c.dangerBg, ink: c.danger, on: '#FFFFFF' };
  }
}
