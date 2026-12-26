/**
 * Rihla UI kit, built on the Sarman design system.
 *
 * Cards are glazed tiles (2px rim, solid bottom edge), buttons are tactile
 * (a solid edge under the face; pressing pushes the face down), chips are
 * pills, and the page sits on İznik tiles behind a calm "paper" panel.
 * Every screen is built from these pieces only, so the app stays consistent.
 */
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useId, useState, type ComponentProps, type ReactNode } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Path, Pattern, Rect } from 'react-native-svg';
import { playSound, vibrate } from '@/services/feedback';
import { useSettings } from '@/store/settings';
import { tone as toneOf, type Palette, type Tone, type ToneName } from '@/theme/colors';
import { fontFor } from '@/theme/fonts';

export type IconName = ComponentProps<typeof Ionicons>['name'];
export type { ToneName };

/** `#RRGGBB` + alpha (0–1) → `#RRGGBBAA`. */
export const alpha = (hex: string, a: number) =>
  hex.length === 7 ? hex + Math.round(a * 255).toString(16).padStart(2, '0') : hex;

/** Rim and edge sizes shared by every surface. */
export const RIM = 2;
export const EDGE = 4;
/** rounded-xl / 2xl / 3xl, as in Sarman. */
export const RADIUS = { sm: 14, md: 20, lg: 28, xl: 32 };

/* ─────────────────────────── Text ─────────────────────────── */

type Variant = 'hero' | 'display' | 'title' | 'h2' | 'h3' | 'body' | 'small' | 'tiny' | 'label';
const VARIANTS: Record<Variant, TextStyle> = {
  hero: { fontSize: 40, fontWeight: '900', lineHeight: 46, letterSpacing: -1 },
  display: { fontSize: 30, fontWeight: '800', lineHeight: 36, letterSpacing: -0.6 },
  title: { fontSize: 24, fontWeight: '800', lineHeight: 30, letterSpacing: -0.4 },
  h2: { fontSize: 19, fontWeight: '800', lineHeight: 25, letterSpacing: -0.2 },
  h3: { fontSize: 16, fontWeight: '700', lineHeight: 21 },
  body: { fontSize: 16, fontWeight: '400', lineHeight: 25 },
  small: { fontSize: 13, fontWeight: '500', lineHeight: 18 },
  tiny: { fontSize: 11, fontWeight: '600', lineHeight: 14 },
  label: { fontSize: 12, fontWeight: '800', lineHeight: 16, letterSpacing: 1.2, textTransform: 'uppercase' },
};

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
        { fontFamily: fontFor(flat.fontWeight, isRTL), fontWeight: 'normal' },
        // Arabic: letter-spacing breaks joining, and the script needs taller lines.
        isRTL ? { letterSpacing: 0, textTransform: 'none' } : null,
        isRTL && flat.lineHeight ? { lineHeight: flat.lineHeight + Math.round(size * 0.25) } : null,
      ]}
    />
  );
}

/** Font style for text that isn't a <Txt> (inputs, tab labels). */
export function useFont(weight: TextStyle['fontWeight'] = '500'): TextStyle {
  const { isRTL } = useSettings();
  return { fontFamily: fontFor(weight, isRTL), fontWeight: 'normal' };
}

/* ─────────────────────────── Icon (RTL-aware) ─────────────────────────── */

const DIRECTIONAL = new Set<string>(['chevron-forward', 'chevron-back', 'arrow-forward', 'arrow-back']);

export function Icon({ name, size = 20, color, style }: { name: IconName; size?: number; color?: string; style?: StyleProp<TextStyle> }) {
  const { colors, isRTL } = useSettings();
  const flip = isRTL && DIRECTIONAL.has(name as string);
  return (
    <Ionicons
      name={name}
      size={size}
      color={color ?? colors.text}
      style={[flip ? { transform: [{ scaleX: -1 }] } : null, style]}
    />
  );
}

/* ─────────────────────────── Pressable with bounce ─────────────────────────── */

