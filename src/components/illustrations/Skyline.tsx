import Svg, { Circle, Defs, G, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { useSettings } from '@/store/settings';

/**
 * Istanbul from the water (from the Sarman design system): mosque domes and
 * minarets, Galata Tower, the Bosphorus Bridge, a vapur ferry, seagulls and
 * tulips. Sunset by day, a moonlit night in dark mode.
 */
export function Skyline({ height = 200, rounded = 0 }: { height?: number | `${number}%`; rounded?: number }) {
  const { colors } = useSettings();
  const k = colors.sky;
  return (
    <Svg width="100%" height={height} viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice">
      <Defs>
        <LinearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={k.top} />
          <Stop offset="1" stopColor={k.bottom} />
        </LinearGradient>
        <LinearGradient id="seaG" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor={k.seaTop} />
          <Stop offset="1" stopColor={k.seaBottom} />
        </LinearGradient>
      </Defs>
      <Rect width={600} height={360} rx={rounded} fill="url(#skyG)" />

      {/* sun / moon */}
      <Circle cx={470} cy={86} r={40} fill={k.sun} />
      <Circle cx={486} cy={76} r={34} fill={k.sunCut} />
      <G fill={k.star}>
        <Circle cx={80} cy={50} r={2} />
        <Circle cx={150} cy={90} r={1.6} />
        <Circle cx={260} cy={40} r={2.2} />
        <Circle cx={360} cy={70} r={1.5} />
        <Circle cx={560} cy={150} r={1.8} />
        <Circle cx={40} cy={130} r={1.4} />
      </G>

      {/* the bridge far away */}
      <G stroke={k.far} strokeWidth={3} fill="none" opacity={0.9}>
        <Path d="M330 214 H600" />
        <Path d="M380 214 V150 M540 214 V150" strokeWidth={5} />
        <Path d="M330 200 Q380 150 380 150 Q460 214 540 150 Q560 170 600 190" strokeWidth={2.2} />
        <Path d="M400 214 V170 M420 214 V182 M440 214 V192 M460 214 V196 M480 214 V192 M500 214 V182 M520 214 V170" strokeWidth={1.2} />
      </G>

      {/* old city: a mosque with domes and minarets */}
      <G fill={k.city}>
        <Path d="M40 230 V196 H70 V180 Q70 160 96 150 Q122 160 122 180 V196 H150 V230 Z" />
        <Path d="M86 150 Q96 128 106 150 Z" />
        <Rect x={95} y={118} width={2} height={12} />
        <Path d="M110 196 Q150 150 190 196 Z" />
        <Path d="M150 196 Q200 120 250 196 Z" />
        <Rect x={140} y={196} width={130} height={34} />
        <Path d="M196 132 Q200 120 204 132 Z" />
        <Rect x={128} y={120} width={7} height={110} />
        <Path d="M127 120 L131.5 92 L136 120 Z" />
        <Rect x={126} y={150} width={11} height={4} />
        <Rect x={262} y={112} width={7} height={118} />
        <Path d="M261 112 L265.5 84 L270 112 Z" />
        <Rect x={260} y={146} width={11} height={4} />
        <Rect x={50} y={140} width={6} height={90} />
        <Path d="M49 140 L53 116 L57 140 Z" />
      </G>

      {/* Galata Tower */}
      <Rect x={300} y={128} width={34} height={102} fill={k.tower} />
      <Rect x={296} y={160} width={42} height={6} fill={k.towerDark} />
      <Rect x={306} y={140} width={6} height={12} rx={3} fill={k.window} />
      <Rect x={322} y={140} width={6} height={12} rx={3} fill={k.window} />
      <Rect x={312} y={180} width={10} height={16} rx={5} fill={k.window} />
      <Path d="M294 130 L317 74 L340 130 Z" fill={k.roof} />
      <Rect x={316} y={62} width={2} height={14} fill={k.roof} />

      {/* houses */}
      <Rect x={270} y={196} width={28} height={34} fill="#E88C5A" />
      <Rect x={336} y={190} width={30} height={40} fill="#F2C063" />
      <Rect x={366} y={202} width={24} height={28} fill="#6FB7B4" />
      <Path d="M268 196 L284 184 L300 196 Z" fill="#B34A3A" />
      <Path d="M334 190 L351 176 L368 190 Z" fill="#B34A3A" />
      <G fill={k.window}>
        <Rect x={278} y={204} width={5} height={7} />
        <Rect x={344} y={198} width={5} height={7} />
        <Rect x={354} y={198} width={5} height={7} />
        <Rect x={373} y={210} width={5} height={7} />
      </G>

      {/* the Bosphorus */}
      <Rect x={0} y={228} width={600} height={132} fill="url(#seaG)" />
      <G stroke={k.wave} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.7}>
        <Path d="M40 262 q12 -6 24 0 t24 0" />
        <Path d="M200 290 q12 -6 24 0 t24 0" />
        <Path d="M430 270 q12 -6 24 0 t24 0" />
        <Path d="M520 312 q12 -6 24 0 t24 0" />
      </G>

      {/* vapur ferry */}
      <Path d="M380 262 H500 L488 284 H394 Z" fill="#FFFDF8" stroke="#2A3150" strokeWidth={2.5} strokeLinejoin="round" />
      <Rect x={402} y={246} width={78} height={16} rx={3} fill="#FFFDF8" stroke="#2A3150" strokeWidth={2.5} />
      <Rect x={436} y={230} width={12} height={16} fill="#D6323E" stroke="#2A3150" strokeWidth={2.5} />
      <G fill="#3A7FC1">
        <Rect x={410} y={250} width={9} height={7} rx={2} />
        <Rect x={425} y={250} width={9} height={7} rx={2} />
        <Rect x={452} y={250} width={9} height={7} rx={2} />
        <Rect x={467} y={250} width={9} height={7} rx={2} />
      </G>
      <Path d="M384 276 H496" stroke="#D6323E" strokeWidth={3} />

      {/* seagulls */}
      <G stroke={k.gull} strokeWidth={3} strokeLinecap="round" fill="none">
        <Path d="M200 70 q8 -8 16 0 q8 -8 16 0" />
        <Path d="M250 104 q6 -6 12 0 q6 -6 12 0" />
        <Path d="M410 140 q6 -6 12 0 q6 -6 12 0" />
      </G>

      {/* quay wall and tulips */}
      <Path d="M0 318 H600 V360 H0 Z" fill={k.quay} />
      <Path d="M0 318 H600" stroke={k.quayEdge} strokeWidth={5} />
      {(
        [
          [30, '#D6323E'],
          [62, '#F0A818'],
          [520, '#D64882'],
          [552, '#D6323E'],
          [584, '#F0A818'],
        ] as const
      ).map(([x, c]) => (
        <G key={x} transform={`translate(${x} 318)`}>
          <Path d="M0 0 V-26" stroke="#2F8A4E" strokeWidth={3} />
          <Path d="M0 -12 q-10 -6 -12 -16 q8 4 12 12 z" fill="#2F8A4E" />
          <Path d="M-8 -26 q0 -14 8 -16 q8 2 8 16 q-4 4 -8 4 q-4 0 -8 -4 z" fill={c} />
        </G>
      ))}
    </Svg>
  );
}
