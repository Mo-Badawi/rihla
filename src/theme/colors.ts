/**
 * Rihla design tokens: "tickets and stamps".
 *
 * The look comes from paper travel: airline tickets, postage stamps,
 * departure boards and transit maps. Big flat blocks of colour, no gradients,
 * no textures behind the page.
 *
 * Light: a cool mist page, white tickets, ultramarine as the brand colour,
 *        signal orange for actions, saffron for highlights.
 * Dark:  the same tickets on a night-flight navy.
 */

/** Fixed brand colours, the same in both themes (covers, board, dock, logo). */
export const BRAND = {
  ultra: '#2036E8',
  ink: '#0B1437',
  orange: '#FF5A1F',
  saffron: '#FFBF1F',
  mist: '#EAF0F6',
  plum: '#8A0F78',
  green: '#12A66A',
};

export interface Palette {
  dark: boolean;
  bg: string;
  surface: string;
  /** Quiet fills: tracks, muted tags. */
  surfaceAlt: string;
  border: string;
  text: string;
  textDim: string;
  /** The departure board and the dock. */
  board: string;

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

  pink: string;
  pinkSoft: string;
  pinkInk: string;

  success: string;
  successBg: string;
  successInk: string;

  danger: string;
  dangerBg: string;
  dangerInk: string;

  overlay: string;
}

export const light: Palette = {
  dark: false,
  bg: '#EAF0F6',
  surface: '#FFFFFF',
  surfaceAlt: '#DCE5EF',
  border: '#C5D1DF',
  text: '#0B1437',
  textDim: '#4F5C7A',
  board: '#0B1437',

  primary: '#2036E8',
  primarySoft: '#DDE2FF',
  primaryInk: '#1526AD',
  primaryText: '#FFFFFF',

  accent: '#FF5A1F',
  accentSoft: '#FFE2D6',
  accentInk: '#B23200',

  cobalt: '#0A7CCB',
  cobaltSoft: '#D6ECFC',
  cobaltInk: '#075A94',

  gem: '#B5179E',
  gemBg: '#FBE0F5',
  gemInk: '#8A0F78',

  must: '#FFBF1F',
  mustBg: '#FFEFC2',
  mustInk: '#765000',

  pink: '#DB1F62',
  pinkSoft: '#FDDFEA',
  pinkInk: '#A81249',

  success: '#0B8653',
  successBg: '#D2F2E2',
  successInk: '#076641',

  danger: '#CC1F39',
  dangerBg: '#FDE0E4',
  dangerInk: '#A3142B',

  overlay: 'rgba(11,20,55,0.6)',
};

export const dark: Palette = {
  dark: true,
  bg: '#0A1130',
  surface: '#141D47',
  surfaceAlt: '#212C5C',
  border: '#364380',
  text: '#EEF2FF',
  textDim: '#A6B1D8',
  board: '#050922',

  primary: '#93A3FF',
  primarySoft: '#27347A',
  primaryInk: '#C3CCFF',
  primaryText: '#0B1437',

  accent: '#FF7A47',
  accentSoft: '#4A2430',
  accentInk: '#FF9A73',

  cobalt: '#5CBCFF',
  cobaltSoft: '#173A63',
  cobaltInk: '#8ED1FF',

  gem: '#F07AE0',
  gemBg: '#44205A',
  gemInk: '#F7A6EC',

  must: '#FFCB47',
  mustBg: '#443A33',
  mustInk: '#FFD978',

  pink: '#FF7BA8',
  pinkSoft: '#4A2047',
  pinkInk: '#FF9FC0',

  success: '#45D69B',
  successBg: '#15454A',
  successInk: '#7CE8BC',

  danger: '#FF7488',
  dangerBg: '#4C1F3D',
  dangerInk: '#FF98A7',

  overlay: 'rgba(3,6,22,0.75)',
};

/** A tone = the shades a coloured element needs. */
export interface Tone {
  main: string;
  soft: string;
  ink: string;
  /** Text on `main`. */
  on: string;
  /** Text and icons on `soft`. */
  onSoft: string;
}

export type ToneName = 'primary' | 'accent' | 'cobalt' | 'gem' | 'must' | 'pink' | 'success' | 'danger';

export function tone(c: Palette, name: ToneName): Tone {
  // Orange and saffron are too bright for white text; everything is bright at night.
  const on = c.dark || name === 'accent' || name === 'must' ? BRAND.ink : '#FFFFFF';
  const make = (main: string, soft: string, ink: string): Tone => ({ main, soft, ink, on, onSoft: ink });
  switch (name) {
    case 'primary':
      return make(c.primary, c.primarySoft, c.primaryInk);
    case 'accent':
      return make(c.accent, c.accentSoft, c.accentInk);
    case 'cobalt':
      return make(c.cobalt, c.cobaltSoft, c.cobaltInk);
    case 'gem':
      return make(c.gem, c.gemBg, c.gemInk);
    case 'must':
      return make(c.must, c.mustBg, c.mustInk);
    case 'pink':
      return make(c.pink, c.pinkSoft, c.pinkInk);
    case 'success':
      return make(c.success, c.successBg, c.successInk);
    case 'danger':
      return make(c.danger, c.dangerBg, c.dangerInk);
  }
}
