import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Line, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { useSettings } from '@/store/settings';
import { fontFor } from '@/theme/fonts';
import { alpha, Press3D, Txt } from './ui';

export type StopState = 'completed' | 'current' | 'open';

export interface MapStop {
  id: string;
  emoji: string;
  label: string;
  sub: string;
  state: StopState;
}

type Pt = [number, number];

/** Smooth trail through the points: each hop leaves and arrives vertically (as in Sarman). */
function trail(pts: Pt[]) {
  if (pts.length < 2) return '';
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const k = (y1 - y0) * 0.55;
    d += ` C${x0.toFixed(1)} ${(y0 + k).toFixed(1)} ${x1.toFixed(1)} ${(y1 - k).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return d;
}

const ROW = 124;
const TOP = 78;
const BOTTOM = 70;
const STOP = 68;
const LANES = [0.24, 0.62, 0.8, 0.42];

/** The pulsing halo around the stop you are on. */
function Halo({ color }: { color: string }) {
  const [v] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const a = Animated.loop(Animated.timing(v, { toValue: 1, duration: 1600, easing: Easing.out(Easing.quad), useNativeDriver: true }));
    a.start();
    return () => a.stop();
  }, [v]);
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: -10,
        top: -10,
        width: STOP + 20,
        height: STOP + 20,
        borderRadius: (STOP + 20) / 2,
        borderWidth: 4,
        borderColor: color,
        opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.7, 0] }),
        transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1.25] }) }],
      }}
    />
  );
}

/**
 * Parchment treasure map (from the Sarman design system): a city's districts
 * as stops on a dotted trail, gold up to the furthest stop reached. Tap a
 * stop to open it.
 */
export function TreasureMap({
  title,
  stops,
  selected,
  onSelect,
}: {
  title: string;
  stops: MapStop[];
  selected?: string | null;
  onSelect: (id: string) => void;
}) {
  const { colors, isRTL } = useSettings();
  const [w, setW] = useState(0);
  const h = TOP + stops.length * ROW + BOTTOM - ROW / 2;
  const pts: Pt[] = stops.map((_, i) => {
    const lane = LANES[i % LANES.length];
    return [w * (isRTL ? 1 - lane : lane), TOP + i * ROW + STOP / 2];
  });
  let reached = -1;
  stops.forEach((s, i) => {
    if (s.state !== 'open') reached = i;
  });
  const ink = colors.mapInk;

  return (
    <View
      onLayout={(e) => setW(e.nativeEvent.layout.width)}
      style={[styles.paper, { height: h, backgroundColor: colors.mapPaper, borderColor: alpha(ink, 0.25) }]}
    >
      {w > 0 && (
        <Svg width={w} height={h} style={StyleSheet.absoluteFill}>
          <Defs>
            <RadialGradient id="tmA" cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0" stopColor={colors.mapPaper2} stopOpacity={0.75} />
              <Stop offset="1" stopColor={colors.mapPaper2} stopOpacity={0} />
            </RadialGradient>
          </Defs>
          {/* stains and grid */}
          <Ellipse cx={w * 0.12} cy={h * 0.08} rx={w * 0.5} ry={h * 0.25} fill="url(#tmA)" />
          <Ellipse cx={w * 0.88} cy={h * 0.92} rx={w * 0.55} ry={h * 0.28} fill="url(#tmA)" />
          <Ellipse cx={w * 0.7} cy={h * 0.35} rx={w * 0.3} ry={h * 0.12} fill="url(#tmA)" />
          <G stroke={ink} strokeOpacity={0.06} strokeWidth={1}>
            {Array.from({ length: Math.ceil(w / 72) }, (_, i) => (
              <Line key={`v${i}`} x1={i * 72} y1={0} x2={i * 72} y2={h} />
            ))}
            {Array.from({ length: Math.ceil(h / 72) }, (_, i) => (
              <Line key={`h${i}`} x1={0} y1={i * 72} x2={w} y2={i * 72} />
            ))}
          </G>
          {/* contour hills */}
          <G fill="none" stroke={ink} strokeOpacity={0.14} strokeWidth={1.2}>
            {[1, 0.66, 0.33].map((k) => (
              <G key={k}>
                <Ellipse cx={w * 0.84} cy={h * 0.3} rx={w * 0.14 * k} ry={60 * k} />
                <Ellipse cx={w * 0.14} cy={h * 0.62} rx={w * 0.14 * k} ry={56 * k} />
              </G>
            ))}
          </G>
          {/* the sea at the bottom */}
          <Path
            d={`M0 ${h} V${h - 46} C${w * 0.1} ${h - 56} ${w * 0.2} ${h - 36} ${w * 0.33} ${h - 46} C${w * 0.47} ${h - 58} ${w * 0.58} ${h - 34} ${w * 0.72} ${h - 46} C${w * 0.84} ${h - 56} ${w * 0.92} ${h - 42} ${w} ${h - 50} V${h} Z`}
            fill={colors.mapSea}
            fillOpacity={0.2}
          />
          {/* the trail: faint all the way, gold up to the furthest stop reached */}
          <Path d={trail(pts)} fill="none" stroke={ink} strokeOpacity={0.1} strokeWidth={16} strokeLinecap="round" />
          <Path d={trail(pts)} fill="none" stroke={ink} strokeOpacity={0.5} strokeWidth={4} strokeLinecap="round" strokeDasharray="0.1 13" />
          {reached > 0 && (
            <Path d={trail(pts.slice(0, reached + 1))} fill="none" stroke={colors.must} strokeWidth={5} strokeLinecap="round" strokeDasharray="0.1 13" />
          )}
          {/* compass rose */}
          <G transform={`translate(${isRTL ? 14 : w - 70} 12)`} opacity={0.5}>
            <Circle cx={28} cy={28} r={22} fill="none" stroke={ink} strokeWidth={1.2} />
            <Circle cx={28} cy={28} r={17} fill="none" stroke={ink} strokeWidth={0.8} strokeDasharray="1.5 2.5" />
            <Path d="M28 2 L32 28 L28 54 L24 28 Z" fill={ink} opacity={0.75} />
            <Path d="M2 28 L28 24 L54 28 L28 32 Z" fill={ink} opacity={0.45} />
            <Path d="M28 2 L32 28 L24 28 Z" fill={colors.accent} opacity={0.9} />
          </G>
          {/* the X */}
          <G transform={`translate(${isRTL ? 40 : w - 64} ${h - 40})`} opacity={0.65}>
            <Path d="M3 3 L17 17 M17 3 L3 17" stroke={colors.accent} strokeWidth={3.2} strokeLinecap="round" />
          </G>
          {/* dashed inner border */}
          <Rect x={10} y={10} width={w - 20} height={h - 20} rx={24} fill="none" stroke={ink} strokeOpacity={0.22} strokeWidth={2} strokeDasharray="6 6" />
        </Svg>
      )}

      {/* city name on a ribbon */}
      <View style={[styles.ribbon, { backgroundColor: ink }, isRTL ? { right: 18 } : { left: 18 }]}>
        <Text style={{ color: colors.mapPaper, fontSize: 12, fontFamily: fontFor('800', isRTL), letterSpacing: isRTL ? 0 : 1.2 }}>
          📍 {isRTL ? title : title.toUpperCase()}
        </Text>
      </View>

      {w > 0 &&
        stops.map((s, i) => {
          const [x, y] = pts[i];
          const sel = selected === s.id;
          const face =
            s.state === 'completed' ? colors.must : s.state === 'current' ? colors.primary : colors.dark ? colors.surfaceAlt : '#FFFDF6';
          const edge = s.state === 'completed' ? colors.mustDeep : s.state === 'current' ? colors.primaryInk : alpha(ink, 0.45);
          return (
            <View key={s.id} style={{ position: 'absolute', left: x - 70, top: y - STOP / 2, width: 140, alignItems: 'center' }}>
              <View>
                {s.state === 'current' && <Halo color={colors.primary} />}
                <Press3D
                  onPress={() => onSelect(s.id)}
                  face={face}
                  edge={edge}
                  border={sel ? colors.text : s.state === 'open' ? alpha(ink, 0.35) : 'rgba(255,255,255,0.55)'}
                  radius={STOP / 2}
                  accessibilityLabel={s.label}
                  accessibilityState={{ selected: sel }}
                  faceStyle={{ width: STOP, height: STOP, alignItems: 'center', justifyContent: 'center' }}
                >
                  <Text style={{ fontSize: 30, lineHeight: 38 }}>{s.emoji}</Text>
                </Press3D>
                {s.state === 'completed' && (
                  <View style={[styles.badge, { backgroundColor: colors.success, borderColor: colors.mapPaper }]}>
                    <Text style={{ color: '#fff', fontSize: 12, fontFamily: fontFor('900') }}>✓</Text>
                  </View>
                )}
              </View>
              <View style={[styles.label, { backgroundColor: alpha(colors.mapPaper, 0.92), borderColor: sel ? colors.text : alpha(ink, 0.25) }]}>
                <Txt variant="tiny" center color={colors.dark ? colors.text : '#3B2A14'} numberOfLines={1} style={{ fontWeight: '800', fontSize: 11.5 }}>
                  {s.label}
                </Txt>
                <Txt variant="tiny" center color={ink} style={{ fontSize: 10 }}>
                  {s.sub}
                </Txt>
              </View>
            </View>
          );
        })}
    </View>
  );
}

const styles = StyleSheet.create({
  paper: { borderRadius: 32, borderWidth: 2, overflow: 'hidden' },
  ribbon: { position: 'absolute', top: 22, borderRadius: 6, paddingHorizontal: 12, paddingVertical: 5, maxWidth: '60%' },
  badge: { position: 'absolute', right: -4, top: -4, width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  label: { marginTop: 4, borderRadius: 10, borderWidth: 1, paddingHorizontal: 8, paddingVertical: 2, maxWidth: 140 },
});
