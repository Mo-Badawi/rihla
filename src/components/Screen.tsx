import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, Ellipse, Path, RadialGradient, Stop } from 'react-native-svg';
import { useSettings, type ThemeMode } from '@/store/settings';
import { ContentWidthProvider, MAX_CONTENT, useLayout } from './layout';
import { alpha, IconButton, RADIUS, Row, TileBand, TilePattern, Txt } from './ui';

/** True inside the tabs when the PC sidebar is on screen (it carries the logo). */
export const SidebarShown = createContext(false);

/* ─────────────────────────── Backdrop ─────────────────────────── */

/**
 * The walls behind every page: soft light (sun through mosque windows by day,
 * gold lamps at night) and İznik tiles. Content never sits directly on the
 * tiles: it goes on a <Paper> panel.
 */
export function Backdrop() {
  const { colors } = useSettings();
  const { width: w, height: h } = useWindowDimensions();
  const s = colors.glowStrength;
  const glows: [number, number, number, number, string, number][] = [
    [0.08 * w, -0.12 * h, 1100, 620, colors.glow[0], s],
    [1.02 * w, 0.02 * h, 900, 520, colors.glow[1], s * 1.1],
    [0.5 * w, 1.12 * h, 1100, 760, colors.glow[2], s * 0.9],
  ];
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: colors.bg }]}>
      <Svg width={w} height={h} style={StyleSheet.absoluteFill}>
        <Defs>
          {glows.map(([, , , , c, a], i) => (
            <RadialGradient key={i} id={`glow${i}`} cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0" stopColor={c} stopOpacity={a} />
              <Stop offset="0.62" stopColor={c} stopOpacity={0} />
            </RadialGradient>
          ))}
        </Defs>
        {glows.map(([cx, cy, rx, ry], i) => (
          <Ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#glow${i})`} />
        ))}
      </Svg>
      <TilePattern opacity={0.7} />
    </View>
  );
}

/* ─────────────────────────── Logo ─────────────────────────── */

/** Rihla's mark: an eight-point İznik star on a turquoise tile, with a gold heart. */
export function LogoMark({ size = 36 }: { size?: number }) {
  const { colors } = useSettings();
  return (
    <View style={{ width: size, height: size + 3 }}>
      <View style={{ position: 'absolute', top: 3, width: size, height: size, borderRadius: size * 0.3, backgroundColor: colors.dark ? '#0B4F55' : '#004A51' }} />
      <LinearGradient
        colors={['#0A9AA4', '#00717A']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ width: size, height: size, borderRadius: size * 0.3, alignItems: 'center', justifyContent: 'center' }}
      >
        <Svg width={size * 0.74} height={size * 0.74} viewBox="0 0 40 40">
          <Path
            d="M20 2 L24.2 11.2 L33.4 7.6 L29.8 16.8 L38 20 L29.8 23.2 L33.4 32.4 L24.2 28.8 L20 38 L15.8 28.8 L6.6 32.4 L10.2 23.2 L2 20 L10.2 16.8 L6.6 7.6 L15.8 11.2 Z"
            fill="#FFFFFF"
          />
          <Circle cx={20} cy={20} r={6.2} fill="#F0A818" />
          <Circle cx={20} cy={20} r={2.4} fill="#C02B38" />
        </Svg>
      </LinearGradient>
    </View>
  );
}

export function Logo() {
  const { colors } = useSettings();
  return (
    <Row gap={10}>
      <LogoMark />
      <View>
        <Txt variant="title" color={colors.primary} style={{ fontSize: 22, lineHeight: 25, letterSpacing: -0.5 }}>
          Rihla
        </Txt>
        <Txt variant="tiny" dim style={{ letterSpacing: 0 }}>
          رحلة · Yolculuk
        </Txt>
      </View>
    </Row>
  );
}

/* ─────────────────────────── Top bar ─────────────────────────── */

const NEXT_THEME: Record<ThemeMode, ThemeMode> = { light: 'dark', dark: 'system', system: 'light' };
const THEME_ICON = { light: 'sunny', dark: 'moon', system: 'contrast' } as const;

export function ThemeToggle() {
  const { themeMode, set, t } = useSettings();
  return (
    <IconButton
      name={THEME_ICON[themeMode]}
      size={40}
      accessibilityLabel={`${t('appearance')}: ${t(themeMode)}`}
      onPress={() => set({ themeMode: NEXT_THEME[themeMode] })}
    />
  );
}

/**
 * Sticky top bar: the çini band, then the logo (or a back button and title)
 * and actions. Sits on the page colour, like Sarman's header.
 */
