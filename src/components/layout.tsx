/**
 * Responsive layout: the same screens work on a phone, a tablet and a PC.
 *
 * - `useLayout()` gives window breakpoints (sidebar or bottom tabs).
 * - <Screen> measures its content area and shares the width through
 *   `useContentWidth()`, so each screen picks its own columns from the space
 *   it really has (a PC with the sidebar open has less than the full window).
 * - <Grid> lays children out in as many columns as fit (CSS auto-fill).
 * - <Split> puts a main column and a side column next to each other when
 *   there is room, and stacks them on narrow screens.
 */
import { Children, createContext, useContext, useState, type ReactNode } from 'react';
import { useWindowDimensions, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSettings } from '@/store/settings';

export const BP = { md: 768, lg: 1024, xl: 1280 };
/** Widest the content gets, so lines stay readable on huge monitors. */
export const MAX_CONTENT = 1240;
/** Width of the desktop sidebar. */
export const SIDEBAR = 264;

export function useLayout() {
  const { width, height } = useWindowDimensions();
  return { width, height, md: width >= BP.md, lg: width >= BP.lg, xl: width >= BP.xl, sidebar: width >= BP.lg };
}

const ContentWidth = createContext<number | null>(null);
export const ContentWidthProvider = ContentWidth.Provider;

/** Inner width of the page's content (falls back to an estimate from the window). */
export function useContentWidth() {
  const measured = useContext(ContentWidth);
  const { width, sidebar } = useLayout();
  if (measured) return measured;
  return Math.min(MAX_CONTENT, width - (sidebar ? SIDEBAR : 0)) - (width >= BP.md ? 80 : 50);
}

/** Wide = enough room for two real columns. */
export function useWide(min = 760) {
  return useContentWidth() >= min;
}

/**
 * As many equal columns as fit, each at least `min` wide (at most `max`
 * columns). Children are placed in reading order (right-to-left in Arabic).
 */
export function Grid({
  children,
  min = 300,
  max = 6,
  gap = 12,
  style,
}: {
  children: ReactNode;
  min?: number;
  max?: number;
  gap?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const { flip } = useSettings();
  const estimate = useContentWidth();
  const [w, setW] = useState(0);
  const width = w || estimate;
  const items = Children.toArray(children).filter(Boolean);
  const cols = Math.max(1, Math.min(max, items.length || 1, Math.floor((width + gap) / (min + gap))));
  const itemW = (width - gap * (cols - 1)) / cols;
  return (
    <View
      onLayout={(e) => setW(Math.floor(e.nativeEvent.layout.width))}
      style={[{ flexDirection: flip ? 'row-reverse' : 'row', flexWrap: 'wrap', gap }, style]}
    >
      {items.map((child, i) => (
        <View key={i} style={{ width: cols === 1 ? '100%' : itemW }}>
          {child}
        </View>
      ))}
    </View>
  );
}

/**
 * Main column + side column. Side by side when the content is at least
 * `breakpoint` wide, otherwise stacked (main first unless `sideFirst`).
 */
export function Split({
  main,
  side,
  sideWidth = 360,
  breakpoint = 860,
  gap = 18,
  sideFirst,
  sideAtStart = sideFirst,
}: {
  main: ReactNode;
  side: ReactNode;
  sideWidth?: number;
  breakpoint?: number;
  gap?: number;
  /** Side column first: above the main one when stacked, at the reading start when side by side. */
  sideFirst?: boolean;
  /** Where the side column goes when side by side (defaults to `sideFirst`). */
  sideAtStart?: boolean;
}) {
  const { flip } = useSettings();
  const wide = useWide(breakpoint);
  if (!wide) {
    return (
      <View style={{ gap }}>
        {sideFirst ? side : main}
        {sideFirst ? main : side}
      </View>
    );
  }
  return (
    <View style={{ flexDirection: flip !== !!sideAtStart ? 'row-reverse' : 'row', gap, alignItems: 'flex-start' }}>
      <View style={{ flex: 1, minWidth: 0, gap }}>{main}</View>
      <View style={{ width: sideWidth, gap }}>{side}</View>
    </View>
  );
}
