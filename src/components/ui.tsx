/**
 * Rihla UI kit: "tickets and stamps".
 *
 * Paper-travel pieces, drawn flat: tickets with punched notches and a
 * perforation, postage stamps, a departure board for numbers, route lines for
 * progress, and round pill buttons. No gradients, no textures, no 3D edges.
 * Every screen is built from these pieces only, so the app stays consistent.
 */
import { Ionicons } from '@expo/vector-icons';
import { useId, useState, type ComponentProps, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
  type StyleProp,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import Svg, { Circle, Defs, Line, Path, Pattern, Rect } from 'react-native-svg';
import { playSound, vibrate } from '@/services/feedback';
import { useSettings } from '@/store/settings';
import { BRAND, tone as toneOf, type Palette, type ToneName } from '@/theme/colors';
import { fontFor } from '@/theme/fonts';

export type IconName = ComponentProps<typeof Ionicons>['name'];
export type { ToneName };
export { BRAND };

/** `#RRGGBB` + alpha (0–1) → `#RRGGBBAA`. */
export const alpha = (hex: string, a: number) =>
  hex.length === 7
    ? hex +
      Math.round(a * 255)
        .toString(16)
        .padStart(2, '0')
    : hex;

export const RADIUS = { sm: 10, md: 14, lg: 20, xl: 28 };

/* ─────────────────────────── Text ─────────────────────────── */

type Variant = 'hero' | 'display' | 'title' | 'h2' | 'h3' | 'body' | 'small' | 'tiny' | 'label';
const VARIANTS: Record<Variant, TextStyle> = {
  hero: { fontSize: 52, fontWeight: '800', lineHeight: 54, letterSpacing: -1.6 },
  display: { fontSize: 34, fontWeight: '800', lineHeight: 38, letterSpacing: -0.9 },
  title: { fontSize: 25, fontWeight: '800', lineHeight: 30, letterSpacing: -0.5 },
  h2: { fontSize: 20, fontWeight: '700', lineHeight: 25, letterSpacing: -0.3 },
  h3: { fontSize: 16, fontWeight: '600', lineHeight: 21 },
  body: { fontSize: 16, fontWeight: '400', lineHeight: 25 },
  small: { fontSize: 13.5, fontWeight: '400', lineHeight: 19 },
  tiny: { fontSize: 12, fontWeight: '500', lineHeight: 15 },
  label: { fontSize: 13, fontWeight: '600', lineHeight: 17 },
};
/** Variants set in the poster face. */
const POSTER = new Set<Variant>(['hero', 'display', 'title', 'h2']);

export function Txt({
  variant = 'body',
  dim,
  center,
  color,
  style,
  ...rest
}: TextProps & { variant?: Variant; dim?: boolean; center?: boolean; color?: string }) {
  const { colors, isRTL, flip } = useSettings();
  const flat = StyleSheet.flatten([VARIANTS[variant], style]) as TextStyle;
  const size = flat.fontSize ?? 16;
  return (
    <Text
      {...rest}
      style={[
        VARIANTS[variant],
        {
          color: color ?? (dim ? colors.textDim : colors.text),
          textAlign: center ? 'center' : flip ? 'right' : 'left',
          writingDirection: isRTL ? 'rtl' : 'ltr',
        },
        style,
        // Each weight is a separate font file; never let the platform fake a bold.
        { fontFamily: fontFor(flat.fontWeight, isRTL, POSTER.has(variant)), fontWeight: 'normal' },
        // Arabic: letter-spacing breaks joining, and the script needs taller lines.
        isRTL ? { letterSpacing: 0, textTransform: 'none' } : null,
        isRTL && flat.lineHeight ? { lineHeight: flat.lineHeight + Math.round(size * 0.25) } : null,
      ]}
    />
  );
}

/** Font style for text that isn't a <Txt> (inputs). */
export function useFont(weight: TextStyle['fontWeight'] = '500'): TextStyle {
  const { isRTL } = useSettings();
  return { fontFamily: fontFor(weight, isRTL), fontWeight: 'normal' };
}

/* ─────────────────────────── Icon (RTL-aware) ─────────────────────────── */

const DIRECTIONAL = new Set<string>(['chevron-forward', 'chevron-back', 'arrow-forward', 'arrow-back']);

export function Icon({ name, size = 20, color, style }: { name: IconName; size?: number; color?: string; style?: StyleProp<TextStyle> }) {
  const { colors, isRTL } = useSettings();
  const flip = isRTL && DIRECTIONAL.has(name as string);
  return <Ionicons name={name} size={size} color={color ?? colors.text} style={[flip ? { transform: [{ scaleX: -1 }] } : null, style]} />;
}

/* ─────────────────────────── Pressable ─────────────────────────── */

/** Any tappable thing: dips a little when pressed, lifts a little under a mouse. */
export function Bouncy({
  onPress,
  children,
  style,
  sound = true,
  disabled,
  accessibilityLabel,
  accessibilityRole = 'button',
  accessibilityState,
}: {
  onPress?: () => void;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  sound?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
  accessibilityRole?: 'button' | 'tab' | 'link';
  accessibilityState?: { checked?: boolean; selected?: boolean };
}) {
  const s = useSettings();
  const [scale] = useState(() => new Animated.Value(1));
  const [lift] = useState(() => new Animated.Value(0));
  const press = (v: number) => Animated.spring(scale, { toValue: v, useNativeDriver: true, speed: 40, bounciness: 6 }).start();
  const hover = (v: number) => Animated.timing(lift, { toValue: v, duration: 120, useNativeDriver: true }).start();
  // Sizing must live on the outer Pressable, or `flex: 1` children collapse.
  const flat = StyleSheet.flatten(style) ?? {};
  const outer: ViewStyle = {
    flex: flat.flex,
    flexGrow: flat.flexGrow,
    flexShrink: flat.flexShrink,
    flexBasis: flat.flexBasis,
    alignSelf: flat.alignSelf,
    maxWidth: flat.maxWidth,
  };
  return (
    <Pressable
      style={outer}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={accessibilityState}
      disabled={disabled}
      onPressIn={() => press(0.97)}
      onPressOut={() => press(1)}
      onHoverIn={() => hover(-2)}
      onHoverOut={() => hover(0)}
      onPress={() => {
        if (sound) {
          playSound('tap', s.sound);
          vibrate('tap', s.haptics);
        }
        onPress?.();
      }}
    >
      <Animated.View style={[style, { transform: [{ translateY: lift }, { scale }] }, disabled && { opacity: 0.45 }]}>{children}</Animated.View>
    </Pressable>
  );
}

/* ─────────────────────────── Button ─────────────────────────── */

export type ButtonKind = 'primary' | 'accent' | 'success' | 'danger' | 'ghost' | 'soft' | 'onColor' | 'link';

function buttonColors(c: Palette, kind: ButtonKind): { face: string; fg: string; border?: string } {
  switch (kind) {
    case 'primary':
      return { face: c.primary, fg: c.primaryText };
    case 'accent':
      return { face: c.accent, fg: BRAND.ink };
    case 'success':
      return { face: c.success, fg: toneOf(c, 'success').on };
    case 'danger':
      return { face: 'transparent', fg: c.danger, border: c.danger };
    case 'soft':
      return { face: c.primarySoft, fg: c.primaryInk };
    case 'onColor':
      return { face: '#FFFFFF', fg: BRAND.ink };
    case 'link':
      return { face: 'transparent', fg: c.primary };
    default:
      return { face: 'transparent', fg: c.text, border: c.text };
  }
}

/** Pill button. A trailing icon sits in its own punched disc. */
export function Button({
  title,
  onPress,
  kind = 'primary',
  icon,
  iconEnd,
  loading,
  disabled,
  style,
  size = 'md',
}: {
  title: string;
  onPress?: () => void;
  kind?: ButtonKind;
  icon?: IconName;
  /** Icon after the label (e.g. an arrow). */
  iconEnd?: IconName;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  size?: 'lg' | 'md' | 'sm';
}) {
  const { colors, flip } = useSettings();
  const p = buttonColors(colors, kind);
  const h = size === 'lg' ? 58 : size === 'sm' ? 40 : 48;
  const fs = size === 'lg' ? 17 : size === 'sm' ? 14 : 15;
  const solid = p.face !== 'transparent';
  const disc = h - 18;
  return (
    <Bouncy
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityLabel={title}
      style={[
        {
          minHeight: h,
          borderRadius: h / 2,
          backgroundColor: p.face,
          borderWidth: p.border ? 1.5 : 0,
          borderColor: p.border,
          paddingHorizontal: size === 'sm' ? 16 : 22,
          justifyContent: 'center',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={p.fg} />
      ) : (
        <Row gap={10} style={{ justifyContent: 'center' }}>
          {icon && <Icon name={icon} size={fs + 4} color={p.fg} />}
          <Txt color={p.fg} center numberOfLines={1} style={{ fontSize: fs, lineHeight: fs + 6, fontWeight: '600', flexShrink: 1 }}>
            {title}
          </Txt>
          {iconEnd &&
            (solid ? (
              <View
                style={{
                  width: disc,
                  height: disc,
                  borderRadius: disc / 2,
                  backgroundColor: p.fg,
                  alignItems: 'center',
                  justifyContent: 'center',
                  [flip ? 'marginRight' : 'marginLeft']: 4,
                  [flip ? 'marginLeft' : 'marginRight']: -12,
                }}
              >
                <Icon name={iconEnd} size={fs + 2} color={p.face} />
              </View>
            ) : (
              <Icon name={iconEnd} size={fs + 3} color={p.fg} />
            ))}
        </Row>
      )}
    </Bouncy>
  );
}

/** Round icon button (back, theme, locate, close). */
export function IconButton({
  name,
  onPress,
  size = 44,
  accessibilityLabel,
  disabled,
  children,
}: {
  name?: IconName;
  onPress?: () => void;
  size?: number;
  accessibilityLabel?: string;
  disabled?: boolean;
  children?: ReactNode;
}) {
  const { colors } = useSettings();
  return (
    <Bouncy
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' }}
    >
      {children ?? (name && <Icon name={name} size={size * 0.46} color={colors.text} />)}
    </Bouncy>
  );
}

/* ─────────────────────────── Card ─────────────────────────── */

/** A plain sheet of paper: flat, no outline, no shadow. */
export function Card({ children, style, tone }: { children: ReactNode; style?: StyleProp<ViewStyle>; tone?: ToneName }) {
  const { colors } = useSettings();
  return <View style={[styles.card, { backgroundColor: tone ? toneOf(colors, tone).soft : colors.surface }, style]}>{children}</View>;
}

/* ─────────────────────────── Ticket ─────────────────────────── */

/** The tear line between two parts of a ticket: dots, with a punched notch at each end. */
function Perforation({ vertical, notch, dot, r }: { vertical: boolean; notch: string; dot: string; r: number }) {
  const hole: ViewStyle = { position: 'absolute', width: r * 2, height: r * 2, borderRadius: r, backgroundColor: notch };
  const line = { stroke: dot, strokeWidth: 2.5, strokeDasharray: '0.1 8', strokeLinecap: 'round' as const };
  return vertical ? (
    <View pointerEvents="none" style={{ width: 0, zIndex: 2 }}>
      <Svg width={4} height="100%" style={{ position: 'absolute', left: -2, top: 0 }}>
        <Line x1={2} y1={r + 6} x2={2} y2="100%" {...line} />
      </Svg>
      <View style={[hole, { left: -r, top: -r }]} />
      <View style={[hole, { left: -r, bottom: -r }]} />
    </View>
  ) : (
    <View pointerEvents="none" style={{ height: 0, zIndex: 2 }}>
      <Svg height={4} width="100%" style={{ position: 'absolute', top: -2, left: 0 }}>
        <Line y1={2} x1={r + 6} y2={2} x2="100%" {...line} />
      </Svg>
      <View style={[hole, { top: -r, left: -r }]} />
      <View style={[hole, { top: -r, right: -r }]} />
    </View>
  );
}

/**
 * A ticket: the main part and a tear-off stub. Side by side (`row`) or with
 * the stub underneath. The notches are punched through to the page colour.
 */
export function Ticket({
  main,
  stub,
  row,
  stubFirst,
  color,
  stubColor,
  dot,
  notch,
  r = 11,
  stubStyle,
  style,
}: {
  main: ReactNode;
  stub: ReactNode;
  row?: boolean;
  stubFirst?: boolean;
  color?: string;
  stubColor?: string;
  dot?: string;
  notch?: string;
  r?: number;
  stubStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors, flip } = useSettings();
  const a = (
    <View key="main" style={[{ backgroundColor: color ?? colors.surface }, row ? { flex: 1, minWidth: 0 } : null]}>
      {main}
    </View>
  );
  const b = (
    <View key="stub" style={[{ backgroundColor: stubColor ?? color ?? colors.surface }, stubStyle]}>
      {stub}
    </View>
  );
  const tear = <Perforation key="tear" vertical={!!row} notch={notch ?? colors.bg} dot={dot ?? colors.border} r={r} />;
  return (
    <View style={[{ borderRadius: RADIUS.lg, overflow: 'hidden', flexDirection: row ? (flip ? 'row-reverse' : 'row') : 'column' }, style]}>
      {stubFirst ? [b, tear, a] : [a, tear, b]}
    </View>
  );
}

/** Decorative barcode; the bars come from the text, so each one is different. */
export function Barcode({ seed, height = 40, color }: { seed: string; height?: number; color?: string }) {
  const { colors } = useSettings();
  let h = hash(seed) || 7;
  let x = 0;
  const bars: { x: number; w: number }[] = [];
  while (x < 150) {
    h = (h * 1103515245 + 12345) & 0x7fffffff;
    const w = 1 + ((h >> 8) % 4);
    bars.push({ x, w });
    x += w + 1.5 + ((h >> 14) % 3);
  }
  return (
    <Svg width={156} height={height} accessibilityElementsHidden>
      {bars.map((b) => (
        <Rect key={b.x} x={b.x} y={0} width={b.w} height={height} fill={color ?? colors.text} />
      ))}
    </Svg>
  );
}

/** Airmail edge: slanted ultramarine and orange stripes. */
export function Airmail({ height = 10 }: { height?: number }) {
  const { colors } = useSettings();
  const id = 'air' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <Svg width="100%" height={height}>
      <Defs>
        <Pattern id={id} width={56} height={10} patternUnits="userSpaceOnUse">
          <Rect width={56} height={10} fill={colors.surface} />
          <Path d="M6 0h16l-6 10H0z" fill={BRAND.ultra} />
          <Path d="M34 0h16l-6 10H28z" fill={BRAND.orange} />
        </Pattern>
      </Defs>
      <Rect width="100%" height={height} fill={`url(#${id})`} />
    </Svg>
  );
}

/* ─────────────────────────── Row (direction-aware) ─────────────────────────── */

export function Row({ children, style, gap = 8 }: { children: ReactNode; style?: StyleProp<ViewStyle>; gap?: number }) {
  const { flip } = useSettings();
  return <View style={[{ flexDirection: flip ? 'row-reverse' : 'row', alignItems: 'center', gap }, style]}>{children}</View>;
}

/* ─────────────────────────── Headings ─────────────────────────── */

export function SectionTitle({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <Row gap={12} style={{ marginTop: 14 }}>
      <Txt variant="title" style={{ flex: 1 }}>
        {title}
      </Txt>
      {right}
    </Row>
  );
}

export function PageHeader({ title, subtitle, right }: { title: string; subtitle?: string; right?: ReactNode }) {
  const wide = useWindowIsWide();
  return (
    <Row gap={14}>
      <View style={{ flex: 1, gap: 4 }}>
        <Txt variant={wide ? 'hero' : 'display'}>{title}</Txt>
        {subtitle && <Txt dim>{subtitle}</Txt>}
      </View>
      {right}
    </Row>
  );
}

function useWindowIsWide() {
  return useWindowDimensions().width >= 1024;
}

/* ─────────────────────────── Postage stamp ─────────────────────────── */

function hash(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.codePointAt(0)!) >>> 0;
  return h;
}