export function Bouncy({
  onPress,
  children,
  style,
  sound = true,
  disabled,
  accessibilityLabel,
}: {
  onPress?: () => void;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  sound?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
}) {
  const s = useSettings();
  const [scale] = useState(() => new Animated.Value(1));
  const to = (v: number) =>
    Animated.spring(scale, { toValue: v, useNativeDriver: true, speed: 40, bounciness: 8 }).start();
  // Flex sizing must live on the outer Pressable, or `flex: 1` children collapse.
  const flat = StyleSheet.flatten(style) ?? {};
  const outer: ViewStyle = {
    flex: flat.flex,
    flexGrow: flat.flexGrow,
    flexShrink: flat.flexShrink,
    flexBasis: flat.flexBasis,
    alignSelf: flat.alignSelf,
  };
  return (
    <Pressable
      style={outer}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
      onPressIn={() => to(0.97)}
      onPressOut={() => to(1)}
      onPress={() => {
        if (sound) {
          playSound('tap', s.sound);
          vibrate('tap', s.haptics);
        }
        onPress?.();
      }}
    >
      <Animated.View style={[style, { transform: [{ scale }] }, disabled && { opacity: 0.45 }]}>{children}</Animated.View>
    </Pressable>
  );
}

/* ─────────────────────────── 3D press surface ─────────────────────────── */

/**
 * A face sitting on a solid edge, like a glazed tile. Pressing pushes the
 * face down onto its edge. Used by buttons, the check button and tiles.
 */
export function Press3D({
  onPress,
  face,
  edge,
  border,
  radius = RADIUS.md,
  depth = EDGE,
  children,
  style,
  faceStyle,
  disabled,
  sound = true,
  accessibilityLabel,
  accessibilityState,
}: {
  onPress?: () => void;
  face: string;
  edge: string;
  border?: string;
  radius?: number;
  depth?: number;
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  faceStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
  sound?: boolean;
  accessibilityLabel?: string;
  accessibilityState?: { checked?: boolean; selected?: boolean };
}) {
  const s = useSettings();
  const [y] = useState(() => new Animated.Value(0));
  const to = (v: number) => Animated.timing(y, { toValue: v, duration: 80, useNativeDriver: true }).start();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={accessibilityState}
      disabled={disabled}
      onPressIn={() => to(depth)}
      onPressOut={() => to(0)}
      onPress={() => {
        if (sound) {
          playSound('tap', s.sound);
          vibrate('tap', s.haptics);
        }
        onPress?.();
      }}
      style={[{ paddingBottom: depth, opacity: disabled ? 0.45 : 1 }, style]}
    >
      <View style={[StyleSheet.absoluteFill, { top: depth, backgroundColor: edge, borderRadius: radius }]} />
      <Animated.View
        style={[
          { backgroundColor: face, borderRadius: radius, transform: [{ translateY: y }] },
          border ? { borderWidth: RIM, borderColor: border } : null,
          faceStyle,
        ]}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
}

/* ─────────────────────────── Button ─────────────────────────── */

export type ButtonKind = 'primary' | 'accent' | 'gold' | 'success' | 'danger' | 'ghost' | 'soft' | 'glass' | 'link';

/** The face, edge and text colours of each button kind (`.btn-*` in Sarman). */
function buttonColors(c: Palette, kind: ButtonKind) {
  const t = (n: ToneName) => toneOf(c, n);
  switch (kind) {
    case 'primary':
      return { face: c.primary, edge: c.primaryInk, fg: c.primaryText };
    case 'accent':
      return { face: c.accent, edge: c.accentInk, fg: t('accent').on };
    case 'gold':
      return { face: c.must, edge: c.mustDeep, fg: '#3C2600' };
    case 'success':
      return { face: c.success, edge: c.successInk, fg: t('success').on };
    case 'danger':
      return { face: c.dangerBg, edge: alpha(c.danger, 0.4), fg: c.danger, border: alpha(c.danger, 0.3) };
    case 'soft':
      return { face: c.primarySoft, edge: alpha(c.primary, 0.35), fg: t('primary').onSoft };
    case 'glass':
      return { face: 'rgba(255,255,255,0.18)', edge: 'rgba(0,0,0,0.25)', fg: '#FFFFFF', border: 'rgba(255,255,255,0.4)' };
    case 'link':
      return { face: 'transparent', edge: 'transparent', fg: c.primary };
    default:
      return { face: c.surface, edge: c.borderStrong, fg: c.text, border: c.border };
  }
}

