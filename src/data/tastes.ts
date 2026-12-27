/**
 * What a traveller can say they love, in the trip planner: nine groups, each
 * broken down into specific tastes ("Sports" → archery, football, climbing…).
 * A city says which of its things belong to a taste in its `planning.ts`;
 * kinds of places (museums, bazaars…) are matched by category.
 */
import { ACTIVITY_CATEGORIES, type ActivityCategory, type City, type L10n, type Place, type PlaceCategory } from './types';

export type TasteGroup = ActivityCategory | 'history';
export const TASTE_GROUPS: TasteGroup[] = [...ACTIVITY_CATEGORIES, 'history'];

export type TasteId =
  | 'sky' | 'wheels' | 'targets' | 'ziplines'
  | 'boats' | 'diving' | 'fishing' | 'aquariums'
  | 'hiking' | 'cycling' | 'horses' | 'forests'
  | 'archery' | 'football' | 'climbing' | 'running' | 'skiing' | 'escape'
  | 'themeparks' | 'playworlds' | 'animals'
  | 'food' | 'crafts' | 'shopping'
  | 'views' | 'strolls' | 'wellness' | 'picnics'
  | 'mosques' | 'prayers'
  | 'palaces' | 'museums' | 'ancient';

/** A whole group ("anything sporty") or one specific taste. */
export type Interest = TasteGroup | TasteId;

export interface Taste {
  group: TasteGroup;
  emoji: string;
  name: L10n;
  /** Every place of these kinds belongs to it. */
  places?: PlaceCategory[];
}

