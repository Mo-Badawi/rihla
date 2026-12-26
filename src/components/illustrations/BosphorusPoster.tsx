import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path } from 'react-native-svg';
import { BRAND } from '@/theme/colors';

const EUROPE =
  'M-300 70 C-120 40 60 96 190 60 C270 38 340 70 420 52 C436 86 404 112 410 146 C416 178 372 196 366 232 C362 258 330 276 318 296 C290 286 262 252 226 238 C196 226 176 206 156 176 C150 204 176 236 206 256 C240 280 284 304 312 326 C330 344 318 366 290 370 C240 378 214 402 160 398 C90 394 30 430 -300 420 Z';
const ASIA =
  'M500 44 C600 74 700 30 820 56 C940 80 1000 60 1140 70 L1140 440 C1000 470 900 452 800 486 C720 508 660 470 590 456 C540 446 486 430 452 400 C426 376 398 366 388 342 C380 320 402 300 420 276 C440 250 434 226 460 204 C486 180 470 146 488 120 C500 98 490 70 500 44 Z';
const ROUTE = 'M262 340 C290 318 322 300 330 262 C338 226 384 214 392 176 C430 190 452 230 440 292 C432 330 470 350 498 384 C520 414 520 440 540 488';

/**
 * Rihla's own illustration: the Bosphorus from above, as a travel poster.
 * Europe in saffron, Asia in orange, and a journey stitched between them.
 * Fills its parent.
 */
export function BosphorusPoster({ water = '#1A2BC4' }: { water?: string }) {
  const land = { fill: 'none', stroke: BRAND.ink, strokeOpacity: 0.14, strokeWidth: 3 };
  return (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: water, overflow: 'hidden' }]}>
      <Svg width="100%" height="100%" viewBox="60 20 660 520" preserveAspectRatio="xMidYMid slice">
        {/* Ripples along the shores */}
        <Path d={EUROPE} fill="none" stroke="#FFFFFF" strokeOpacity={0.1} strokeWidth={44} />
        <Path d={ASIA} fill="none" stroke="#FFFFFF" strokeOpacity={0.1} strokeWidth={44} />
        <Path d={EUROPE} fill={BRAND.saffron} />
        <Path d={ASIA} fill={BRAND.orange} />

        {/* Hills */}
        <Path d="M20 150 C70 110 140 120 150 150 C160 186 90 210 50 196 C20 186 0 170 20 150 Z" {...land} />
        <Path d="M46 158 C76 134 120 138 126 156 C130 176 88 188 64 182 C46 178 34 168 46 158 Z" {...land} />
        <Path d="M250 110 C290 84 360 92 356 128 C352 166 296 196 262 176 C234 160 226 126 250 110 Z" {...land} />
        <Path d="M276 122 C300 108 334 112 330 132 C326 152 296 164 278 154 C264 146 262 130 276 122 Z" {...land} />
        <Path d="M560 150 C620 100 730 120 740 180 C748 236 650 270 590 246 C540 226 526 180 560 150 Z" {...land} />
        <Path d="M588 164 C630 130 700 144 706 184 C710 220 648 238 608 222 C574 208 564 184 588 164 Z" {...land} />
        <Path d="M618 176 C642 158 676 166 678 186 C680 204 648 212 628 204 C610 196 606 184 618 176 Z" {...land} />

        {/* Groves */}
        <G fill={BRAND.green}>
          <Path d="M330 78 C362 70 392 76 390 96 C388 116 356 122 338 112 C322 104 316 84 330 78 Z" />
          <Path d="M524 96 C552 84 590 92 586 112 C582 130 544 134 528 122 C516 114 512 102 524 96 Z" />
          <Path d="M96 270 C126 256 170 270 164 294 C158 316 116 318 98 304 C84 294 82 278 96 270 Z" />
          <Path d="M610 330 C650 312 700 330 690 360 C680 386 628 384 608 366 C594 354 594 338 610 330 Z" />
        </G>

        {/* The three bridges */}
        <G stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round">
          <Path d="M404 94 L500 88" />
          <Path d="M392 184 L474 180" />
          <Path d="M352 254 L434 258" />
        </G>

        {/* Princes' Islands */}
        <G fill={BRAND.saffron}>
          <Ellipse cx={500} cy={492} rx={13} ry={9} />
          <Ellipse cx={540} cy={502} rx={20} ry={13} />
          <Ellipse cx={584} cy={504} rx={15} ry={10} />
        </G>

        {/* Ferries and their wakes */}
        <G>
          <Path d="M330 436 C300 446 276 440 246 452" stroke="#FFFFFF" strokeOpacity={0.45} strokeWidth={3} fill="none" strokeLinecap="round" />
          <Path d="M330 430 h30 l-6 12 h-20 Z" fill="#FFFFFF" />
          <Path d="M444 60 C446 40 440 30 446 10" stroke="#FFFFFF" strokeOpacity={0.45} strokeWidth={3} fill="none" strokeLinecap="round" />
          <Path d="M430 64 h28 l-6 11 h-17 Z" fill="#FFFFFF" />
        </G>

        {/* The journey */}
        <Path d={ROUTE} fill="none" stroke={BRAND.ink} strokeWidth={6} strokeDasharray="1 13" strokeLinecap="round" />
        {(
          [
            [330, 262],
            [392, 176],
            [440, 292],
            [498, 384],
          ] as const
        ).map(([x, y]) => (
          <Circle key={x} cx={x} cy={y} r={9} fill="#FFFFFF" stroke={BRAND.ink} strokeWidth={5} />
        ))}
        {/* You are here */}
        <Path d="M262 344 C240 312 234 302 234 288 A28 28 0 0 1 290 288 C290 302 284 312 262 344 Z" fill={BRAND.ultra} stroke="#FFFFFF" strokeWidth={5} />
        <Circle cx={262} cy={288} r={9} fill="#FFFFFF" />
      </Svg>
    </View>
  );
}