export function Button({
  title,
  onPress,
  kind = 'primary',
  icon,
  iconEnd,
  loading,
  disabled,
  style,
  color,
  size = 'md',
}: {
  title: string;
  color?: string;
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
  const { colors } = useSettings();
  const p = buttonColors(colors, kind);
  const fg = color ?? p.fg;
  const h = size === 'lg' ? 56 : size === 'sm' ? 40 : 50;
  const fs = size === 'lg' ? 17 : size === 'sm' ? 14 : 15;
  return (
    <Press3D
      onPress={onPress}
      disabled={disabled || loading}
      face={p.face}
      edge={p.edge}
      border={p.border}
      radius={size === 'sm' ? RADIUS.sm : RADIUS.md}
      depth={kind === 'link' ? 0 : EDGE}
      style={style}
      accessibilityLabel={title}
      faceStyle={{ minHeight: h, paddingHorizontal: size === 'sm' ? 14 : 22, alignItems: 'center', justifyContent: 'center' }}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <Row gap={8} style={{ justifyContent: 'center' }}>
          {icon && <Icon name={icon} size={fs + 4} color={fg} />}
          <Txt color={fg} center numberOfLines={1} style={{ fontSize: fs, lineHeight: fs + 6, fontWeight: '800', letterSpacing: 0.3, flexShrink: 1 }}>
            {title}
          </Txt>
          {iconEnd && <Icon name={iconEnd} size={fs + 3} color={fg} />}
        </Row>
      )}
    </Press3D>
  );
}

/** Square 3D icon button (back, locate, close): rounded-xl, like Sarman's toolbar buttons. */
export function IconButton({
  name,
  onPress,
  kind = 'ghost',
  size = 44,
  accessibilityLabel,
  disabled,
  children,
}: {
  name?: IconName;
  onPress?: () => void;
  kind?: 'ghost' | 'glass' | 'primary' | 'soft';
  size?: number;
  accessibilityLabel?: string;
  disabled?: boolean;
  children?: ReactNode;
}) {
  const { colors } = useSettings();
  const p = buttonColors(colors, kind);
  return (
    <Press3D
      onPress={onPress}
      face={p.face}
      edge={p.edge}
      border={p.border}
      radius={RADIUS.sm}
      depth={3}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      faceStyle={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}
    >
      {children ?? (name && <Icon name={name} size={size * 0.46} color={p.fg} />)}
    </Press3D>
  );
}

/* ─────────────────────────── Card ─────────────────────────── */

