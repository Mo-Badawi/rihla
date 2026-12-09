import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LanguagePicker } from '@/components/LanguagePicker';
import { Button, Txt } from '@/components/ui';
import { useSettings } from '@/store/settings';

const ORBIT = ['🕌', '🗼', '⛵', '🏝️', '🌅', '🎨'];

function Globe() {
  const [spin] = useState(() => new Animated.Value(0));
  const [float] = useState(() => new Animated.Value(0));
  useEffect(() => {
    Animated.loop(Animated.timing(spin, { toValue: 1, duration: 24000, easing: Easing.linear, useNativeDriver: true })).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(float, { toValue: 1, duration: 2200, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(float, { toValue: 0, duration: 2200, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    ).start();
  }, [spin, float]);

  const R = 92;
  return (
    <View style={{ width: 240, height: 240, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ rotate: spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) }] }]}>
        {ORBIT.map((e, i) => {
          const a = (i / ORBIT.length) * Math.PI * 2;
          return (
            <Animated.Text
              key={i}
              style={{
                position: 'absolute',
                left: 120 + R * Math.cos(a) - 16,
                top: 120 + R * Math.sin(a) - 16,
                fontSize: 26,
                transform: [{ rotate: spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-360deg'] }) }],
              }}
            >
              {e}
            </Animated.Text>
          );
        })}
      </Animated.View>
      <Animated.Text
        style={{ fontSize: 92, transform: [{ translateY: float.interpolate({ inputRange: [0, 1], outputRange: [-6, 6] }) }] }}
      >
        🌍
      </Animated.Text>
    </View>
  );
}

export default function Welcome() {
  const { t, set } = useSettings();
  const insets = useSafeAreaInsets();
  const finish = () => {
    set({ onboarded: true });
    router.replace('/journey');
  };

  return (
    <LinearGradient colors={['#0B3A47', '#0F4C5C', '#C2571A']} locations={[0, 0.55, 1]} style={{ flex: 1 }}>
      <View
        style={{
          flex: 1,
          width: '100%',
          maxWidth: 520,
          alignSelf: 'center',
          paddingTop: insets.top + 16,
          paddingBottom: insets.bottom + 20,
          paddingHorizontal: 22,
          gap: 18,
          justifyContent: 'space-between',
        }}
      >
        <View style={{ gap: 8 }}>
          <Txt variant="label" color="rgba(255,255,255,0.7)">
            {t('chooseLanguage')}
          </Txt>
          <LanguagePicker onDark />
        </View>

        <View style={{ alignItems: 'center', gap: 10 }}>
          <Globe />
          <Txt center color="#fff" style={{ fontSize: 44, fontWeight: '900', letterSpacing: 1, lineHeight: 54 }}>
            رحلة · Rihla
          </Txt>
          <Txt variant="title" center color="#fff">
            {t('welcomeTitle')}
          </Txt>
          <Txt center color="rgba(255,255,255,0.85)">
            {t('welcomeSub')}
          </Txt>
        </View>

        <View style={{ gap: 10 }}>
          <Button title={t('createAccount')} kind="accent" icon="person-add" onPress={() => router.push('/auth/sign-up')} />
          <Button
            title={t('signIn')}
            kind="secondary"
            icon="log-in-outline"
            color="#fff"
            style={{ backgroundColor: 'rgba(255,255,255,0.16)' }}
            onPress={() => router.push('/auth/sign-in')}
          />
          <Button title={t('skip')} kind="ghost" color="#fff" icon="arrow-forward" onPress={finish} />
          <Txt variant="small" center color="rgba(255,255,255,0.7)">
            {t('skipNote')}
          </Txt>
        </View>
      </View>
    </LinearGradient>
  );
}
