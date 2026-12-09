import { getLocales } from 'expo-localization';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { I18nManager, Platform, useColorScheme } from 'react-native';
import type { L10n, Lang } from '@/data/types';
import { STRINGS, type StringKey } from '@/i18n/strings';
import { dark, light, type Palette } from '@/theme/colors';
import { loadJSON, saveJSON } from './storage';

export type ThemeMode = 'system' | 'light' | 'dark';

interface SettingsState {
  lang: Lang;
  themeMode: ThemeMode;
  sound: boolean;
  haptics: boolean;
  /** Has the user passed the welcome / auth gate (signed in or skipped)? */
  onboarded: boolean;
}

interface SettingsCtx extends SettingsState {
  ready: boolean;
  set: (patch: Partial<SettingsState>) => void;
  t: (key: StringKey, params?: Record<string, string | number>) => string;
  /** Pick the current language from translated content. */
  l: (v: L10n) => string;
  isRTL: boolean;
  /**
   * True when our layout must be mirrored manually. The app controls direction
   * itself (instant language switch, no restart), so if the OS already forced
   * RTL we must not flip a second time.
   */
  flip: boolean;
  isDark: boolean;
  colors: Palette;
}

const KEY = 'rihla.settings.v1';

function deviceLang(): Lang {
  const code = getLocales()[0]?.languageCode;
  return code === 'ar' || code === 'tr' ? code : 'en';
}

const Ctx = createContext<SettingsCtx | null>(null);

/** Whether the OS itself mirrors layouts (never on web; on native, only if RTL was allowed). */
const NATIVE_RTL = Platform.OS !== 'web' && I18nManager.isRTL === true;

export function SettingsProvider({ children }: { children: ReactNode }) {
  const scheme = useColorScheme();
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<SettingsState>({
    lang: deviceLang(),
    themeMode: 'system',
    sound: true,
    haptics: true,
    onboarded: false,
  });

  useEffect(() => {
    loadJSON(KEY, state).then((s) => {
      setState(s);
      setReady(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = useCallback((patch: Partial<SettingsState>) => {
    setState((prev) => {
      const next = { ...prev, ...patch };
      saveJSON(KEY, next);
      return next;
    });
  }, []);

  const isRTL = state.lang === 'ar';
  useEffect(() => {
    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      document.documentElement.lang = state.lang;
    }
  }, [isRTL, state.lang]);

  const isDark = state.themeMode === 'system' ? scheme === 'dark' : state.themeMode === 'dark';

  const value = useMemo<SettingsCtx>(() => {
    const dict = STRINGS[state.lang];
    return {
      ...state,
      ready,
      set,
      isRTL,
      flip: isRTL !== NATIVE_RTL,
      isDark,
      colors: isDark ? dark : light,
      l: (v) => v[state.lang] ?? v.en,
      t: (key, params) => {
        let s = dict[key] ?? STRINGS.en[key] ?? key;
        if (params) for (const [k, v] of Object.entries(params)) s = s.replace(`{${k}}`, String(v));
        return s;
      },
    };
  }, [state, ready, set, isRTL, isDark]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSettings(): SettingsCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error('useSettings outside SettingsProvider');
  return c;
}