/** Soft, rounded card with a 2px rim and a solid bottom edge, like a glazed tile (`.card`). */
export function Card({
  children,
  style,
  tone,
  flat,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  /** Tinted card: soft background with a coloured rim. */
  tone?: ToneName;
  /** No bottom edge (for cards inside cards). */
  flat?: boolean;
}) {
  const { colors } = useSettings();
  const t: Tone | null = tone ? toneOf(colors, tone) : null;
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: t ? t.soft : colors.surface,
          borderColor: t ? alpha(t.main, 0.3) : colors.border,
          borderBottomColor: t ? alpha(t.main, 0.5) : colors.borderStrong,
          borderBottomWidth: flat ? RIM : RIM + 2,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

/* ─────────────────────────── Row (direction-aware) ─────────────────────────── */

export function Row({ children, style, gap = 8 }: { children: ReactNode; style?: StyleProp<ViewStyle>; gap?: number }) {
  const { flip } = useSettings();
  return (
    <View style={[{ flexDirection: flip ? 'row-reverse' : 'row', alignItems: 'center', gap }, style]}>{children}</View>
  );
}

/* ─────────────────────────── Headings ─────────────────────────── */

export function SectionTitle({ title, emoji, right }: { title: string; emoji?: string; right?: ReactNode }) {
  return (
    <Row gap={10} style={{ marginTop: 8 }}>
      {emoji && <Illustration emoji={emoji} size="sm" />}
      <Txt variant="h2" style={{ flex: 1 }}>{title}</Txt>
      {right}
    </Row>
  );
}

/** Page title with an illustration tile, like Sarman's `PageHeader`. */
export function PageHeader({ title, subtitle, emoji, eyebrow, right }: { title: string; subtitle?: string; emoji?: string; eyebrow?: string; right?: ReactNode }) {
  const { colors } = useSettings();
  return (
    <Row gap={14} style={{ alignItems: 'flex-start' }}>
      {emoji && <Illustration emoji={emoji} size="md" />}
      <View style={{ flex: 1, gap: 2 }}>
        {eyebrow && <Txt variant="label" color={colors.primary}>{eyebrow}</Txt>}
        <Txt variant="display">{title}</Txt>
        {subtitle && <Txt dim>{subtitle}</Txt>}
      </View>
      {right}
    </Row>
  );
}

/* ─────────────────────────── Illustration tile ─────────────────────────── */

// İznik ceramic glazes: turquoise, cobalt, coral, saffron, emerald, tulip pink
const GLAZES_LIGHT: [string, string][] = [
  ['#D6EFED', '#B8E3DF'],
  ['#DFE6F8', '#C6D3F2'],
  ['#FBE2D9', '#F6CABA'],
  ['#FAEFCF', '#F3DCA0'],
  ['#DCF0E2', '#C3E4CD'],
  ['#F9E1E7', '#F2C9D4'],
];
const GLAZES_DARK: [string, string][] = [
  ['#0F3A40', '#0B2A30'],
  ['#1C2A5A', '#141F44'],
  ['#43211C', '#321813'],
  ['#3E3114', '#2D240E'],
  ['#143A26', '#0E2B1C'],
  ['#3F1D29', '#2E151E'],
];

function hash(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.codePointAt(0)!) >>> 0;
  return h;
}

const ILLUS = { xs: [32, 18, 10], sm: [40, 21, 12], md: [60, 31, 18], lg: [92, 48, 26], xl: [136, 72, 34] } as const;

/** An emoji on a soft, deterministic İznik-glaze gradient. */
export function Illustration({ emoji, size = 'md', glaze }: { emoji: string; size?: keyof typeof ILLUS; glaze?: number }) {
  const { colors } = useSettings();
  const [box, font, radius] = ILLUS[size];
  const g = (colors.dark ? GLAZES_DARK : GLAZES_LIGHT)[(glaze ?? hash(emoji)) % 6];
  return (
    <LinearGradient
      colors={g}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        width: box,
        height: box,
        borderRadius: radius,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)',
      }}
    >
      <Text style={{ fontSize: font, lineHeight: font * 1.25, textAlign: 'center' }}>{emoji}</Text>
    </LinearGradient>
  );
}

/* ─────────────────────────── Icon badge ─────────────────────────── */

/** An icon on a soft round disc (Sarman's stat icons). */
export function IconBadge({ name, tone = 'primary', size = 42, emoji, square }: { name?: IconName; tone?: ToneName; size?: number; emoji?: string; square?: boolean }) {
  const { colors } = useSettings();
  const t = toneOf(colors, tone);
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: square ? size * 0.3 : size / 2,
        backgroundColor: t.soft,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {emoji ? (
        <Text style={{ fontSize: size * 0.5, lineHeight: size * 0.64 }}>{emoji}</Text>
      ) : (
        name && <Icon name={name} size={size * 0.48} color={t.onSoft} />
      )}
    </View>
  );
}

