import { Ionicons } from '@expo/vector-icons';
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
import Svg, { Circle, Defs, Path, Pattern, Rect } from 'react-native-svg';
import { playSound, vibrate } from '@/services/feedback';
import { useSettings } from '@/store/settings';
import { tone as toneOf, type Tone, type ToneName } from '@/theme/colors';
import { fontFor } from '@/theme/fonts';

export type IconName = ComponentProps<typeof Ionicons>['name'];
export type { ToneName };

/** `#RRGGBB` + alpha (0–1) → `#RRGGBBAA`. */
export const alpha = (hex: string, a: number) =>
  hex.length === 7 ? hex + Math.round(a * 255).toString(16).padStart(2, '0') : hex;

/** Rim and edge sizes shared by every pressable surface. */
export const RIM = 2;
export const EDGE = 4;
export const RADIUS = { sm: 12, md: 16, lg: 22, xl: 28 };

/* ─────────────────────────── Text ─────────────────────────── */

type Variant = 'hero' | 'display' | 'title' | 'h2' | 'h3' | 'body' | 'small' | 'tiny' | 'label';
const VARIANTS: Record<Variant, TextStyle> = {
  hero: { fontSize: 40, fontWeight: '900', lineHeight: 46, letterSpacing: -0.8 },
  display: { fontSize: 32, fontWeight: '900', lineHeight: 38, letterSpacing: -0.5 },
  title: { fontSize: 25, fontWeight: '900', lineHeight: 31, letterSpacing: -0.3 },
  h2: { fontSize: 18, fontWeight: '800', lineHeight: 24 },
  h3: { fontSize: 16, fontWeight: '800', lineHeight: 21 },
  body: { fontSize: 16, fontWeight: '600', lineHeight: 24 },
  small: { fontSize: 13, fontWeight: '700', lineHeight: 18 },
  tiny: { fontSize: 11, fontWeight: '800', lineHeight: 14 },
  label: { fontSize: 12, fontWeight: '900', lineHeight: 16, letterSpacing: 1, textTransform: 'uppercase' },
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
        isRTL && flat.lineHeight ? { lineHeight: flat.lineHeight + Math.round(size * 0.3) } : null,
      ]}
    />
  );
}

/** Font style for text that isn't a <Txt> (inputs, tab labels). */
export function useFont(weight: TextStyle['fontWeight'] = '600'): TextStyle {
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
      <Animated.View style={[style, { transform: [{ scale }] }, disabled && { opacity: 0.5 }]}>{children}</Animated.View>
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
  const to = (v: number) => Animated.timing(y, { toValue: v, duration: 70, useNativeDriver: true }).start();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={accessibilityState}
      disabled={disabled}
      onPressIn={() => to(EDGE)}
      onPressOut={() => to(0)}
      onPress={() => {
        if (sound) {
          playSound('tap', s.sound);
          vibrate('tap', s.haptics);
        }
        onPress?.();
      }}
      style={[{ paddingBottom: EDGE, opacity: disabled ? 0.5 : 1 }, style]}
    >
      <View style={[StyleSheet.absoluteFill, { top: EDGE, backgroundColor: edge, borderRadius: radius }]} />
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

export type ButtonKind = 'primary' | 'accent' | 'secondary' | 'soft' | 'ghost' | 'success' | 'danger' | 'glass';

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
  size?: 'md' | 'sm';
}) {
  const { colors } = useSettings();
  const pick = (): { face: string; edge: string; fg: string; border?: string } => {
    switch (kind) {
      case 'primary':
        return { face: colors.primary, edge: colors.primaryInk, fg: colors.primaryText };
      case 'accent':
        return { face: colors.accent, edge: colors.accentInk, fg: '#FFFFFF' };
      case 'success':
        return { face: colors.success, edge: colors.successInk, fg: '#FFFFFF' };
      case 'danger':
        return { face: colors.dangerBg, edge: alpha(colors.danger, 0.45), fg: colors.danger, border: alpha(colors.danger, 0.35) };
      case 'soft': {
        const t = toneOf(colors, 'primary');
        return { face: t.soft, edge: alpha(t.main, 0.35), fg: t.onSoft };
      }
      case 'glass':
        return { face: 'rgba(255,255,255,0.16)', edge: 'rgba(0,0,0,0.22)', fg: '#FFFFFF', border: 'rgba(255,255,255,0.35)' };
      case 'ghost':
        return { face: 'transparent', edge: 'transparent', fg: colors.primary };
      default:
        return { face: colors.surface, edge: colors.borderStrong, fg: colors.text, border: colors.border };
    }
  };
  const p = pick();
  const fg = color ?? p.fg;
  const h = size === 'sm' ? 42 : 52;
  return (
    <Press3D
      onPress={onPress}
      disabled={disabled || loading}
      face={p.face}
      edge={p.edge}
      border={p.border}
      style={style}
      accessibilityLabel={title}
      faceStyle={{
        minHeight: h,
        paddingHorizontal: size === 'sm' ? 14 : 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
      }}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <Row gap={8} style={{ justifyContent: 'center' }}>
          {icon && <Icon name={icon} size={size === 'sm' ? 17 : 20} color={fg} />}
          <Txt variant="h3" color={fg} center style={{ fontSize: size === 'sm' ? 14 : 16, flexShrink: 1 }} numberOfLines={1}>
            {title}
          </Txt>
          {iconEnd && <Icon name={iconEnd} size={size === 'sm' ? 17 : 20} color={fg} />}
        </Row>
      )}
    </Press3D>
  );
}

