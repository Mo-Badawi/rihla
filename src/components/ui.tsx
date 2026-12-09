import { Ionicons } from '@expo/vector-icons';
import { useState, type ComponentProps, type ReactNode } from 'react';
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
import Svg, { Circle } from 'react-native-svg';
import { playSound, vibrate } from '@/services/feedback';
import { useSettings } from '@/store/settings';

export type IconName = ComponentProps<typeof Ionicons>['name'];

/* ─────────────────────────── Text ─────────────────────────── */

type Variant = 'display' | 'title' | 'h2' | 'body' | 'small' | 'label';
const VARIANTS: Record<Variant, TextStyle> = {
  display: { fontSize: 32, fontWeight: '800', lineHeight: 40, letterSpacing: -0.5 },
  title: { fontSize: 24, fontWeight: '800', lineHeight: 31 },
  h2: { fontSize: 18, fontWeight: '700', lineHeight: 25 },
  body: { fontSize: 15, lineHeight: 23 },
  small: { fontSize: 13, lineHeight: 19 },
  label: { fontSize: 12, fontWeight: '700', letterSpacing: 0.6, textTransform: 'uppercase' },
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
        // Arabic script needs a little more line height, and letter-spacing breaks letter joining
        isRTL ? { letterSpacing: 0 } : null,
        isRTL && VARIANTS[variant].lineHeight ? { lineHeight: (VARIANTS[variant].lineHeight as number) + 4 } : null,
        style,
      ]}
    />
  );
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
      onPressIn={() => to(0.96)}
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

/* ─────────────────────────── Button ─────────────────────────── */

export function Button({
  title,
  onPress,
  kind = 'primary',
  icon,
  loading,
  disabled,
  style,
  color,
}: {
  title: string;
  color?: string;
  onPress?: () => void;
  kind?: 'primary' | 'secondary' | 'ghost' | 'accent';
  icon?: IconName;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { colors } = useSettings();
  const bg = { primary: colors.primary, accent: colors.accent, secondary: colors.surfaceAlt, ghost: 'transparent' }[kind];
  const fg = color ?? { primary: colors.primaryText, accent: '#fff', secondary: colors.text, ghost: colors.primary }[kind];
  return (
    <Bouncy
      onPress={onPress}
      disabled={disabled || loading}
      style={[styles.btn, { backgroundColor: bg }, kind === 'ghost' && { paddingVertical: 10 }, style]}
      accessibilityLabel={title}
    >
      {loading ? (
        <ActivityIndicator color={fg} />
      ) : (
        <>
          {icon && <Icon name={icon} size={20} color={fg} />}
          <Txt variant="h2" color={fg} center style={{ fontSize: 16 }}>
            {title}
          </Txt>
        </>
      )}
    </Bouncy>
  );
}

/* ─────────────────────────── Card ─────────────────────────── */

export function Card({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { colors } = useSettings();
  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }, style]}>{children}</View>
  );
}

/* ─────────────────────────── Row (direction-aware) ─────────────────────────── */

export function Row({ children, style, gap = 8 }: { children: ReactNode; style?: StyleProp<ViewStyle>; gap?: number }) {
  const { flip } = useSettings();
  return (
    <View style={[{ flexDirection: flip ? 'row-reverse' : 'row', alignItems: 'center', gap }, style]}>{children}</View>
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
  const { colors } = useSettings();
  const c = tint ?? colors.primary;
  return (
    <Bouncy
      onPress={onPress}
      style={[
        styles.chip,
        { borderColor: active ? c : colors.border, backgroundColor: active ? c : colors.surface },
      ]}
    >
      <Row gap={6}>
        {icon && <Icon name={icon} size={14} color={active ? '#fff' : c} />}
        <Txt variant="small" color={active ? '#fff' : colors.text} style={{ fontWeight: '600' }}>
          {label}
        </Txt>
      </Row>
    </Bouncy>
  );
}

/* ─────────────────────────── Tag ─────────────────────────── */

export function Tag({ label, color, bg, icon }: { label: string; color: string; bg: string; icon?: IconName }) {
  return (
    <View style={[styles.tag, { backgroundColor: bg }]}>
      {icon && <Ionicons name={icon} size={11} color={color} />}
      <Text style={{ color, fontSize: 11, fontWeight: '700' }}>{label}</Text>
    </View>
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

export function ProgressBar({ pct, color, height = 8 }: { pct: number; color?: string; height?: number }) {
  const { colors, flip } = useSettings();
  return (
    <View style={{ height, borderRadius: height, backgroundColor: colors.surfaceAlt, overflow: 'hidden' }}>
      <View
        style={{
          width: `${Math.round(Math.min(1, pct) * 100)}%`,
          height,
          borderRadius: height,
          backgroundColor: color ?? colors.accent,
          alignSelf: flip ? 'flex-end' : 'flex-start',
        }}
      />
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
  return (
    <View style={{ gap: 6 }}>
      <Txt variant="small" dim style={{ fontWeight: '600' }}>
        {label}
      </Txt>
      <Row
        style={[
          styles.field,
          { backgroundColor: colors.surface, borderColor: error ? colors.danger : colors.border },
        ]}
      >
        {icon && <Icon name={icon} size={18} color={colors.textDim} />}
        <TextInput
          {...rest}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secure}
          placeholderTextColor={colors.textDim}
          style={{
            flex: 1,
            color: colors.text,
            fontSize: 16,
            paddingVertical: 12,
            textAlign: flip ? 'right' : 'left',
            outlineStyle: 'none',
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
    <Row gap={4} style={[styles.segment, { backgroundColor: colors.surfaceAlt }]}>
      {options.map((o) => {
        const active = o.value === value;
        return (
          <Bouncy
            key={o.value}
            onPress={() => onChange(o.value)}
            style={[styles.segItem, active && { backgroundColor: colors.surface }]}
          >
            <Row gap={6} style={{ justifyContent: 'center' }}>
              {o.icon && <Icon name={o.icon} size={16} color={active ? colors.primary : colors.textDim} />}
              <Txt variant="small" color={active ? colors.text : colors.textDim} style={{ fontWeight: '700' }}>
                {o.label}
              </Txt>
            </Row>
          </Bouncy>
        );
      })}
    </Row>
  );
}

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 16,
  },
  card: { borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, padding: 16 },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 7 },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    alignSelf: 'flex-start',
  },
  field: { borderWidth: 1, borderRadius: 14, paddingHorizontal: 14 },
  segment: { borderRadius: 14, padding: 4 },
  segItem: { flex: 1, borderRadius: 10, paddingVertical: 9, paddingHorizontal: 6 },
});
