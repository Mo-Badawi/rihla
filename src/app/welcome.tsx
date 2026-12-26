import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Animated, Easing, View } from 'react-native';
import { Skyline } from '@/components/illustrations/Skyline';
import { Grid, useWide } from '@/components/layout';
import { LanguagePicker } from '@/components/LanguagePicker';
import { AppBar, Screen, ThemeToggle } from '@/components/Screen';
import { alpha, Button, Card, IconBadge, Row, Txt, type IconName, type ToneName } from '@/components/ui';
import type { StringKey } from '@/i18n/strings';
import { useSettings } from '@/store/settings';

/** The skyline card bobs gently, like a boat on the Bosphorus. */
function Hero({ tall }: { tall?: boolean }) {
  const { colors } = useSettings();
  const [bob] = useState(() => new Animated.Value(0));
  useEffect(() => {
    const a = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, { toValue: 1, duration: 2400, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(bob, { toValue: 0, duration: 2400, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    a.start();
    return () => a.stop();
  }, [bob]);
  return (
    <Animated.View style={{ transform: [{ translateY: bob.interpolate({ inputRange: [0, 1], outputRange: [0, -5] }) }] }}>
      <View
        style={{
          borderRadius: 32,
          borderWidth: 2,
          borderColor: colors.border,
          borderBottomWidth: 6,
          borderBottomColor: colors.borderStrong,
          overflow: 'hidden',
        }}
      >
        <Skyline height={tall ? 400 : 210} />
      </View>
    </Animated.View>
  );
}

const FEATURES: { icon: IconName; tone: ToneName; t: StringKey; d: StringKey }[] = [
  { icon: 'diamond', tone: 'gem', t: 'feat1t', d: 'feat1d' },
  { icon: 'navigate', tone: 'primary', t: 'feat2t', d: 'feat2d' },
  { icon: 'flash', tone: 'accent', t: 'feat3t', d: 'feat3d' },
];

export default function Welcome() {
  const { t, set, colors } = useSettings();
  const wide = useWide(860);
  const finish = () => {
    set({ onboarded: true });
    router.replace('/journey');
  };

  return (
    <Screen bar={<AppBar right={<ThemeToggle />} />} contentStyle={{ maxWidth: 1120 }}>
      <Grid min={420} max={2} gap={wide ? 36 : 18} style={{ alignItems: 'center' }}>
        <Hero tall={wide} />

        <View style={{ gap: 18 }}>
          <View style={{ alignItems: wide ? 'flex-start' : 'center', gap: 12, paddingTop: 4 }}>
            <View
              style={{
                borderWidth: 2,
                borderColor: alpha(colors.primary, 0.3),
                borderRadius: 999,
                paddingHorizontal: 12,
                paddingVertical: 4,
                backgroundColor: colors.surface,
              }}
            >
              <Txt variant="small" color={colors.primary} style={{ fontWeight: '700' }}>
                🧭 {t('welcomeEyebrow')}
              </Txt>
            </View>
            <Txt variant={wide ? 'hero' : 'display'} center={!wide} style={wide ? { fontSize: 46, lineHeight: 54 } : { fontSize: 32, lineHeight: 38 }}>
              {t('welcomeTitle')}
            </Txt>
            <Txt center={!wide} dim style={{ fontSize: 17, lineHeight: 26 }}>
              {t('welcomeSub')}
            </Txt>
          </View>

          <View style={{ gap: 12 }}>
            <Button title={t('createAccount')} kind="primary" size="lg" iconEnd="arrow-forward" onPress={() => router.push('/auth/sign-up')} />
            <Button title={t('signIn')} kind="ghost" size="lg" icon="log-in-outline" onPress={() => router.push('/auth/sign-in')} />
            <Button title={t('skip')} kind="link" iconEnd="arrow-forward" onPress={finish} />
            <Txt variant="small" center dim>
              {t('skipNote')}
            </Txt>
          </View>

          <View style={{ gap: 8 }}>
            <Txt variant="label" dim>
              {t('chooseLanguage')}
            </Txt>
            <LanguagePicker />
          </View>
        </View>
      </Grid>

      <Grid min={260} max={3} gap={12}>
        {FEATURES.map((f) => (
          <Card key={f.t} style={{ padding: 16, flexGrow: 1 }}>
            <Row gap={14} style={{ alignItems: 'flex-start' }}>
              <IconBadge name={f.icon} tone={f.tone} size={48} square />
              <View style={{ flex: 1, gap: 2 }}>
                <Txt variant="h3">{t(f.t)}</Txt>
                <Txt variant="small" dim style={{ fontSize: 14, lineHeight: 20 }}>
                  {t(f.d)}
                </Txt>
              </View>
            </Row>
          </Card>
        ))}
      </Grid>
    </Screen>
  );
}