export function AppBar({ title, back, right }: { title?: string; back?: string; right?: ReactNode }) {
  const { colors } = useSettings();
  const insets = useSafeAreaInsets();
  const { md } = useLayout();
  // Inside the tabs on a PC the sidebar already shows the logo.
  const inSidebar = useContext(SidebarShown);
  return (
    <View style={{ backgroundColor: alpha(colors.bg, 0.96), borderBottomWidth: 1, borderBottomColor: alpha(colors.border, 0.7), paddingTop: insets.top }}>
      <TileBand />
      <Row gap={12} style={{ width: '100%', maxWidth: MAX_CONTENT, alignSelf: 'center', paddingHorizontal: md ? 24 : 14, paddingVertical: 9, minHeight: 62 }}>
        {back ? (
          <>
            <IconButton
              name="arrow-back"
              size={40}
              accessibilityLabel="back"
              onPress={() => (router.canGoBack() ? router.back() : router.replace(back as never))}
            />
            <Txt variant="h3" numberOfLines={1} style={{ flex: 1 }}>
              {title}
            </Txt>
          </>
        ) : (
          <Row style={{ flex: 1 }}>
            {inSidebar ? (title ? <Txt variant="h2">{title}</Txt> : null) : <Logo />}
          </Row>
        )}
        {right}
      </Row>
    </View>
  );
}

/* ─────────────────────────── Paper + Screen ─────────────────────────── */

/** Calm reading surface: text never sits on the tiles; the tiles frame it (`.paper`). */
export function Paper({ children, style, onInnerWidth }: { children: ReactNode; style?: StyleProp<ViewStyle>; onInnerWidth?: (w: number) => void }) {
  const { colors } = useSettings();
  const { md, lg } = useLayout();
  const padX = lg ? 32 : md ? 24 : 16;
  return (
    <View
      onLayout={onInnerWidth ? (e) => onInnerWidth(Math.floor(e.nativeEvent.layout.width - padX * 2 - 2)) : undefined}
      style={[
        {
          backgroundColor: alpha(colors.bg, 0.97),
          borderWidth: 1,
          borderColor: colors.border,
          borderRadius: lg ? RADIUS.lg : RADIUS.md,
          paddingHorizontal: padX,
          paddingTop: md ? 28 : 20,
          paddingBottom: md ? 36 : 28,
          gap: md ? 22 : 18,
          shadowColor: colors.dark ? '#000000' : '#282C46',
          shadowOpacity: colors.dark ? 0.5 : 0.12,
          shadowRadius: 24,
          shadowOffset: { width: 0, height: 12 },
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

/** A page: tiled backdrop, sticky top bar, and the content on a paper panel. */
export function Screen({
  children,
  bar,
  contentStyle,
}: {
  children: ReactNode;
  /** The top bar; defaults to the logo bar. Pass `null` for none. */
  bar?: ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
}) {
  const insets = useSafeAreaInsets();
  const { md, lg } = useLayout();
  const [inner, setInner] = useState(0);
  return (
    <View style={{ flex: 1 }}>
      <Backdrop />
      {bar === undefined ? <AppBar right={<ThemeToggle />} /> : bar}
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: lg ? 28 : md ? 18 : 8, paddingBottom: insets.bottom + (md ? 40 : 24) }}>
        <ContentWidthProvider value={inner || null}>
          <Paper onInnerWidth={setInner} style={[{ width: '100%', maxWidth: MAX_CONTENT, alignSelf: 'center' }, contentStyle]}>
            {children}
          </Paper>
        </ContentWidthProvider>
      </ScrollView>
    </View>
  );
}

/* ─────────────────────────── Hero card ─────────────────────────── */

/**
 * The big coloured card that opens a page: gradient glaze, white İznik tiles,
 * a solid bottom edge, and a faint watermark or an illustration.
 */
export function HeroCard({
  colors: gradient,
  children,
  watermark,
  art,
  style,
}: {
  colors: readonly [string, string, ...string[]];
  children: ReactNode;
  /** Big faint element in the corner (an icon or emoji). */
  watermark?: ReactNode;
  /** An illustration drawn above the content (e.g. the skyline). */
  art?: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={{ paddingBottom: 5 }}>
      <View style={[StyleSheet.absoluteFill, { top: 5, borderRadius: RADIUS.lg, backgroundColor: gradient[0] }]} />
      <View style={[StyleSheet.absoluteFill, { top: 5, borderRadius: RADIUS.lg, backgroundColor: 'rgba(0,0,0,0.32)' }]} />
      <LinearGradient colors={gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[{ borderRadius: RADIUS.lg, overflow: 'hidden' }, style]}>
        <TilePattern onColor opacity={0.3} />
        {watermark && <View style={{ position: 'absolute', right: -20, bottom: -26, opacity: 0.16 }}>{watermark}</View>}
        {art}
        <View style={{ padding: 20, gap: 14 }}>{children}</View>
      </LinearGradient>
    </View>
  );
}

/** Small translucent pill for hero cards (e.g. "Completed"). */
export function HeroPill({ children }: { children: ReactNode }) {
  return (
    <View
      style={{
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderColor: 'rgba(255,255,255,0.4)',
        borderWidth: 2,
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 4,
      }}
    >
      {children}
    </View>
  );
}