/** Round 3D icon button: back, locate, close. */
export function IconButton({
  name,
  onPress,
  kind = 'surface',
  size = 44,
  accessibilityLabel,
  disabled,
  children,
}: {
  name?: IconName;
  onPress?: () => void;
  kind?: 'surface' | 'glass' | 'primary';
  size?: number;
  accessibilityLabel?: string;
  disabled?: boolean;
  children?: ReactNode;
}) {
  const { colors } = useSettings();
  const p =
    kind === 'glass'
      ? { face: 'rgba(255,255,255,0.18)', edge: 'rgba(0,0,0,0.22)', fg: '#fff', border: 'rgba(255,255,255,0.32)' }
      : kind === 'primary'
        ? { face: colors.primary, edge: colors.primaryInk, fg: colors.primaryText, border: undefined }
        : { face: colors.surface, edge: colors.borderStrong, fg: colors.text, border: colors.border };
  return (
    <Press3D
      onPress={onPress}
      face={p.face}
      edge={p.edge}
      border={p.border}
      radius={size / 2}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      faceStyle={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}
    >
      {children ?? (name && <Icon name={name} size={size * 0.46} color={p.fg} />)}
    </Press3D>
  );
}

/* ─────────────────────────── Card ─────────────────────────── */

/** Rounded card with a 2px rim and a solid bottom edge, like a glazed tile. */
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
          borderColor: t ? alpha(t.main, 0.35) : colors.border,
          borderBottomColor: t ? alpha(t.main, 0.55) : colors.borderStrong,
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

/* ─────────────────────────── Section title ─────────────────────────── */

export function SectionTitle({ title, emoji, right }: { title: string; emoji?: string; right?: ReactNode }) {
  return (
    <Row gap={10} style={{ marginTop: 6 }}>
      {emoji && <Txt style={{ fontSize: 22, lineHeight: 28 }}>{emoji}</Txt>}
      <Txt variant="h2" style={{ flex: 1 }}>{title}</Txt>
      {right}
    </Row>
  );
}

/* ─────────────────────────── Icon badge ─────────────────────────── */

/** Icon on a soft rounded square, the same everywhere (cards, settings, info). */
export function IconBadge({ name, tone = 'primary', size = 42, emoji }: { name?: IconName; tone?: ToneName; size?: number; emoji?: string }) {
  const { colors } = useSettings();
  const t = toneOf(colors, tone);
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.32,
        backgroundColor: t.soft,
        borderWidth: RIM,
        borderColor: alpha(t.main, 0.25),
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {emoji ? (
        <Txt style={{ fontSize: size * 0.5, lineHeight: size * 0.62 }}>{emoji}</Txt>
      ) : (
        name && <Icon name={name} size={size * 0.48} color={t.onSoft} />
      )}
    </View>
  );
}

