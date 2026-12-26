import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { CONFIG } from '@/config';
import { AuthError } from '@/services/auth';
import { useAuth } from '@/store/auth';
import { useSettings } from '@/store/settings';
import type { StringKey } from '@/i18n/strings';
import { AppBar, Screen } from './Screen';
import { Bouncy, Button, Card, Field, Icon, IconButton, Illustration, Row, Txt } from './ui';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ERR: Record<AuthError['code'], StringKey> = {
  invalid_credentials: 'errInvalidCredentials',
  email_taken: 'errEmailTaken',
  network: 'errNetwork',
  unknown: 'errUnknown',
};

export function AuthForm({ mode }: { mode: 'signIn' | 'signUp' }) {
  const { t, colors, set, onboarded } = useSettings();
  const auth = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<'name' | 'email' | 'password' | 'form', string>>>({});
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);
  const isUp = mode === 'signUp';

  const done = () => {
    const wasOnboarded = onboarded;
    set({ onboarded: true });
    if (wasOnboarded && router.canGoBack()) router.back();
    else {
      // Leave nothing (welcome, auth) behind in the history.
      if (router.canDismiss()) router.dismissAll();
      router.replace('/journey');
    }
  };

  const submit = async () => {
    const e: typeof errors = {};
    if (isUp && !name.trim()) e.name = t('errRequired');
    if (!email.trim()) e.email = t('errRequired');
    else if (!EMAIL_RE.test(email.trim())) e.email = t('errEmail');
    if (!password) e.password = t('errRequired');
    else if (isUp && password.length < 6) e.password = t('errPassword');
    setErrors(e);
    setInfo('');
    if (Object.keys(e).length) return;
    setLoading(true);
    try {
      if (isUp) await auth.signUp(name, email, password);
      else await auth.signIn(email, password);
      done();
    } catch (err) {
      setErrors({ form: t(err instanceof AuthError ? ERR[err.code] : 'errUnknown') });
    } finally {
      setLoading(false);
    }
  };

  const forgot = async () => {
    if (!EMAIL_RE.test(email.trim())) {
      setErrors({ email: t('enterEmailFirst') });
      return;
    }
    await auth.requestPasswordReset(email).catch(() => {});
    setErrors({});
    setInfo(t('resetSent'));
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen
        bar={<AppBar right={<IconButton name="close" size={40} accessibilityLabel="close" onPress={() => (router.canGoBack() ? router.back() : router.replace('/welcome'))} />} />}
        contentStyle={{ maxWidth: 480, gap: 18 }}
      >
        <View style={{ alignItems: 'center', gap: 10 }}>
          <Illustration emoji={isUp ? '🧳' : '👋'} size="lg" glaze={isUp ? 2 : 0} />
          <Txt variant="display" center>{t(isUp ? 'signUpTitle' : 'signInTitle')}</Txt>
          <Txt dim center>{t(isUp ? 'signUpSub' : 'signInSub')}</Txt>
        </View>

        <Card style={{ gap: 14, padding: 18 }}>
          {isUp && (
            <Field label={t('name')} value={name} onChangeText={setName} error={errors.name} icon="person-outline" autoComplete="name" />
          )}
          <Field
            label={t('email')}
            value={email}
            onChangeText={setEmail}
            error={errors.email}
            icon="mail-outline"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <View>
            <Field
              label={t('password')}
              value={password}
              onChangeText={setPassword}
              error={errors.password}
              icon="lock-closed-outline"
              secure={!show}
              autoCapitalize="none"
              autoComplete={isUp ? 'new-password' : 'current-password'}
              onSubmitEditing={submit}
            />
            <Row style={{ justifyContent: 'space-between', marginTop: 6 }}>
              <Bouncy onPress={() => setShow((s) => !s)} sound={false}>
                <Row gap={4}>
                  <Icon name={show ? 'eye-off-outline' : 'eye-outline'} size={16} color={colors.textDim} />
                </Row>
              </Bouncy>
              {!isUp && (
                <Bouncy onPress={forgot}>
                  <Txt variant="small" color={colors.primary} style={{ fontWeight: '700' }}>
                    {t('forgotPassword')}
                  </Txt>
                </Bouncy>
              )}
            </Row>
          </View>

          {!!errors.form && (
            <Card flat style={{ borderColor: colors.danger, backgroundColor: colors.dangerBg, padding: 12 }}>
              <Txt variant="small" color={colors.danger}>{errors.form}</Txt>
            </Card>
          )}
          {!!info && (
            <Card flat tone="success" style={{ padding: 12 }}>
              <Txt variant="small" color={colors.success}>{info}</Txt>
            </Card>
          )}

          <Button title={t(isUp ? 'createAccount' : 'signIn')} size="lg" iconEnd="arrow-forward" onPress={submit} loading={loading} />

          <Row gap={6} style={{ justifyContent: 'center' }}>
            <Txt dim variant="small">{t(isUp ? 'haveAccount' : 'noAccount')}</Txt>
            <Bouncy onPress={() => router.replace(isUp ? '/auth/sign-in' : '/auth/sign-up')}>
              <Txt variant="small" color={colors.primary} style={{ fontWeight: '800' }}>
                {t(isUp ? 'signIn' : 'createAccount')}
              </Txt>
            </Bouncy>
          </Row>

        </Card>

        {!onboarded && <Button title={t('continueGuest')} kind="ghost" icon="walk-outline" onPress={done} />}

        {CONFIG.AUTH_PROVIDER === 'local' && (
          <Row gap={8} style={{ opacity: 0.8 }}>
            <Icon name="information-circle-outline" size={16} color={colors.textDim} />
            <Txt variant="small" dim style={{ flex: 1 }}>
              {t('localModeNote')}
            </Txt>
          </Row>
        )}
      </Screen>
    </KeyboardAvoidingView>
  );
}