export const TASTES: Record<TasteId, Taste> = {
  sky: { group: 'adrenaline', emoji: '🪂', name: { en: 'Flying & skydiving', ar: 'الطيران والقفز المظلي', tr: 'Uçuş ve paraşüt' } },
  wheels: { group: 'adrenaline', emoji: '🏎️', name: { en: 'Karting & quad bikes', ar: 'الكارتينغ والدراجات الرباعية', tr: 'Karting ve ATV' } },
  targets: { group: 'adrenaline', emoji: '🎯', name: { en: 'Shooting & paintball', ar: 'الرماية بالسلاح والبينتبول', tr: 'Atış ve paintball' } },
  ziplines: { group: 'adrenaline', emoji: '🌉', name: { en: 'Zip lines & ropes', ar: 'الانزلاق بالحبال', tr: 'Zipline ve ip parkuru' } },

  boats: { group: 'water', emoji: '⛵', name: { en: 'Boats & sailing', ar: 'القوارب والإبحار', tr: 'Tekne ve yelken' } },
  diving: { group: 'water', emoji: '🤿', name: { en: 'Diving & jet ski', ar: 'الغوص والجت سكي', tr: 'Dalış ve jet ski' } },
  fishing: { group: 'water', emoji: '🎣', name: { en: 'Fishing', ar: 'صيد السمك', tr: 'Balık tutma' } },
  aquariums: { group: 'water', emoji: '🐠', name: { en: 'Aquariums', ar: 'أحواض الأسماك', tr: 'Akvaryumlar' } },

  hiking: { group: 'outdoors', emoji: '🥾', name: { en: 'Hiking', ar: 'المشي الجبلي', tr: 'Doğa yürüyüşü' } },
  cycling: { group: 'outdoors', emoji: '🚲', name: { en: 'Cycling', ar: 'ركوب الدراجات', tr: 'Bisiklet' } },
  horses: { group: 'outdoors', emoji: '🐎', name: { en: 'Horse riding', ar: 'ركوب الخيل', tr: 'At binme' } },
  forests: { group: 'outdoors', emoji: '🌲', name: { en: 'Forests & parks', ar: 'الغابات والحدائق', tr: 'Ormanlar ve parklar' }, places: ['nature'] },

  archery: { group: 'sports', emoji: '🏹', name: { en: 'Archery', ar: 'رماية السهام', tr: 'Okçuluk' } },
  football: { group: 'sports', emoji: '⚽', name: { en: 'Football', ar: 'كرة القدم', tr: 'Futbol' } },
  climbing: { group: 'sports', emoji: '🧗', name: { en: 'Climbing', ar: 'التسلّق', tr: 'Tırmanış' } },
  running: { group: 'sports', emoji: '🏃', name: { en: 'Running', ar: 'الجري', tr: 'Koşu' } },
  skiing: { group: 'sports', emoji: '⛷️', name: { en: 'Skiing', ar: 'التزلّج', tr: 'Kayak' } },
  escape: { group: 'sports', emoji: '🧩', name: { en: 'Escape rooms', ar: 'غرف الهروب', tr: 'Kaçış oyunları' } },

  themeparks: { group: 'family', emoji: '🎢', name: { en: 'Theme parks', ar: 'مدن الملاهي', tr: 'Tema parkları' } },
  playworlds: { group: 'family', emoji: '🧱', name: { en: 'Indoor play', ar: 'ألعاب داخلية', tr: 'Kapalı oyun alanları' } },
  animals: { group: 'family', emoji: '🦁', name: { en: 'Animals', ar: 'الحيوانات', tr: 'Hayvanlar' } },

  food: { group: 'culture', emoji: '🍳', name: { en: 'Food', ar: 'الطعام', tr: 'Lezzet' } },
  crafts: { group: 'culture', emoji: '🖌️', name: { en: 'Art workshops', ar: 'ورش فنية', tr: 'Sanat atölyeleri' } },
  shopping: { group: 'culture', emoji: '🛍️', name: { en: 'Bazaars & shopping', ar: 'الأسواق والتسوّق', tr: 'Çarşı ve alışveriş' }, places: ['bazaar'] },

  views: { group: 'calm', emoji: '🌅', name: { en: 'Views & sunsets', ar: 'الإطلالات والغروب', tr: 'Manzara ve gün batımı' }, places: ['viewpoint'] },
  strolls: { group: 'calm', emoji: '🚋', name: { en: 'Charming streets', ar: 'الأحياء الجميلة', tr: 'Sevimli semtler' }, places: ['neighborhood'] },
  wellness: { group: 'calm', emoji: '♨️', name: { en: 'Hammam & hot springs', ar: 'الحمّام والينابيع الحارة', tr: 'Hamam ve kaplıca' } },
  picnics: { group: 'calm', emoji: '🌷', name: { en: 'Picnics, flowers & birds', ar: 'النزهات والزهور والطيور', tr: 'Piknik, çiçek ve kuşlar' } },

  mosques: { group: 'spiritual', emoji: '🕌', name: { en: 'Mosques', ar: 'المساجد', tr: 'Camiler' }, places: ['mosque'] },
  prayers: { group: 'spiritual', emoji: '🤲', name: { en: 'Special prayers & iftar', ar: 'صلوات مميّزة وإفطار', tr: 'Özel namazlar ve iftar' } },

  palaces: { group: 'history', emoji: '🏰', name: { en: 'Palaces', ar: 'القصور', tr: 'Saraylar' }, places: ['palace'] },
  museums: { group: 'history', emoji: '🖼️', name: { en: 'Museums', ar: 'المتاحف', tr: 'Müzeler' }, places: ['museum'] },
  ancient: { group: 'history', emoji: '🏛️', name: { en: 'Ancient sites', ar: 'المواقع التاريخية', tr: 'Tarihi yerler' }, places: ['historic'] },
};

export const isTaste = (i: Interest): i is TasteId => i in TASTES;

export const tastesOf = (group: TasteGroup) => (Object.keys(TASTES) as TasteId[]).filter((id) => TASTES[id].group === group);

/** Is this place or activity what the traveller meant? */
export function matches(city: City, i: Interest, p: Place): boolean {
  if (isTaste(i)) return !!city.planning?.tastes[i]?.includes(p.id) || (!p.kind && !!TASTES[i].places?.includes(p.category as PlaceCategory));
  // A whole group: its own activities, or for history (which has none) all its kinds of places.
  return i === 'history' ? tastesOf(i).some((x) => matches(city, x, p)) : p.kind === 'activity' && p.category === i;
}
