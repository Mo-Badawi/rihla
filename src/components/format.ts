import type { ActivityCategory, Lang, PlaceCategory } from '@/data/types';
import { isTaste, TASTES, type Interest, type TasteGroup } from '@/data/tastes';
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

export const ACTIVITY_EMOJI: Record<TasteGroup, string> = {
  history: '🏛️',
  adrenaline: '⚡',
  water: '🌊',
  outdoors: '🥾',
  sports: '🏹',
  family: '🎡',
  culture: '🎨',
  calm: '🍃',
  spiritual: '🕌',
};

export const interestEmoji = (i: Interest) => (isTaste(i) ? TASTES[i].emoji : ACTIVITY_EMOJI[i]);

/** "Free", "$", "$$", "$$$". */
export const priceLabel = (price: number, free: string) => (price === 0 ? free : '$'.repeat(price));

/** "2 days", with Arabic's own forms for one, two, 3–10 and more. */
export function daysLabel(n: number, lang: Lang): string {
  if (lang === 'tr') return `${n} gün`;
  if (lang === 'ar') return n === 1 ? 'يوم واحد' : n === 2 ? 'يومان' : n <= 10 ? `${n} أيام` : `${n} يومًا`;
  return n === 1 ? '1 day' : `${n} days`;
}

/** Date in the traveller's language, always with 0–9 digits like the rest of the app. */
export const formatDate = (d: Date, lang: Lang, o: Intl.DateTimeFormatOptions) =>
  d.toLocaleDateString(lang === 'ar' ? 'ar-u-nu-latn' : lang === 'tr' ? 'tr-TR' : 'en-GB', o);

/** 570 → "09:30". Rounded to five minutes: these are estimates. */
export function clock(min: number): string {
  const r = Math.round(min / 5) * 5;
  return `${String(Math.floor(r / 60)).padStart(2, '0')}:${String(r % 60).padStart(2, '0')}`;
}

/** "Sultanahmet & Eminönü" → "Sultanahmet". */
export const shortName = (name: string) =>
  name
    .split(/[:：]/)[0]
    .split(/,|&|،| ve | و/)[0]
    .trim();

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