/* ─────────────────────────── Stat card ─────────────────────────── */

/** A dashboard stat: icon disc (or a ring), the big number, then its label. Two per row. */
export function StatCard({ label, value, icon, tone, ring }: { label: string; value: string | number; icon: IconName; tone: ToneName; ring?: number }) {
  const { colors } = useSettings();
  const t = toneOf(colors, tone);
  return (
    <Card style={{ flexGrow: 1, padding: 14, gap: 10 }}>
      {ring !== undefined ? (
        <ProgressRing pct={ring} size={44} stroke={5} color={t.main}>
          <Icon name={icon} size={18} color={t.onSoft} />
        </ProgressRing>
      ) : (
        <IconBadge name={icon} tone={tone} size={44} />
      )}
      <View>
        <Txt variant="title" style={{ fontSize: 24, lineHeight: 30 }}>{value}</Txt>
        <Txt variant="small" dim numberOfLines={2}>{label}</Txt>
      </View>
    </Card>
  );
}

/* ─────────────────────────── Chip ─────────────────────────── */

/** Filter chip (`.chip`): pill with a 2px rim; active = brand-soft with a brand rim. */
export function Chip({
  label,
  active,
  onPress,
  icon,
  emoji,
  tone = 'primary',
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
  icon?: IconName;
  emoji?: string;
  tone?: ToneName;
}) {
  const { colors } = useSettings();
  const t = toneOf(colors, tone);
  const fg = active ? t.onSoft : colors.textDim;
  return (
    <Bouncy
      onPress={onPress}
      accessibilityLabel={label}
      style={[
        styles.chip,
        { borderColor: active ? alpha(t.main, 0.7) : colors.border, backgroundColor: active ? t.soft : colors.surface },
      ]}
    >
      <Row gap={5}>
        {emoji && <Text style={{ fontSize: 14, lineHeight: 18 }}>{emoji}</Text>}
        {icon && <Icon name={icon} size={14} color={fg} />}
        <Txt variant="small" color={fg} style={{ fontWeight: '700' }}>
          {label}
        </Txt>
      </Row>
    </Bouncy>
  );
}

/* ─────────────────────────── Pill / Tag ─────────────────────────── */

export type PillTone = ToneName | 'muted';

/** Small status pill (`Pill` in Sarman). */
export function Pill({ label, tone = 'muted', icon, emoji, style }: { label: string; tone?: PillTone; icon?: IconName; emoji?: string; style?: StyleProp<ViewStyle> }) {
  const { colors } = useSettings();
  const t = tone === 'muted' ? { soft: colors.surfaceAlt, onSoft: colors.textDim } : toneOf(colors, tone);
  return <Tag label={label} color={t.onSoft} bg={t.soft} icon={icon} emoji={emoji} style={style} />;
}

export function Tag({ label, color, bg, icon, emoji, style }: { label: string; color: string; bg: string; icon?: IconName; emoji?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <Row gap={4} style={[styles.tag, { backgroundColor: bg }, style]}>
      {emoji && <Text style={{ fontSize: 11, lineHeight: 14 }}>{emoji}</Text>}
      {icon && <Ionicons name={icon} size={11} color={color} />}
      <Txt variant="tiny" color={color} style={{ fontWeight: '700' }}>
        {label}
      </Txt>
    </Row>
  );
}

/** Kept for older call sites. */
export const ToneTag = ({ label, tone, icon }: { label: string; tone: ToneName; icon?: IconName }) => <Pill label={label} tone={tone} icon={icon} />;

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

/* ─────────────────────────── Progress bar ─────────────────────────── */

export type BarTone = 'brand' | 'gold' | 'good' | 'accent' | 'white';

