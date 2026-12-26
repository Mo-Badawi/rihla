import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSettings } from '@/store/settings';
import { IconButton, Row, TilePattern } from './ui';

/** Scrollable page on the tiled backdrop, with safe-area padding and a centred max width. */
export function Screen({
  children,
  header,
  contentStyle,
  edges = ['top'],
}: {
  children: ReactNode;
  header?: ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
  edges?: ('top' | 'bottom')[];
}) {
  const { colors, isDark } = useSettings();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <TilePattern color={colors.pattern} opacity={isDark ? 0.3 : 0.4} />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingTop: edges.includes('top') && !header ? insets.top + 14 : 0,
          paddingBottom: (edges.includes('bottom') ? insets.bottom : 0) + 36,
        }}
      >
        {header}
        <View style={[{ width: '100%', maxWidth: 720, alignSelf: 'center', paddingHorizontal: 18, gap: 16 }, contentStyle]}>
          {children}
        </View>
      </ScrollView>
    </View>
  );
}

/**
 * The coloured header used by every detail screen (city, place): gradient,
 * faint tile pattern, round back button and an optional item on the other side.
 */
export function HeroHeader({
  colors: gradient,
  children,
  right,
  watermark,
  fallback,
}: {
  colors: readonly [string, string, ...string[]];
  children: ReactNode;
  right?: ReactNode;
  /** Big faint element in the corner (an icon or emoji). */
  watermark?: ReactNode;
  /** Where "back" goes when there is no history (deep link). */
  fallback: string;
}) {
  const insets = useSafeAreaInsets();
  return (
    <LinearGradient
      colors={gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        paddingTop: insets.top + 10,
        paddingBottom: 26,
        paddingHorizontal: 18,
        marginBottom: 18,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        overflow: 'hidden',
      }}
    >
      <TilePattern color="#FFFFFF" opacity={0.45} gold="#FFD27A" />
      {watermark && <View style={{ position: 'absolute', right: -24, bottom: -28, opacity: 0.14 }}>{watermark}</View>}
      <View style={{ width: '100%', maxWidth: 720, alignSelf: 'center', gap: 14 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <IconButton
            name="arrow-back"
            kind="glass"
            accessibilityLabel="back"
            onPress={() => (router.canGoBack() ? router.back() : router.replace(fallback as never))}
          />
          {right}
        </Row>
        {children}
      </View>
    </LinearGradient>
  );
}

/** Small translucent pill for hero headers (e.g. "Completed"). */
export function HeroPill({ children }: { children: ReactNode }) {
  return (
    <View
      style={{
        backgroundColor: 'rgba(255,255,255,0.18)',
        borderColor: 'rgba(255,255,255,0.35)',
        borderWidth: 2,
        borderRadius: 999,
        paddingHorizontal: 12,
        paddingVertical: 5,
      }}
    >
      {children}
    </View>
  );
}
