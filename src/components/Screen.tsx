import { router } from 'expo-router';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { useSettings, type ThemeMode } from '@/store/settings';
import { ContentWidthProvider, usePagePadding, useLayout, useWide } from './layout';
import { Bouncy, BRAND, IconButton, RADIUS, Row, Txt } from './ui';

/** True for the three tab pages (they already have the dock or the top navigation). */
export const InTabs = createContext(false);

/* ─────────────────────────── Logo ─────────────────────────── */

/** The mark: an R drawn as a route, from a start point to a destination. Same drawing as public/logo.svg. */
export function LogoMark({ size = 38 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <Rect width={40} height={40} rx={11} fill={BRAND.ultra} />
      <Path
        d="M12 30 V10.5 H20.5 A6.2 6.2 0 0 1 20.5 22.9 H12 M19.5 23 L28 30"
        fill="none"
        stroke={BRAND.saffron}
        strokeWidth={4.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={12} cy={30} r={4.2} fill="#FFFFFF" />
      <Circle cx={28.5} cy={30} r={4.8} fill={BRAND.orange} stroke="#FFFFFF" strokeWidth={2.4} />
    </Svg>
  );
}

/** The mark as a way home, for pages whose bar shows a title instead of the full logo. */
export function LogoHome({ size = 38 }: { size?: number }) {
  return (
    <Bouncy onPress={() => router.navigate('/journey')} accessibilityLabel="Rihla">
      <LogoMark size={size} />
    </Bouncy>
  );
}

export function Logo() {
  const { isRTL } = useSettings();
  return (
    <Row gap={10}>
      <LogoMark />
      <Txt variant="title" style={{ fontSize: 26, lineHeight: 32 }}>
        {isRTL ? 'رحلة' : 'Rihla'}
      </Txt>
    </Row>
  );
}

const NEXT_MODE: Record<ThemeMode, ThemeMode> = { light: 'dark', dark: 'system', system: 'light' };

export function ThemeToggle() {
  const { themeMode, set, t } = useSettings();
  return (
    <IconButton
      name={themeMode === 'light' ? 'sunny' : themeMode === 'dark' ? 'moon' : 'contrast'}
      size={42}
      accessibilityLabel={`${t('appearance')}: ${t(themeMode)}`}
      onPress={() => set({ themeMode: NEXT_MODE[themeMode] })}
    />
  );
}

/* ─────────────────────────── Navigation ─────────────────────────── */

export const NAV = [
  { name: 'journey', label: 'tabJourney', icon: ['compass', 'compass-outline'] },
  { name: 'plan', label: 'tabPlan', icon: ['calendar', 'calendar-outline'] },
  { name: 'passport', label: 'tabPassport', icon: ['book', 'book-outline'] },
  { name: 'settings', label: 'tabSettings', icon: ['options', 'options-outline'] },
] as const;

/** Page links in the wide top bar. */
export function NavLinks({ active, onPress }: { active?: string; onPress?: (name: string) => void }) {
  const { t, colors } = useSettings();
  return (
    <Row gap={6}>
      {NAV.map((n) => {
        const on = n.name === active;
        return (
          <Bouncy
            key={n.name}
            accessibilityRole="tab"
            accessibilityState={{ selected: on }}
            accessibilityLabel={t(n.label)}
            onPress={() => (onPress ? onPress(n.name) : router.navigate(`/${n.name}` as never))}
            style={{ minHeight: 42, justifyContent: 'center', borderRadius: 21, paddingHorizontal: 20, backgroundColor: on ? colors.text : 'transparent' }}
          >
            <Txt variant="label" color={on ? colors.bg : colors.text} style={{ fontSize: 15, lineHeight: 20 }}>
              {t(n.label)}
            </Txt>
          </Bouncy>
        );
      })}
    </Row>
  );
}

/** The top bar. Wide screens get the page links in it; phones get a back button or the logo. */
export function AppBar({
  title,
  back,
  right,
  links,
}: {
  title?: string;
  back?: string;
  right?: ReactNode;
  /** Page links on wide screens (off for welcome and sign-in). */
  links?: ReactNode;
}) {
  const { colors } = useSettings();
  const insets = useSafeAreaInsets();
  const { lg } = useLayout();
  const pad = usePagePadding();
  return (
    <View style={{ backgroundColor: colors.bg, paddingTop: insets.top }}>
      <Row gap={12} style={{ paddingHorizontal: pad, minHeight: lg ? 80 : 66 }}>
        {(lg || !back) && <Logo />}
        {back && (
          <Row gap={12} style={{ flex: 1, [lg ? 'marginHorizontal' : 'margin']: lg ? 20 : 0 }}>
            <IconButton
              name="arrow-back"
              size={42}
              accessibilityLabel="back"
              onPress={() => (router.canGoBack() ? router.back() : router.replace(back as never))}
            />
            <Txt variant="h2" numberOfLines={1} style={{ flex: 1 }}>
              {title}
            </Txt>
          </Row>
        )}
        {!back && <View style={{ flex: 1 }} />}
        {lg && (links ?? (back ? <NavLinks /> : null))}
        {right}
        {back && !lg && <LogoHome />}
      </Row>
    </View>
  );
}

/* ─────────────────────────── Screen ─────────────────────────── */

/** A page: plain background, top bar, and content across the full width of the screen. */
export function Screen({
  children,
  bar,
  contentStyle,
}: {
  children: ReactNode;
  /** The top bar; tab pages have one by default. Pass `null` for none. */
  bar?: ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
}) {
  const { colors } = useSettings();
  const insets = useSafeAreaInsets();
  const { md, lg } = useLayout();
  const inTabs = useContext(InTabs);
  const pad = usePagePadding();
  const [inner, setInner] = useState(0);
  const dock = inTabs && !lg;
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      {bar === undefined ? lg && inTabs ? null : <AppBar right={<ThemeToggle />} /> : bar}
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: pad, paddingTop: md ? 12 : 4, paddingBottom: insets.bottom + (dock ? 116 : 48) }}
      >
        <ContentWidthProvider value={inner || null}>
          <View
            onLayout={(e) => setInner(Math.floor(e.nativeEvent.layout.width))}
            style={[{ width: '100%', alignSelf: 'center', gap: md ? 24 : 18 }, contentStyle]}
          >
            {children}
          </View>
        </ContentWidthProvider>
      </ScrollView>
    </View>
  );
}

/* ─────────────────────────── Cover ─────────────────────────── */

/** The block of solid colour that opens a page, with a picture beside the text (above it on phones). */
export function Cover({ color, children, art }: { color: string; children: ReactNode; art: ReactNode }) {
  const { flip } = useSettings();
  const wide = useWide(700);
  return (
    <View
      style={{
        backgroundColor: color,
        borderRadius: wide ? RADIUS.xl : RADIUS.lg,
        overflow: 'hidden',
        flexDirection: wide ? (flip ? 'row-reverse' : 'row') : 'column-reverse',
        minHeight: wide ? 260 : undefined,
      }}
    >
      <View style={{ padding: wide ? 40 : 20, gap: 14, flex: wide ? 1.1 : undefined, justifyContent: 'center' }}>{children}</View>
      <View style={wide ? { flex: 1 } : { height: 140 }}>{art}</View>
    </View>
  );
}