/** Thick rounded bar with a gradient fill and a glossy highlight (`.bar-shine`). */
export function ProgressBar({ pct, tone = 'brand', height = 14, track }: { pct: number; tone?: BarTone; height?: number; track?: string }) {
  const { colors, flip } = useSettings();
  const w = Math.round(Math.min(1, Math.max(0, pct)) * 100);
  const fill: [string, string] =
    tone === 'gold'
      ? [colors.must, colors.accent]
      : tone === 'good'
        ? [colors.success, colors.success]
        : tone === 'accent'
          ? [colors.accent, colors.accent]
          : tone === 'white'
            ? ['#FFFFFF', '#FFFFFF']
            : [colors.primary, colors.cobalt];
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: w }}
      style={{ height, borderRadius: height, backgroundColor: track ?? colors.surfaceAlt, overflow: 'hidden' }}
    >
      {w > 0 && (
        <LinearGradient
          colors={flip ? [fill[1], fill[0]] : fill}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            width: `${Math.max(w, 5)}%`,
            height,
            borderRadius: height,
            alignSelf: flip ? 'flex-end' : 'flex-start',
            paddingHorizontal: Math.min(8, height / 2),
            paddingTop: height > 8 ? 3 : 1,
          }}
        >
          {height >= 8 && (
            <View style={{ height: Math.max(2, height * 0.28), borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.35)' }} />
          )}
        </LinearGradient>
      )}
    </View>
  );
}

/* ─────────────────────────── Inputs ─────────────────────────── */

/** The `.input` look: 2px rim, tinted until focused, then a brand rim and a soft focus ring. */
function InputShell({ focus, error, children }: { focus: boolean; error?: boolean; children: ReactNode }) {
  const { colors, flip } = useSettings();
  return (
    <View
      style={{
        borderRadius: RADIUS.md + 4,
        borderWidth: 4,
        borderColor: focus ? alpha(colors.primary, 0.15) : 'transparent',
        margin: -4,
      }}
    >
      <View
        style={{
          flexDirection: flip ? 'row-reverse' : 'row',
          alignItems: 'center',
          gap: 10,
          minHeight: 50,
          borderWidth: RIM,
          borderRadius: RADIUS.md,
          paddingHorizontal: 14,
          borderColor: error ? colors.danger : focus ? colors.primary : colors.border,
          backgroundColor: focus ? colors.surface : alpha(colors.surfaceAlt, 0.6),
        }}
      >
        {children}
      </View>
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
  const font = useFont('600');
  const [focus, setFocus] = useState(false);
  return (
    <View style={{ gap: 6 }}>
      <Txt variant="small" style={{ fontWeight: '700' }}>
        {label}
      </Txt>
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
          style={{
            flex: 1,
            color: colors.text,
            fontSize: 16,
            paddingVertical: 12,
            textAlign: flip ? 'right' : 'left',
            outlineStyle: 'none',
            ...font,
          } as unknown as TextStyle}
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
  const font = useFont('600');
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
        style={{ flex: 1, paddingVertical: 12, color: colors.text, fontSize: 15, textAlign: flip ? 'right' : 'left', outlineStyle: 'none', ...font } as unknown as TextStyle}
      />
      {!!value && (
        <Bouncy onPress={() => onChangeText('')} accessibilityLabel="clear">
          <Icon name="close-circle" size={18} color={colors.textDim} />
        </Bouncy>
      )}
    </InputShell>
  );
}

/* ─────────────────────────── Segmented ─────────────────────────── */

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
  const many = options.length > 2;
  return (
    <Row gap={4} style={[styles.segment, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Bouncy
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityLabel={o.label}
            style={[
              styles.segItem,
              active && {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderBottomColor: colors.borderStrong,
              },
            ]}
          >
            <Row gap={many ? 4 : 6} style={{ justifyContent: 'center' }}>
              {o.icon && <Icon name={o.icon} size={many ? 15 : 16} color={active ? colors.primary : colors.textDim} />}
              <Txt variant="small" color={active ? colors.text : colors.textDim} style={{ fontWeight: '700', flexShrink: 1 }} numberOfLines={1}>
                {o.label}
              </Txt>
            </Row>
          </Bouncy>
        );
      })}
    </Row>
  );
}

/* ─────────────────────────── Toggle ─────────────────────────── */

