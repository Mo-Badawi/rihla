import { router } from 'expo-router';
import { View } from 'react-native';
import { BosphorusPoster } from '@/components/illustrations/BosphorusPoster';
import { LanguagePicker } from '@/components/LanguagePicker';
import { Grid, useLayout, useWide } from '@/components/layout';
import { AppBar, Screen, ThemeToggle } from '@/components/Screen';
import { Button, IconBadge, Row, Txt, type IconName, type ToneName } from '@/components/ui';
import type { StringKey } from '@/i18n/strings';
import { useSettings } from '@/store/settings';

const FEATURES: { icon: IconName; tone: ToneName; t: StringKey; d: StringKey }[] = [
  { icon: 'diamond', tone: 'gem', t: 'feat1t', d: 'feat1d' },
  { icon: 'navigate', tone: 'primary', t: 'feat2t', d: 'feat2d' },
  { icon: 'flash', tone: 'accent', t: 'feat3t', d: 'feat3d' },
];

export default function Welcome() {
  const { t, set, flip } = useSettings();
  const wide = useWide(860);
  const { height } = useLayout();
  const finish = () => {
    set({ onboarded: true });
    router.replace('/journey');
  };

  return (
    <Screen bar={<AppBar right={<ThemeToggle />} />}>
      <View style={{ flexDirection: wide ? (flip ? 'row-reverse' : 'row') : 'column', gap: wide ? 64 : 24, alignItems: wide ? 'center' : 'stretch' }}>
        <View style={[{ borderRadius: wide ? 28 : 20, overflow: 'hidden' }, wide ? { flex: 1.25, height: Math.max(540, height - 130) } : { height: 250 }]}>
          <BosphorusPoster />
        </View>

        <View style={{ flex: wide ? 1 : undefined, gap: 26, maxWidth: wide ? 620 : undefined }}>
          <View style={{ gap: 14 }}>
            <Txt variant="hero" style={wide ? { fontSize: 68, lineHeight: 70, letterSpacing: -2.4 } : { fontSize: 42, lineHeight: 45 }}>
              {t('welcomeTitle')}
            </Txt>
            <Txt dim style={{ fontSize: 18, lineHeight: 28 }}>
              {t('welcomeSub')}
            </Txt>
          </View>

          <View style={{ gap: 12 }}>
            <Button title={t('createAccount')} size="lg" iconEnd="arrow-forward" onPress={() => router.push('/auth/sign-up')} />
            <Row gap={12}>
              <Button title={t('signIn')} kind="ghost" size="lg" style={{ flexGrow: 1, flexBasis: 0 }} onPress={() => router.push('/auth/sign-in')} />
              <Button title={t('skip')} kind="soft" size="lg" style={{ flexGrow: 1, flexBasis: 0 }} onPress={finish} />
            </Row>
            <Txt variant="small" dim>
              {t('skipNote')}
            </Txt>
          </View>

          <LanguagePicker />
        </View>
      </View>

      <Grid min={280} max={3} gap={wide ? 40 : 22} style={{ marginTop: wide ? 28 : 12 }}>
        {FEATURES.map((f) => (
          <Row key={f.t} gap={16} style={{ alignItems: 'flex-start' }}>
            <IconBadge name={f.icon} tone={f.tone} size={52} />
            <View style={{ flex: 1, gap: 3 }}>
              <Txt variant="h2">{t(f.t)}</Txt>
              <Txt dim>{t(f.d)}</Txt>
            </View>
          </Row>
        ))}
      </Grid>
    </Screen>
  );
}
