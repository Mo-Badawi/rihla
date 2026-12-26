import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, ScrollView, Text, View } from 'react-native';
import { useSettings } from '@/store/settings';
import { Bouncy, Icon, Row, Txt } from './ui';

export interface LineStop {
  id: string;
  emoji: string;
  label: string;
  done: number;
  total: number;
  state: 'completed' | 'current' | 'open';
}

const NODE = 30;
const LINE = 6;

/** The station you're at breathes. */
function Pulse({ color }: { color: string }) {
  const [v] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const a = Animated.loop(Animated.timing(v, { toValue: 1, duration: 1800, easing: Easing.out(Easing.quad), useNativeDriver: true }));
    a.start();
    return () => a.stop();
  }, [v]);
  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        width: NODE,
        height: NODE,
        borderRadius: NODE / 2,
        backgroundColor: color,
        opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.45, 0] }),
        transform: [{ scale: v.interpolate({ inputRange: [0, 1], outputRange: [1, 1.9] }) }],
      }}
    />
  );
}

function Station({ stop }: { stop: LineStop }) {
  const { colors } = useSettings();
  const filled = stop.state === 'completed';
  return (
    <View style={{ width: NODE, height: NODE, alignItems: 'center', justifyContent: 'center' }}>
      {stop.state === 'current' && <Pulse color={colors.accent} />}
      <View
        style={{
          width: NODE,
          height: NODE,
          borderRadius: NODE / 2,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: filled ? colors.primary : colors.surface,
          borderWidth: LINE - 1,
          borderColor: filled ? colors.primary : stop.state === 'current' ? colors.accent : colors.border,
        }}
      >
        {filled && <Icon name="checkmark" size={16} color={colors.primaryText} />}
      </View>
    </View>
  );
}

/**
 * The districts as a metro line: ultramarine where you've finished, grey
 * ahead, orange at the station you're at. A strip map across the page on
 * phones, a vertical line map in the side column on wide screens.
 */
export function DistrictLine({
  stops,
  selected,
  onSelect,
  vertical,
}: {
  stops: LineStop[];
  selected: string | null;
  onSelect: (id: string) => void;
  vertical?: boolean;
}) {
  const { colors, flip } = useSettings();
  const scroll = useRef<{ scrollToEnd: (o?: { animated?: boolean }) => void } | null>(null);
  const seg = (i: number) => (stops[i]?.state === 'completed' ? colors.primary : colors.border);

  if (vertical) {
    return (
      <View style={{ backgroundColor: colors.surface, borderRadius: 20, padding: 10 }}>
        {stops.map((s, i) => {
          const on = s.id === selected;
          const at = { position: 'absolute', width: LINE, [flip ? 'right' : 'left']: 12 + NODE / 2 - LINE / 2 } as const;
          return (
            <Bouncy key={s.id} onPress={() => onSelect(s.id)} accessibilityLabel={s.label} accessibilityState={{ selected: on }}>
              {i > 0 && <View style={[at, { top: 0, height: '50%', backgroundColor: seg(i - 1) }]} />}
              {i < stops.length - 1 && <View style={[at, { top: '50%', bottom: 0, backgroundColor: seg(i) }]} />}
              <Row gap={12} style={{ minHeight: 54, paddingHorizontal: 12 }}>
                <Station stop={s} />
                <Row
                  gap={8}
                  style={{ flex: 1, minHeight: 42, paddingHorizontal: 12, borderRadius: 10, backgroundColor: on ? colors.primarySoft : 'transparent' }}
                >
                  <Text style={{ fontSize: 18, lineHeight: 24 }}>{s.emoji}</Text>
                  <Txt variant="h3" numberOfLines={1} color={on ? colors.primaryInk : colors.text} style={{ flex: 1 }}>
                    {s.label}
                  </Txt>
                  <Txt variant="small" color={on ? colors.primaryInk : colors.textDim}>
                    {s.done}/{s.total}
                  </Txt>
                </Row>
              </Row>
            </Bouncy>
          );
        })}
      </View>
    );
  }

  const W = 104;
  return (
    <View style={{ backgroundColor: colors.surface, borderRadius: 20, overflow: 'hidden' }}>
      <ScrollView
        ref={(r) => {
          scroll.current = r;
        }}
        horizontal
        showsHorizontalScrollIndicator={false}
        // Arabic: the line starts at the right.
        onContentSizeChange={() => flip && scroll.current?.scrollToEnd({ animated: false })}
        contentContainerStyle={{ flexDirection: flip ? 'row-reverse' : 'row', paddingHorizontal: 8, paddingVertical: 14 }}
      >
        {stops.map((s, i) => {
          const on = s.id === selected;
          const before = { position: 'absolute', height: LINE, top: 6 + NODE / 2 - LINE / 2, width: '50%' } as const;
          return (
            <Bouncy
              key={s.id}
              onPress={() => onSelect(s.id)}
              accessibilityLabel={s.label}
              accessibilityState={{ selected: on }}
              style={{ width: W, alignItems: 'center', paddingTop: 6 }}
            >
              {i > 0 && <View style={[before, { [flip ? 'right' : 'left']: 0, backgroundColor: seg(i - 1) }]} />}
              {i < stops.length - 1 && <View style={[before, { [flip ? 'left' : 'right']: 0, backgroundColor: seg(i) }]} />}
              <Station stop={s} />
              <View
                style={{
                  marginTop: 8,
                  borderRadius: 10,
                  paddingHorizontal: 8,
                  paddingVertical: 6,
                  width: W - 8,
                  backgroundColor: on ? colors.primarySoft : 'transparent',
                }}
              >
                <Txt variant="small" center numberOfLines={1} color={on ? colors.primaryInk : colors.text} style={{ fontWeight: '500' }}>
                  {s.label}
                </Txt>
                <Txt variant="tiny" center color={on ? colors.primaryInk : colors.textDim}>
                  {s.done}/{s.total}
                </Txt>
              </View>
            </Bouncy>
          );
        })}
      </ScrollView>
    </View>
  );
}