/** Chunky on/off switch that matches the kit (same on every platform). */
export function Toggle({ value, onChange, accessibilityLabel }: { value: boolean; onChange: (v: boolean) => void; accessibilityLabel?: string }) {
  const { colors, flip } = useSettings();
  const [x] = useState(() => new Animated.Value(value ? 1 : 0));
  const W = 54;
  const K = 26;
  const set = (v: boolean) => {
    Animated.spring(x, { toValue: v ? 1 : 0, useNativeDriver: true, speed: 30, bounciness: 8 }).start();
    onChange(v);
  };
  const travel = W - K - 8;
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}
      onPress={() => set(!value)}
      style={{
        width: W,
        height: K + 8,
        borderRadius: 999,
        padding: 2,
        borderWidth: RIM,
        borderColor: value ? colors.primaryInk : colors.border,
        backgroundColor: value ? colors.primary : colors.surfaceAlt,
        justifyContent: 'center',
      }}
    >
      <Animated.View
        style={{
          width: K,
          height: K,
          borderRadius: K / 2,
          backgroundColor: '#FFFFFF',
          borderBottomWidth: 3,
          borderBottomColor: value ? colors.primaryInk : colors.borderStrong,
          transform: [{ translateX: x.interpolate({ inputRange: [0, 1], outputRange: flip ? [travel, 0] : [0, travel] }) }],
        }}
      />
    </Pressable>
  );
}

/* ─────────────────────────── İznik tile pattern ─────────────────────────── */

const STAR = 'M60 40 L65.5 46.6 L74.1 45.9 L73.4 54.5 L80 60 L73.4 65.5 L74.1 74.1 L65.5 73.4 L60 80 L54.5 73.4 L45.9 74.1 L46.6 65.5 L40 60 L46.6 54.5 L45.9 45.9 L54.5 46.6Z';
const TULIP = 'M0 -7 C2 -4 2 -1 0 1 C-2 -1 -2 -4 0 -7Z M0 1 C3 -1 5 -4 4 -7 C3 -3 1 -1 0 1Z M0 1 C-3 -1 -5 -4 -4 -7 C-3 -3 -1 -1 0 1Z M-0.6 1 h1.2 v6 h-1.2Z';
const LEAF = 'M0 0 C3 -5 9 -6 13 -4 C10 1 4 3 0 0Z';
const CORNERS: [number, number][] = [
  [0, 0],
  [120, 0],
  [0, 120],
  [120, 120],
];
const BUDS: [number, number, number][] = [
  [60, 0, 180],
  [60, 120, 0],
  [0, 60, 90],
  [120, 60, 270],
];
const LEAVES: [number, number, number][] = [
  [30, 30, 45],
  [90, 30, 135],
  [30, 90, -45],
  [90, 90, -135],
];

