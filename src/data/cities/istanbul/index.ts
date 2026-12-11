import type { City } from '../../types';
import { activitiesAction } from './activities-1';
import { activitiesMore } from './activities-2';
import { asianPlaces } from './places-asian';
import { europeanPlaces } from './places-european';
import { extraPlaces } from './places-extra';
import { historicPlaces } from './places-historic';

export const istanbul: City = {
  id: 'istanbul',
  countryId: 'tr',
  emoji: '🕌',
  colors: ['#0F4C5C', '#E36414'],
  center: { lat: 41.0082, lng: 28.9784 },
  name: { en: 'Istanbul', ar: 'إسطنبول', tr: 'İstanbul' },
  tagline: {
    en: 'Where two continents meet',
    ar: 'حيث تلتقي القارتان',
    tr: 'İki kıtanın buluştuğu yer',
  },
  districts: [
    { id: 'sultanahmet', emoji: '🕌', name: { en: 'Sultanahmet & Eminönü', ar: 'السلطان أحمد وأمين أونو', tr: 'Sultanahmet ve Eminönü' } },
    { id: 'fatih', emoji: '🎨', name: { en: 'Fatih, Fener & Balat', ar: 'الفاتح والفنار وبلاط', tr: 'Fatih, Fener ve Balat' } },
    { id: 'eyup', emoji: '⛵', name: { en: 'Eyüp & the Golden Horn', ar: 'أيوب والقرن الذهبي', tr: 'Eyüp ve Haliç' } },
    { id: 'beyoglu', emoji: '🗼', name: { en: 'Beyoğlu, Galata & Karaköy', ar: 'بك أوغلو وغلطة وكاراكوي', tr: 'Beyoğlu, Galata ve Karaköy' } },
    { id: 'besiktas', emoji: '🏰', name: { en: 'Beşiktaş & the Bosphorus shore', ar: 'بشكتاش وساحل البوسفور', tr: 'Beşiktaş ve Boğaz kıyısı' } },
    { id: 'bosphorus', emoji: '🌲', name: { en: 'Upper Bosphorus & the North', ar: 'شمال البوسفور', tr: 'Yukarı Boğaz ve Kuzey' } },
    { id: 'uskudar', emoji: '🌅', name: { en: 'Üsküdar', ar: 'أسكدار', tr: 'Üsküdar' } },
    { id: 'kadikoy', emoji: '🎭', name: { en: 'Kadıköy & Moda', ar: 'قاضي كوي ومودا', tr: 'Kadıköy ve Moda' } },
    { id: 'islands', emoji: '🏝️', name: { en: 'Princes’ Islands', ar: 'جزر الأميرات', tr: 'Adalar' } },
  ],
  places: [...historicPlaces, ...europeanPlaces, ...asianPlaces, ...extraPlaces],
  activities: [...activitiesAction, ...activitiesMore],
};

/** Places on the Asian side of the Bosphorus (for the "Two continents" achievement). */
export const ISTANBUL_ASIAN_DISTRICTS = new Set(['uskudar', 'kadikoy', 'islands']);
export const ISTANBUL_ASIAN_EXTRA = new Set(['ist-yoros', 'ist-hidiv']);
