/** Palette inspired by İznik tiles, the Bosphorus and Istanbul sunsets. */
export interface Palette {
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  textDim: string;
  primary: string;
  primaryText: string;
  accent: string;
  gem: string;
  gemBg: string;
  must: string;
  mustBg: string;
  success: string;
  successBg: string;
  danger: string;
  overlay: string;
  heroA: string;
  heroB: string;
}

export const light: Palette = {
  bg: '#FAF6EF',
  surface: '#FFFFFF',
  surfaceAlt: '#F1EBE0',
  border: '#E6DDCF',
  text: '#1B2430',
  textDim: '#6B7280',
  primary: '#0F4C5C',
  primaryText: '#FFFFFF',
  accent: '#E36414',
  gem: '#7C3AED',
  gemBg: '#EFE7FF',
  must: '#B45309',
  mustBg: '#FDF0D9',
  success: '#0E9F6E',
  successBg: '#DDF6EC',
  danger: '#DC2626',
  overlay: 'rgba(10,15,25,0.55)',
  heroA: '#0F4C5C',
  heroB: '#1D7A8C',
};

export const dark: Palette = {
  bg: '#0B1118',
  surface: '#141C26',
  surfaceAlt: '#1C2633',
  border: '#263241',
  text: '#EEF2F6',
  textDim: '#93A1B2',
  primary: '#3FB8C9',
  primaryText: '#062026',
  accent: '#FF8A3D',
  gem: '#B794F6',
  gemBg: '#2A2140',
  must: '#F6B04A',
  mustBg: '#3A2A12',
  success: '#34D399',
  successBg: '#10322A',
  danger: '#F87171',
  overlay: 'rgba(0,0,0,0.65)',
  heroA: '#0B3A47',
  heroB: '#145F6E',
};