/* ─────────────────────────── Chip ─────────────────────────── */

export function Chip({
  label,
  active,
  onPress,
  icon,
  tint,
}: {
  label: string;
  active?: boolean;
  onPress?: () => void;
  icon?: IconName;
  tint?: string;
}) {
  const { colors, isDark } = useSettings();
  const c = tint ?? colors.primary;
  return (
    <Bouncy
      onPress={onPress}
      accessibilityLabel={label}
      style={[styles.chip, { borderColor: active ? c : colors.border, backgroundColor: colors.surface }]}
    >
      {/* Tint on an opaque base, so the backdrop pattern never shows through. */}
      <Row gap={6} style={[styles.chipIn, { backgroundColor: active ? alpha(c, isDark ? 0.18 : 0.12) : 'transparent' }]}>
        {icon && <Icon name={icon} size={15} color={active ? c : colors.textDim} />}
        <Txt variant="small" color={active ? c : colors.textDim} style={{ fontWeight: '800' }}>
          {label}
        </Txt>
      </Row>
    </Bouncy>
  );
}

/* ─────────────────────────── Tag ─────────────────────────── */

export function Tag({ label, color, bg, icon }: { label: string; color: string; bg: string; icon?: IconName }) {
  return (
    <Row gap={3} style={[styles.tag, { backgroundColor: bg }]}>
      {icon && <Ionicons name={icon} size={11} color={color} />}
      <Txt variant="tiny" color={color}>
        {label}
      </Txt>
    </Row>
  );
}

/** Tag in one of the palette tones (gem, must, success…). */
export function ToneTag({ label, tone, icon }: { label: string; tone: ToneName; icon?: IconName }) {
  const { colors } = useSettings();
  const t = toneOf(colors, tone);
  return <Tag label={label} color={t.onSoft} bg={t.soft} icon={icon} />;
}

/* ─────────────────────────── Progress ring ─────────────────────────── */