/** One 120×120 İznik tile: turquoise star, cobalt ring, coral petals and tulip buds, gold centre, green leaves. */
function TileArt({ dark, onColor }: { dark: boolean; onColor?: boolean }) {
  // On a coloured header everything is drawn in white.
  const k = onColor ? 1 : dark ? 0.5 : 1;
  const c = onColor
    ? { teal: '#FFFFFF', cobalt: '#FFFFFF', coral: '#FFFFFF', gold: '#FFE2A0', green: '#FFFFFF' }
    : dark
      ? { teal: '#48C8CC', cobalt: '#809EEE', coral: '#F47E66', gold: '#ECBE60', green: '#5CCE92' }
      : { teal: '#00808F', cobalt: '#234694', coral: '#C8402F', gold: '#C2861A', green: '#1F8A57' };
  return (
    <G>
      <Path d={STAR} fill={c.teal} fillOpacity={0.14 * k} stroke={c.teal} strokeOpacity={0.4 * k} strokeWidth={1.2} />
      <Circle cx={60} cy={60} r={9} fill={c.cobalt} fillOpacity={0.16 * k} stroke={c.cobalt} strokeOpacity={0.34 * k} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <Ellipse key={a} cx={60} cy={53.5} rx={1.8} ry={3.5} fill={c.coral} fillOpacity={0.32 * k} transform={`rotate(${a} 60 60)`} />
      ))}
      <Circle cx={60} cy={60} r={2.6} fill={c.gold} fillOpacity={0.6 * k} />
      {CORNERS.map(([x, y]) => (
        <G key={`${x}-${y}`}>
          <Circle cx={x} cy={y} r={12} fill={c.coral} fillOpacity={0.12 * k} stroke={c.coral} strokeOpacity={0.32 * k} />
          <Circle cx={x} cy={y} r={3.6} fill={c.gold} fillOpacity={0.5 * k} />
        </G>
      ))}
      {BUDS.map(([x, y, r]) => (
        <Path key={`b${x}-${y}`} d={TULIP} fill={c.coral} fillOpacity={0.36 * k} transform={`translate(${x} ${y}) rotate(${r})`} />
      ))}
      {LEAVES.map(([x, y, r]) => (
        <Path key={`l${x}-${y}`} d={LEAF} fill={c.green} fillOpacity={0.3 * k} transform={`translate(${x} ${y}) rotate(${r})`} />
      ))}
    </G>
  );
}

/** Repeating İznik tiles. Fills its parent; put it behind content. */
export function TilePattern({ opacity = 0.7, onColor, scale = 1 }: { opacity?: number; onColor?: boolean; scale?: number }) {
  const { colors } = useSettings();
  const id = 'tile' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const s = 120 * scale;
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity }]}>
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse" viewBox="0 0 120 120">
            <TileArt dark={colors.dark} onColor={onColor} />
          </Pattern>
        </Defs>
        <Rect x={0} y={0} width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

/** Çini border: the painted tile band that runs along mosque walls. */
export function TileBand({ height = 12 }: { height?: number }) {
  const id = 'band' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const w = height * 4;
  return (
    <View pointerEvents="none" style={{ height, width: '100%' }}>
      <Svg width="100%" height={height}>
        <Defs>
          <Pattern id={id} width={w} height={height} patternUnits="userSpaceOnUse" viewBox="0 0 48 12">
            <Rect width={48} height={12} fill="#1D3F8A" />
            <Rect width={48} height={1.2} fill="#D9A53A" />
            <Rect y={10.8} width={48} height={1.2} fill="#D9A53A" />
            <Path d="M12 1.6l4.4 4.4-4.4 4.4L7.6 6zM36 1.6l4.4 4.4-4.4 4.4L31.6 6z" fill="#19A2AD" />
            <Path d="M12 3.6l2.4 2.4L12 8.4 9.6 6zM36 3.6l2.4 2.4L36 8.4 33.6 6z" fill="#F4EAD2" />
            <Circle cx={12} cy={6} r={1} fill="#E0573F" />
            <Circle cx={36} cy={6} r={1} fill="#E0573F" />
            <Path d="M24 2.8c1.6 1 2 2.4 0 4.6-2-2.2-1.6-3.6 0-4.6zM0 2.8c1.6 1 2 2.4 0 4.6M48 2.8c-1.6 1-2 2.4 0 4.6" fill="#E0573F" />
            <Path d="M22.6 7.6h2.8L24 9.4z" fill="#3AA86B" />
          </Pattern>
        </Defs>
        <Rect x={0} y={0} width="100%" height={height} fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: RADIUS.lg, borderWidth: RIM, padding: 18 },
  chip: { borderWidth: RIM, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  tag: { borderRadius: 999, paddingHorizontal: 9, paddingVertical: 3, alignSelf: 'flex-start' },
  segment: { borderRadius: RADIUS.md, padding: 4, borderWidth: RIM },
  segItem: {
    flex: 1,
    borderRadius: RADIUS.sm,
    paddingVertical: 8,
    paddingHorizontal: 2,
    borderWidth: RIM,
    borderBottomWidth: RIM + 2,
    borderColor: 'transparent',
  },
});
