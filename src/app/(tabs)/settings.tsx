import Constants from 'expo-constants';
import { router } from 'expo-router';
import { Alert, Platform, View } from 'react-native';
import { LanguagePicker } from '@/components/LanguagePicker';
import { Screen } from '@/components/Screen';
import { Grid } from '@/components/layout';
import { Button, Card, IconBadge, Illustration, PageHeader, Row, SectionTitle, Segmented, Toggle, Txt, type IconName, type ToneName } from '@/components/ui';
import { CONFIG } from '@/config';
import { useAuth } from '@/store/auth';
import { useProgress } from '@/store/progress';
import { useSettings, type ThemeMode } from '@/store/settings';

function ToggleRow({
  icon,
  label,
  value,
  onChange,
  tone = 'primary',
}: {
  icon: IconName;
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
  tone?: ToneName;
}) {
  return (
    <Row gap={12}>
      <IconBadge name={icon} tone={tone} size={38} />
      <Txt variant="h3" style={{ flex: 1 }}>
        {label}
      </Txt>
      <Toggle value={value} onChange={onChange} accessibilityLabel={label} />
    </Row>
  );
}

export default function Settings() {
  const s = useSettings();
  const { t, colors } = s;
  const { session, signOut } = useAuth();
  const progress = useProgress();

  const confirmReset = () => {
    if (Platform.OS === 'web') {
      if (window.confirm(t('resetConfirm'))) progress.reset();
      return;
    }
    Alert.alert(t('resetProgress'), t('resetConfirm'), [
      { text: t('cancel'), style: 'cancel' },
      { text: t('confirm'), style: 'destructive', onPress: progress.reset },
    ]);
  };

  return (
    <Screen>
      <PageHeader emoji="⚙️" title={t('tabSettings')} />

      <Grid min={380} max={2} gap={22}>
        <View style={{ gap: 14 }}>
          {/* Account */}
          <SectionTitle title={t('account')} />
          <Card style={{ gap: 12 }}>
            {session ? (
              <>
                <Row gap={12}>
                  <View
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 26,
                      backgroundColor: colors.primary,
                      borderBottomWidth: 4,
                      borderBottomColor: colors.primaryInk,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Txt variant="title" color={colors.primaryText} center>
                      {session.user.name[0]?.toUpperCase()}
                    </Txt>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Txt variant="h2">{t('signedInAs', { name: session.user.name })}</Txt>
                    <Txt variant="small" dim>
                      {session.user.email}
                    </Txt>
                  </View>
                </Row>
                <Button title={t('signOut')} kind="ghost" icon="log-out-outline" onPress={signOut} />
              </>
            ) : (
              <>
                <Row gap={12}>
                  <Illustration emoji="🎒" size="md" glaze={2} />
                  <Txt style={{ flex: 1 }} dim>
                    {t('guest')}
                  </Txt>
                </Row>
                <Row gap={10}>
                  <Button title={t('createAccount')} style={{ flex: 1 }} onPress={() => router.push('/auth/sign-up')} />
                  <Button title={t('signIn')} kind="ghost" style={{ flex: 1 }} onPress={() => router.push('/auth/sign-in')} />
                </Row>
              </>
            )}
            {CONFIG.AUTH_PROVIDER === 'local' && (
              <Txt variant="small" dim>
                {t('localModeNote')}
              </Txt>
            )}
          </Card>

          <SectionTitle title={t('language')} />
          <LanguagePicker />
        </View>

        <View style={{ gap: 14 }}>
          <SectionTitle title={t('appearance')} />
          <Segmented<ThemeMode>
            value={s.themeMode}
            onChange={(v) => s.set({ themeMode: v })}
            options={[
              { value: 'system', label: t('system'), icon: 'phone-portrait-outline' },
              { value: 'light', label: t('light'), icon: 'sunny' },
              { value: 'dark', label: t('dark'), icon: 'moon' },
            ]}
          />

          <Card style={{ gap: 16 }}>
            <ToggleRow icon="musical-notes" tone="gem" label={t('soundEffects')} value={s.sound} onChange={(v) => s.set({ sound: v })} />
            {Platform.OS !== 'web' && (
              <ToggleRow icon="phone-portrait" tone="cobalt" label={t('haptics')} value={s.haptics} onChange={(v) => s.set({ haptics: v })} />
            )}
          </Card>

          <Card tone="cobalt" style={{ gap: 8 }}>
            <Row gap={10}>
              <IconBadge name="map" tone="cobalt" size={36} />
              <Txt variant="label" color={colors.cobalt}>
                {t('roadmap')}
              </Txt>
            </Row>
            <Txt>{t('roadmapText')}</Txt>
          </Card>
        </View>
      </Grid>

      <Button
        title={t('resetProgress')}
        kind="danger"
        icon="trash-outline"
        onPress={confirmReset}
        style={{ alignSelf: 'center', width: '100%', maxWidth: 420 }}
      />
      <Txt variant="small" dim center>
        Rihla · {t('version')} {Constants.expoConfig?.version ?? '1.0.0'}
      </Txt>
    </Screen>
  );
}