export function ProgressRing({
  pct,
  size = 64,
  stroke = 8,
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
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={track ?? colors.surfaceAlt} strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color ?? colors.accent}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${c} ${c}`}
          strokeDashoffset={c * (1 - Math.min(1, Math.max(0, pct)))}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      {children}
    </View>
  );
}

/* ─────────────────────────── Progress bar ─────────────────────────── */

/** Thick rounded bar with a glossy highlight. */
export function ProgressBar({ pct, color, height = 12, track }: { pct: number; color?: string; height?: number; track?: string }) {
  const { colors, flip } = useSettings();
  const w = Math.round(Math.min(1, Math.max(0, pct)) * 100);
  return (
    <View style={{ height, borderRadius: height, backgroundColor: track ?? colors.surfaceAlt, overflow: 'hidden' }}>
      {w > 0 && (
        <View
          style={{
            width: `${Math.max(w, 6)}%`,
            height,
            borderRadius: height,
            backgroundColor: color ?? colors.accent,
            alignSelf: flip ? 'flex-end' : 'flex-start',
            paddingHorizontal: height / 2,
            paddingTop: height * 0.22,
          }}
        >
          {height >= 10 && (
            <View style={{ height: Math.max(2, height * 0.22), borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.35)' }} />
          )}
        </View>
      )}
    </View>
  );
}

/* ─────────────────────────── Text field ─────────────────────────── */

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
  const font = useFont('700');
  const [focus, setFocus] = useState(false);
  return (
    <View style={{ gap: 6 }}>
      <Txt variant="small" dim>
        {label}
      </Txt>
      <Row
        style={[
          styles.field,
          {
            backgroundColor: colors.surface,
            borderColor: error ? colors.danger : focus ? colors.primary : colors.border,
          },
        ]}
      >
        {icon && <Icon name={icon} size={18} color={focus ? colors.primary : colors.textDim} />}
        <TextInput
          {...rest}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secure}
          placeholderTextColor={colors.textDim}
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
            paddingVertical: 13,
            textAlign: flip ? 'right' : 'left',
            outlineStyle: 'none',
            ...font,
          } as unknown as TextStyle}
        />
      </Row>
      {!!error && (
        <Txt variant="small" color={colors.danger}>
          {error}
        </Txt>
      )}
    </View>
  );
}

/** Search box, same look as a field, with a clear button. */
export function SearchBox({ value, onChangeText, placeholder }: { value: string; onChangeText: (s: string) => void; placeholder: string }) {
  const { colors, flip } = useSettings();
  const font = useFont('700');
  const [focus, setFocus] = useState(false);
  return (
    <Row style={[styles.field, { backgroundColor: colors.surface, borderColor: focus ? colors.primary : colors.border }]}>
      <Icon name="search" size={18} color={focus ? colors.primary : colors.textDim} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textDim}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{ flex: 1, paddingVertical: 13, color: colors.text, fontSize: 15, textAlign: flip ? 'right' : 'left', outlineStyle: 'none', ...font } as unknown as TextStyle}
      />
      {!!value && (
        <Bouncy onPress={() => onChangeText('')} accessibilityLabel="clear">
          <Icon name="close-circle" size={18} color={colors.textDim} />
        </Bouncy>
      )}
    </Row>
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
                borderWidth: RIM,
                borderBottomWidth: RIM + 2,
              },
            ]}
          >
            <Row gap={options.length > 2 ? 4 : 6} style={{ justifyContent: 'center' }}>
              {o.icon && <Icon name={o.icon} size={options.length > 2 ? 14 : 16} color={active ? colors.primary : colors.textDim} />}
              <Txt variant="small" color={active ? colors.text : colors.textDim} style={{ fontWeight: '800', flexShrink: 1 }} numberOfLines={1}>
                {o.label}
              </Txt>
            </Row>
          </Bouncy>
        );
      })}
    </Row>
  );
}

/* ─────────────────────────── İznik tile pattern ─────────────────────────── */

function star(cx: number, cy: number, R: number, r: number, n = 8) {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI * i) / n - Math.PI / 2;
    const rad = i % 2 ? r : R;
    d += `${i ? 'L' : 'M'}${(cx + rad * Math.cos(a)).toFixed(1)} ${(cy + rad * Math.sin(a)).toFixed(1)}`;
  }
  return d + 'Z';
}
const STAR = star(48, 48, 15, 10.5);
const SIZE = 96;

/** Faint repeating İznik star pattern. Fills its parent; put it behind content. */
export function TilePattern({ color, opacity = 1, gold = '#C2861A' }: { color: string; opacity?: number; gold?: string }) {
  const id = 'tile' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity }]}>
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern id={id} width={SIZE} height={SIZE} patternUnits="userSpaceOnUse">
            <Path d={STAR} fill={color} fillOpacity={0.1} stroke={color} strokeOpacity={0.32} strokeWidth={1.2} />
            <Circle cx={48} cy={48} r={3} fill={gold} fillOpacity={0.5} />
            {[0, SIZE].map((x) =>
              [0, SIZE].map((y) => (
                <Circle key={`${x}-${y}`} cx={x} cy={y} r={9} fill={color} fillOpacity={0.08} stroke={color} strokeOpacity={0.22} />
              )),
            )}
          </Pattern>
        </Defs>
        <Rect x={0} y={0} width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: RADIUS.lg, borderWidth: RIM, padding: 16 },
  chip: { borderWidth: RIM, borderRadius: 999, overflow: 'hidden' },
  chipIn: { paddingHorizontal: 13, paddingVertical: 7 },
  tag: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  field: { borderWidth: RIM, borderRadius: RADIUS.md, paddingHorizontal: 14 },
  segment: { borderRadius: RADIUS.md + 2, padding: 4, borderWidth: RIM },
  segItem: { flex: 1, borderRadius: RADIUS.sm, paddingVertical: 8, paddingHorizontal: 2, borderWidth: RIM, borderBottomWidth: RIM + 2, borderColor: 'transparent' },
});

/* ─────────────────────────── Toggle ─────────────────────────── */

/** Chunky on/off switch that matches the rest of the kit (same on every platform). */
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
