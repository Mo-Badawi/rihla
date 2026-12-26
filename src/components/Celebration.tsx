import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Animated, Dimensions, Easing, Modal, StyleSheet, View } from 'react-native';
import { CITIES } from '@/data/world';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';
import { Barcode, BRAND, Button, Stamp, Ticket, Txt } from './ui';

const CONFETTI_COLORS = [BRAND.ultra, BRAND.orange, BRAND.saffron, '#FFFFFF', BRAND.green];

function makePieces(count: number, width: number) {
  return Array.from({ length: count }, (_, i) => ({
    x: Math.random() * width,
    size: 6 + Math.random() * 8,
    delay: Math.random() * 600,
    duration: 1800 + Math.random() * 1600,
    drift: (Math.random() - 0.5) * 120,
    spin: (Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 540),
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    round: Math.random() > 0.6,
    v: new Animated.Value(0),
  }));
}

function Confetti({ count }: { count: number }) {
  const { width, height } = Dimensions.get('window');
  const [pieces] = useState(() => makePieces(count, width));

  useEffect(() => {
    Animated.parallel(
      pieces.map((p) =>
        Animated.timing(p.v, {
          toValue: 1,
          duration: p.duration,
          delay: p.delay,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ),
    ).start();
  }, [pieces]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {pieces.map((p, i) => (
        <Animated.View
          key={i}
          style={{
            position: 'absolute',
            left: p.x,
            top: -20,
            width: p.size,
            height: p.round ? p.size : p.size * 1.5,
            borderRadius: p.round ? p.size : 2,
            backgroundColor: p.color,
            opacity: p.v.interpolate({ inputRange: [0, 0.85, 1], outputRange: [1, 1, 0] }),
            transform: [
              { translateY: p.v.interpolate({ inputRange: [0, 1], outputRange: [0, height + 40] }) },
              { translateX: p.v.interpolate({ inputRange: [0, 1], outputRange: [0, p.drift] }) },
              { rotate: p.v.interpolate({ inputRange: [0, 1], outputRange: ['0deg', `${p.spin}deg`] }) },
            ],
          }}
        />
      ))}
    </View>
  );
}

export function CelebrationOverlay() {
  const { celebration, dismissCelebration } = useProgress();
  const { t, l, colors } = useSettings();
  const [pop] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!celebration) return;
    pop.setValue(0);
    Animated.spring(pop, { toValue: 1, useNativeDriver: true, friction: 5, tension: 70 }).start();
  }, [celebration, pop]);

  if (!celebration) return null;
  const city = CITIES[celebration.cityId];
  const isCity = celebration.kind === 'city';
  const district = !isCity ? city.districts.find((d) => d.id === celebration.districtId) : undefined;

  return (
    <Modal transparent animationType="fade" visible onRequestClose={dismissCelebration}>
      <View style={[styles.backdrop, { backgroundColor: colors.overlay }]}>
        <Confetti count={isCity ? 140 : 60} />
        <Animated.View style={[styles.card, { transform: [{ scale: pop.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] }) }], opacity: pop }]}>
          <Ticket
            r={14}
            notch={colors.dark ? '#050820' : '#646B86'}
            main={
              <View style={{ padding: 28, gap: 14, alignItems: 'center' }}>
                <View style={{ transform: [{ rotate: '-6deg' }] }}>
                  <Stamp emoji={(isCity ? city.emoji : district?.emoji) ?? '🏆'} size="xl" tone={isCity ? 'must' : 'primary'} />
                </View>
                <Txt variant="title" center>
                  {isCity ? t('cityDoneTitle', { city: l(city.name) }) : t('districtDone', { district: l(district!.name) })}
                </Txt>
                {isCity && (
                  <Txt dim center>
                    {t('cityDoneSub')}
                  </Txt>
                )}
              </View>
            }
            stub={
              <View style={{ padding: 24, gap: 18, alignItems: 'center' }}>
                <Button
                  title={isCity ? t('nextAdventure') : t('awesome')}
                  kind={isCity ? 'accent' : 'primary'}
                  size="lg"
                  style={{ alignSelf: 'stretch' }}
                  onPress={() => {
                    dismissCelebration();
                    if (isCity) router.navigate('/passport');
                  }}
                />
                <Barcode seed={city.id + celebration.kind} height={30} />
              </View>
            }
          />
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  card: { width: '100%', maxWidth: 380 },
});
