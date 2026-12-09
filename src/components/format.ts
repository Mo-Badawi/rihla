import type { PlaceCategory } from '@/data/types';
import type { StringKey } from '@/i18n/strings';
import type { IconName } from './ui';

export const CATEGORY_ICON: Record<PlaceCategory, IconName> = {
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
};

type T = (k: StringKey, p?: Record<string, string | number>) => string;

export function formatMinutes(min: number, t: T): string {
  if (min < 60) return t('minutesN', { n: min });
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${t('hoursN', { n: h })} ${t('minutesN', { n: m })}` : t('hoursN', { n: h });
}
