import type { ActivityCategory, PlaceCategory } from '@/data/types';
import type { StringKey } from '@/i18n/strings';
import type { ToneName } from '@/theme/colors';
import type { IconName } from './ui';

export const CATEGORY_ICON: Record<PlaceCategory | ActivityCategory, IconName> = {
  mosque: 'moon',
  church: 'flame-outline',
  palace: 'business',
  museum: 'easel',
  bazaar: 'basket',
  viewpoint: 'eye',
  nature: 'leaf',
  neighborhood: 'home',
  historic: 'library',
  experience: 'sparkles',
  // Activities
  adrenaline: 'flash',
  water: 'water',
  outdoors: 'trail-sign',
  sports: 'medal',
  family: 'happy',
  culture: 'color-palette',
  calm: 'cafe',
  spiritual: 'heart',
};

export const ACTIVITY_EMOJI: Record<ActivityCategory, string> = {
  adrenaline: '⚡',
  water: '🌊',
  outdoors: '🥾',
  sports: '🏹',
  family: '🎡',
  culture: '🎨',
  calm: '🍃',
  spiritual: '🕌',
};

/** "Free", "$", "$$", "$$$". */
export const priceLabel = (price: number, free: string) => (price === 0 ? free : '$'.repeat(price));

type T = (k: StringKey, p?: Record<string, string | number>) => string;

export function formatMinutes(min: number, t: T): string {
  if (min < 60) return t('minutesN', { n: min });
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${t('hoursN', { n: h })} ${t('minutesN', { n: m })}` : t('hoursN', { n: h });
}

/** Colour family for each category's icon badge. */
export const CATEGORY_TONE: Record<PlaceCategory | ActivityCategory, ToneName> = {
  mosque: 'primary',
  church: 'cobalt',
  palace: 'must',
  museum: 'cobalt',
  bazaar: 'accent',
  viewpoint: 'primary',
  nature: 'success',
  neighborhood: 'accent',
  historic: 'must',
  experience: 'gem',
  adrenaline: 'accent',
  water: 'cobalt',
  outdoors: 'success',
  sports: 'must',
  family: 'gem',
  culture: 'accent',
  calm: 'primary',
  spiritual: 'primary',
};
