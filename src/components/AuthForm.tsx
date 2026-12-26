import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';
import { CONFIG } from '@/config';
import { AuthError } from '@/services/auth';
import { useAuth } from '@/store/auth';
import { useSettings } from '@/store/settings';
import type { StringKey } from '@/i18n/strings';
import { AppBar, Screen } from './Screen';
import { Airmail, Bouncy, Button, Card, Field, Icon, IconButton, Row, Stamp, Txt } from './ui';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ERR: Record<AuthError['code'], StringKey> = {
  invalid_credentials: 'errInvalidCredentials',
  email_taken: 'errEmailTaken',
  weak_password: 'errWeakPassword',
  too_many_requests: 'errTooMany',
  network: 'errNetwork',
  unknown: 'errUnknown',
};

export function AuthForm({ mode }: { mode: 'signIn' | 'signUp' }) {
  const { t, colors, set, onboarded, lang } = useSettings();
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
    setErrors({});
    setInfo('');
    try {
      await auth.requestPasswordReset(email, lang);
    } catch (err) {
      const code = err instanceof AuthError ? err.code : 'unknown';
      // An unknown address gets the same answer as a known one, so nobody can test who has an account.
      if (code !== 'invalid_credentials') {
        setErrors({ form: t(ERR[code]) });
        return;
      }
    }
    setInfo(t('resetSent'));
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen
        bar={
          <AppBar
            right={
              <IconButton name="close" size={40} accessibilityLabel="close" onPress={() => (router.canGoBack() ? router.back() : router.replace('/welcome'))} />
            }
          />
        }
        contentStyle={{ maxWidth: 480, gap: 18 }}
      >
        <View style={{ alignItems: 'center', gap: 10 }}>
          <Stamp emoji={isUp ? '🧳' : '👋'} size="lg" tone={isUp ? 'accent' : 'primary'} />
          <Txt variant="display" center>
            {t(isUp ? 'signUpTitle' : 'signInTitle')}
          </Txt>
          <Txt dim center>
            {t(isUp ? 'signUpSub' : 'signInSub')}
          </Txt>
        </View>

        <Card style={{ gap: 16, padding: 24, paddingTop: 34, overflow: 'hidden' }}>
          <View style={{ position: 'absolute', top: 0, left: 0, right: 0 }}>
            <Airmail />
          </View>
          {isUp && <Field label={t('name')} value={name} onChangeText={setName} error={errors.name} icon="person-outline" autoComplete="name" />}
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
                  <Txt variant="small" color={colors.primary} style={{ fontWeight: '600' }}>
                    {t('forgotPassword')}
                  </Txt>
                </Bouncy>
              )}
            </Row>
          </View>

          {!!errors.form && (
            <Card tone="danger" style={{ padding: 12 }}>
              <Txt variant="small" color={colors.danger}>
                {errors.form}
              </Txt>
            </Card>
          )}
          {!!info && (
            <Card tone="success" style={{ padding: 12 }}>
              <Txt variant="small" color={colors.success}>
                {info}
              </Txt>
            </Card>
          )}

          <Button title={t(isUp ? 'createAccount' : 'signIn')} size="lg" iconEnd="arrow-forward" onPress={submit} loading={loading} />

          <Row gap={6} style={{ justifyContent: 'center' }}>
            <Txt dim variant="small">
              {t(isUp ? 'haveAccount' : 'noAccount')}
            </Txt>
            <Bouncy onPress={() => router.replace(isUp ? '/auth/sign-in' : '/auth/sign-up')}>
              <Txt variant="small" color={colors.primary} style={{ fontWeight: '600' }}>
                {t(isUp ? 'signIn' : 'createAccount')}
              </Txt>
            </Bouncy>
          </Row>
        </Card>

        {!onboarded && <Button title={t('continueGuest')} kind="ghost" icon="walk-outline" onPress={done} />}

        {!CONFIG.CLOUD && (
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
