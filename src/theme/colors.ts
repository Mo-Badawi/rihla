/**
 * Rihla design tokens, from the Sarman design system: "a Turkish mosque".
 *
 * Light: day in the mosque: limestone and ivory walls, İznik tiles
 *        (turquoise, cobalt, coral-red), gilded calligraphy.
 * Dark:  night at the mosque: a near-black dome lit by gold lamps (kandil)
 *        and turquoise tiles (GitHub-style neutrals).
 *
 * Every colour that fills something has three tones:
 *   main (fills and text), soft (tinted backgrounds), ink (the 3D "edge"
 *   under buttons and tiles).
 */
export interface Palette {
  dark: boolean;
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
  /** Text on top of a filled colour (white by day, near-black at night). */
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
  /** Edge under gold buttons. */
  mustDeep: string;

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
  /** Soft light behind the page: sun through mosque windows / gold lamps. */
  glow: [string, string, string];
  glowStrength: number;

  /** Parchment treasure map. */
  mapPaper: string;
  mapPaper2: string;
  mapInk: string;
  mapSea: string;

  /** Istanbul skyline: sunset by day, moonlight by night. */
  sky: {
    top: string;
    bottom: string;
    sun: string;
    sunCut: string;
    star: string;
    far: string;
    city: string;
    tower: string;
    towerDark: string;
    window: string;
    roof: string;
    seaTop: string;
    seaBottom: string;
    wave: string;
    gull: string;
    quay: string;
    quayEdge: string;
  };
}

export const light: Palette = {
  dark: false,
  bg: '#FBF7F0',
  surface: '#FFFFFF',
  surfaceAlt: '#F4EEE3',
  border: '#E6DECF',
  borderStrong: '#D6CBB6',
  text: '#1C2336',
  textDim: '#565D70',

  primary: '#00717A',
  primarySoft: '#D4F2F0',
  primaryInk: '#005A62',
  primaryText: '#FFFFFF',

  accent: '#C02B38',
  accentSoft: '#FCE4E4',
  accentInk: '#961A26',

  cobalt: '#2452C4',
  cobaltSoft: '#E1E9FC',
  cobaltInk: '#163896',

  gem: '#7C3AED',
  gemBg: '#EFE7FF',
  gemInk: '#5521B5',

  must: '#F0A818',
  mustBg: '#FDF1CD',
  mustInk: '#7D5000',
  mustDeep: '#C48000',

  pink: '#B8306D',
  pinkSoft: '#FDE5F0',
  pinkInk: '#8C1C50',

  success: '#147643',
  successBg: '#DAF5E4',
  successInk: '#0A5C32',

  danger: '#C62533',
  dangerBg: '#FDE2E4',
  dangerInk: '#901420',

  overlay: 'rgba(16,20,36,0.55)',
  glow: ['#006E7C', '#C2861A', '#234694'],
  glowStrength: 0.09,

  mapPaper: '#F5E6C4',
  mapPaper2: '#E8D0A0',
  mapInk: '#784E22',
  mapSea: '#1E808C',

  sky: {
    top: '#FFC58F',
    bottom: '#FFEEDC',
    sun: '#FF9F45',
    sunCut: 'transparent',
    star: 'transparent',
    far: '#E7A07C',
    city: '#8A4660',
    tower: '#E0B98D',
    towerDark: '#B98F66',
    window: '#FFE3A1',
    roof: '#4F67AA',
    seaTop: '#36A9C2',
    seaBottom: '#1B7B9B',
    wave: '#C4ECF2',
    gull: '#4A4A68',
    quay: '#D1A274',
    quayEdge: '#A97B52',
  },
};

export const dark: Palette = {
  dark: true,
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

  accent: '#FF7B72',
  accentSoft: '#321214',
  accentInk: '#B0403C',

  cobalt: '#58A6FF',
  cobaltSoft: '#0D1E34',
  cobaltInk: '#1F6FEB',

  gem: '#B794F6',
  gemBg: '#221839',
  gemInk: '#7C5BC9',

  must: '#E3B341',
  mustBg: '#281F09',
  mustInk: '#E3B341',
  mustDeep: '#9E6A03',

  pink: '#EC80BA',
  pinkSoft: '#2E1022',
  pinkInk: '#A03C78',

  success: '#3FB950',
  successBg: '#0A2614',
  successInk: '#238636',

  danger: '#F85149',
  dangerBg: '#360E10',
  dangerInk: '#B62324',

  overlay: 'rgba(0,0,0,0.7)',
  glow: ['#40CED2', '#E3B341', '#388BFD'],
  glowStrength: 0.045,

  mapPaper: '#211C15',
  mapPaper2: '#14110C',
  mapInk: '#CDA868',
  mapSea: '#48AAB4',

  sky: {
    top: '#010409',
    bottom: '#161F33',
    sun: '#F2E6C2',
    sunCut: '#141B2B',
    star: '#FFF6D8',
    far: '#2D3A57',
    city: '#161D2C',
    tower: '#273246',
    towerDark: '#1D2636',
    window: '#E3B341',
    roof: '#34476E',
    seaTop: '#0F2A44',
    seaBottom: '#0A1626',
    wave: '#3C6A96',
    gull: '#C9D1D9',
    quay: '#0D1117',
    quayEdge: '#30363D',
  },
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
  const on = c.dark ? c.bg : '#FFFFFF';
  switch (name) {
    case 'primary':
      return { main: c.primary, soft: c.primarySoft, ink: c.primaryInk, on, onSoft: c.dark ? c.primary : c.primaryInk };
    case 'accent':
      return { main: c.accent, soft: c.accentSoft, ink: c.accentInk, on, onSoft: c.accent };
    case 'cobalt':
      return { main: c.cobalt, soft: c.cobaltSoft, ink: c.cobaltInk, on, onSoft: c.cobalt };
    case 'gem':
      return { main: c.gem, soft: c.gemBg, ink: c.gemInk, on, onSoft: c.dark ? c.gem : c.gemInk };
    case 'must':
      return { main: c.must, soft: c.mustBg, ink: c.mustDeep, on: '#3C2600', onSoft: c.mustInk };
    case 'pink':
      return { main: c.pink, soft: c.pinkSoft, ink: c.pinkInk, on, onSoft: c.pink };
    case 'success':
      return { main: c.success, soft: c.successBg, ink: c.successInk, on, onSoft: c.success };
    case 'danger':
      return { main: c.danger, soft: c.dangerBg, ink: c.dangerInk, on, onSoft: c.danger };
  }
}