const STAMP_TONES: ToneName[] = ['primary', 'accent', 'must', 'cobalt', 'success', 'pink'];
const STAMPS = { sm: [44, 22, 6], md: [64, 32, 7], lg: [100, 52, 9], xl: [140, 76, 11] } as const;

/** A square with a bite taken out of the edge at every perforation. */
function stampPath(b: number, n: number) {
  const p = b / n;
  const r = p * 0.3;
  const at = Array.from({ length: n }, (_, i) => (i + 0.5) * p);
  const bite = (x: number, y: number) => `A${r} ${r} 0 0 0 ${x} ${y}`;
  return (
    'M0 0' +
    at.map((c) => `L${c - r} 0${bite(c + r, 0)}`).join('') +
    `L${b} 0` +
    at.map((c) => `L${b} ${c - r}${bite(b, c + r)}`).join('') +
    `L${b} ${b}` +
    at.map((c) => `L${b - c + r} ${b}${bite(b - c - r, b)}`).join('') +
    `L0 ${b}` +
    at.map((c) => `L0 ${b - c + r}${bite(0, b - c - r)}`).join('') +
    'Z'
  );
}

/** An emoji printed on a perforated postage stamp. `blank` = not collected yet. */
export function Stamp({ emoji, size = 'md', tone, blank }: { emoji: string; size?: keyof typeof STAMPS; tone?: ToneName; blank?: boolean }) {
  const { colors } = useSettings();
  const [box, font, teeth] = STAMPS[size];
  const t = toneOf(colors, tone ?? STAMP_TONES[hash(emoji) % STAMP_TONES.length]);
  const small = size === 'sm';
  const m = box * 0.1;
  return (
    <View style={{ width: box, height: box, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={box} height={box} style={StyleSheet.absoluteFill}>
        <Path d={stampPath(box, teeth)} fill={blank ? colors.surfaceAlt : small ? t.main : '#FFFFFF'} />
        {!small && !blank && <Rect x={m} y={m} width={box - m * 2} height={box - m * 2} fill={t.main} />}
      </Svg>
      <Text style={{ fontSize: font, lineHeight: font * 1.25, textAlign: 'center', opacity: blank ? 0.35 : 1 }}>{emoji}</Text>
    </View>
  );
}

/* ─────────────────────────── Icon badge ─────────────────────────── */

/** An icon on a solid colour tile. */
export function IconBadge({ name, tone = 'primary', size = 42 }: { name: IconName; tone?: ToneName; size?: number }) {
  const { colors } = useSettings();
  const t = toneOf(colors, tone);
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.28, backgroundColor: t.main, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={name} size={size * 0.5} color={t.on} />
    </View>
  );
}

/* ─────────────────────────── Departure board ─────────────────────────── */

/** Numbers on an airport departure board: one dark panel, saffron digits. */
export function Board({ items }: { items: { label: string; value: string | number }[] }) {
  const { colors, flip } = useSettings();
  const [w, setW] = useState(0);
  const cols = w >= 900 ? items.length : w >= 560 ? Math.min(3, items.length) : 2;
  const per = cols === 3 && items.length === 4 ? 4 : cols;
  return (
    <View
      onLayout={(e) => setW(e.nativeEvent.layout.width)}
      style={{ backgroundColor: colors.board, borderRadius: RADIUS.lg, padding: 8, flexDirection: flip ? 'row-reverse' : 'row', flexWrap: 'wrap' }}
    >
      {items.map((it) => (
        <View key={it.label} style={{ width: `${100 / per}%`, padding: 5 }}>
          <View style={{ backgroundColor: 'rgba(255,255,255,0.07)', borderRadius: RADIUS.sm, paddingHorizontal: 14, paddingVertical: 12, flexGrow: 1 }}>
            {/* The hinge of a split-flap display. */}
            <View style={{ position: 'absolute', left: 0, right: 0, top: 33, height: 2, backgroundColor: colors.board }} />
            <Txt variant="title" color={BRAND.saffron} style={{ fontSize: 34, lineHeight: 42 }}>
              {it.value}
            </Txt>
            <Txt variant="small" color="#C4CCEA" numberOfLines={2}>
              {it.label}
            </Txt>
          </View>
        </View>
      ))}
    </View>
  );
}

/* ─────────────────────────── Chip ─────────────────────────── */

/** Filter chip: a small paper label; the active one is printed in solid ink. */
export function Chip({ label, active, onPress, icon, emoji }: { label: string; active?: boolean; onPress?: () => void; icon?: IconName; emoji?: string }) {
  const { colors } = useSettings();
  const fg = active ? colors.bg : colors.text;
  return (
    <Bouncy
      onPress={onPress}
      accessibilityLabel={label}
      accessibilityState={{ selected: !!active }}
      style={[styles.chip, { backgroundColor: active ? colors.text : colors.surface }]}
    >
      <Row gap={6}>
        {emoji && <Text style={{ fontSize: 14, lineHeight: 18 }}>{emoji}</Text>}
        {icon && <Icon name={icon} size={14} color={fg} />}
        <Txt variant="small" color={fg} style={{ fontWeight: '500' }}>
          {label}
        </Txt>
      </Row>
    </Bouncy>
  );
}

/* ─────────────────────────── Pill / Tag ─────────────────────────── */

export type PillTone = ToneName | 'muted';

/** Small status tag. */
export function Pill({ label, tone = 'muted', icon, style }: { label: string; tone?: PillTone; icon?: IconName; style?: StyleProp<ViewStyle> }) {
  const { colors } = useSettings();
  const t = tone === 'muted' ? { soft: colors.surfaceAlt, onSoft: colors.textDim } : toneOf(colors, tone);
  return <Tag label={label} color={t.onSoft} bg={t.soft} icon={icon} style={style} />;
}

export function Tag({ label, color, bg, icon, style }: { label: string; color: string; bg: string; icon?: IconName; style?: StyleProp<ViewStyle> }) {
  return (
    <Row gap={4} style={[styles.tag, { backgroundColor: bg }, style]}>
      {icon && <Ionicons name={icon} size={11} color={color} />}
      <Txt variant="tiny" color={color}>
        {label}
      </Txt>
    </Row>
  );
}

/* ─────────────────────────── Progress ring ─────────────────────────── */

export function ProgressRing({
  pct,
  size = 64,
  stroke = 7,
  color,
  track,
  children,
}: {
  pct: number;
  size?: number;
  stroke?: number;
  color?: string;
  track?: string;
  children?: ReactNode;
}) {
  const { colors } = useSettings();
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const p = Math.min(1, Math.max(0, pct));
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={track ?? colors.surfaceAlt} strokeWidth={stroke} fill="none" />
        {p > 0 && (
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke={color ?? colors.primary}
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${c} ${c}`}
            strokeDashoffset={c * (1 - p)}
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        )}
      </Svg>
      {children}
    </View>
  );
}

/* ─────────────────────────── Route bar ─────────────────────────── */

export type BarTone = 'brand' | 'accent' | 'good' | 'saffron';

/** Progress as a route on a map: dots still to travel, a solid line behind you, and you as the marker. */
export function ProgressBar({ pct, tone = 'brand', height = 14, track }: { pct: number; tone?: BarTone; height?: number; track?: string }) {
  const { colors, flip } = useSettings();
  const p = Math.min(1, Math.max(0, pct));
  const c = tone === 'accent' ? colors.accent : tone === 'good' ? colors.success : tone === 'saffron' ? BRAND.saffron : colors.primary;
  const line = Math.max(3, Math.round(height * 0.36));
  const side = flip ? 'right' : 'left';
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(p * 100) }}
      style={{ height, justifyContent: 'center', marginHorizontal: height / 2 }}
    >
      <Svg width="100%" height={line} style={{ position: 'absolute' }}>
        <Line
          x1={line / 2}
          x2="100%"
          y1={line / 2}
          y2={line / 2}
          stroke={track ?? colors.border}
          strokeWidth={line}
          strokeLinecap="round"
          strokeDasharray={`0.1 ${line * 2.4}`}
        />
      </Svg>
      {p > 0 && <View style={{ position: 'absolute', [side]: 0, width: `${p * 100}%`, height: line, borderRadius: line, backgroundColor: c }} />}
      <View
        style={{
          position: 'absolute',
          [side]: `${p * 100}%`,
          [flip ? 'marginRight' : 'marginLeft']: -height / 2,
          width: height,
          height,
          borderRadius: height / 2,
          backgroundColor: p >= 1 ? c : '#FFFFFF',
          borderWidth: Math.max(2.5, height * 0.26),
          borderColor: c,
        }}
      />
    </View>
  );
}

/* ─────────────────────────── Inputs ─────────────────────────── */

function InputShell({ focus, error, children }: { focus: boolean; error?: boolean; children: ReactNode }) {
  const { colors, flip } = useSettings();
  return (
    <View
      style={{
        flexDirection: flip ? 'row-reverse' : 'row',
        alignItems: 'center',
        gap: 10,
        minHeight: 50,
        borderWidth: 1.5,
        borderRadius: RADIUS.md,
        paddingHorizontal: 14,
        borderColor: error ? colors.danger : focus ? colors.primary : colors.border,
        backgroundColor: colors.surface,
      }}
    >
      {children}
    </View>
  );
}

export function Field({
  label,
  value,
  onChangeText,
  error,
  icon,
  secure,
  ...rest
}: {
  label: string;
  value: string;
  onChangeText: (s: string) => void;
  error?: string;
  icon?: IconName;
  secure?: boolean;
} & Omit<ComponentProps<typeof TextInput>, 'value' | 'onChangeText'>) {
  const { colors, flip } = useSettings();
  const font = useFont('500');
  const [focus, setFocus] = useState(false);
  return (
    <View style={{ gap: 6 }}>
      <Txt variant="label">{label}</Txt>
      <InputShell focus={focus} error={!!error}>
        {icon && <Icon name={icon} size={18} color={focus ? colors.primary : colors.textDim} />}
        <TextInput
          {...rest}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secure}
          placeholderTextColor={alpha(colors.textDim, 0.8)}
          onFocus={(e) => {
            setFocus(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocus(false);
            rest.onBlur?.(e);
          }}
          style={
            {
              flex: 1,
              color: colors.text,
              fontSize: 16,
              paddingVertical: 12,
              textAlign: flip ? 'right' : 'left',
              outlineStyle: 'none',
              ...font,
            } as unknown as TextStyle
          }
        />
      </InputShell>
      {!!error && (
        <Txt variant="small" color={colors.danger}>
          {error}
        </Txt>
      )}
    </View>
  );
}

/** Search box: the same input shell with a clear button. */
export function SearchBox({ value, onChangeText, placeholder }: { value: string; onChangeText: (s: string) => void; placeholder: string }) {
  const { colors, flip } = useSettings();
  const font = useFont('500');
  const [focus, setFocus] = useState(false);
  return (
    <InputShell focus={focus}>
      <Icon name="search" size={18} color={focus ? colors.primary : colors.textDim} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={alpha(colors.textDim, 0.8)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={
          {
            flex: 1,
            paddingVertical: 12,
            color: colors.text,
            fontSize: 15,
            textAlign: flip ? 'right' : 'left',
            outlineStyle: 'none',
            ...font,
          } as unknown as TextStyle
        }
      />
      {!!value && (
        <Bouncy onPress={() => onChangeText('')} accessibilityLabel="clear">
          <Icon name="close-circle" size={18} color={colors.textDim} />
        </Bouncy>
      )}
    </InputShell>
  );
}

/* ─────────────────────────── Tabs in a page ─────────────────────────── */

/** Page tabs on a line; a thick orange mark sits under the open one. */
export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string; icon?: IconName }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const { colors } = useSettings();
  return (
    <Row gap={6} style={{ borderBottomWidth: 1.5, borderBottomColor: colors.border }}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Bouncy
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityLabel={o.label}
            accessibilityState={{ selected: active }}
            style={{ flexGrow: 1, flexShrink: 1, maxWidth: 240, minHeight: 46, justifyContent: 'center', paddingHorizontal: 4 }}
          >
            <Row gap={6} style={{ justifyContent: 'center' }}>
              {o.icon && <Icon name={o.icon} size={17} color={active ? colors.text : colors.textDim} />}
              <Txt variant="label" color={active ? colors.text : colors.textDim} style={{ fontSize: 14.5, lineHeight: 19, flexShrink: 1 }} numberOfLines={1}>
                {o.label}
              </Txt>
            </Row>
            <View
              style={{
                position: 'absolute',
                left: 8,
                right: 8,
                bottom: -1.5,
                height: 4,
                borderRadius: 2,
                backgroundColor: active ? colors.accent : 'transparent',
              }}
            />
          </Bouncy>
        );
      })}
    </Row>
  );
}

/* ─────────────────────────── Toggle ─────────────────────────── */

export function Toggle({ value, onChange, accessibilityLabel }: { value: boolean; onChange: (v: boolean) => void; accessibilityLabel?: string }) {
  const { colors, flip } = useSettings();
  const [x] = useState(() => new Animated.Value(value ? 1 : 0));
  const K = 24;
  const travel = 24;
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}
      onPress={() => {
        Animated.timing(x, { toValue: value ? 0 : 1, duration: 160, useNativeDriver: true }).start();
        onChange(!value);
      }}
      style={{ width: K + travel + 8, height: K + 8, borderRadius: 999, padding: 4, backgroundColor: value ? colors.primary : colors.border }}
    >
      <Animated.View
        style={{
          width: K,
          height: K,
          borderRadius: K / 2,
          backgroundColor: '#FFFFFF',
          transform: [{ translateX: x.interpolate({ inputRange: [0, 1], outputRange: flip ? [travel, 0] : [0, travel] }) }],
        }}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: RADIUS.lg, padding: 20 },
  chip: { borderRadius: RADIUS.sm, paddingHorizontal: 13, minHeight: 38, justifyContent: 'center' },
  tag: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, alignSelf: 'flex-start' },
});
