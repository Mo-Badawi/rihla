import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { CelebrationOverlay } from '@/components/Celebration';
import { preloadSounds } from '@/services/feedback';
import { AuthProvider, useAuth } from '@/store/auth';
import { ProgressProvider, useProgress } from '@/store/progress';
import { SettingsProvider, useSettings } from '@/store/settings';
import { FONT_FILES } from '@/theme/fonts';

function Shell() {
  const settings = useSettings();
  const auth = useAuth();
  const progress = useProgress();
  const { colors, isDark } = settings;
  // Wait for the fonts (or give up on an error and use system fonts).
  const [fontsLoaded, fontError] = useFonts(FONT_FILES);

  useEffect(() => {
    preloadSounds();
  }, []);

  if (!settings.ready || !auth.ready || !progress.ready || (!fontsLoaded && !fontError)) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.bg }}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  const base = isDark ? DarkTheme : DefaultTheme;
  return (
    <ThemeProvider
      value={{
        ...base,
        colors: { ...base.colors, background: colors.bg, card: colors.surface, text: colors.text, primary: colors.primary, border: colors.border },
      }}
    >
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
        <Stack.Screen name="auth/sign-in" options={{ presentation: 'modal' }} />
        <Stack.Screen name="auth/sign-up" options={{ presentation: 'modal' }} />
      </Stack>
      <CelebrationOverlay />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <ProgressProvider>
          <Shell />
        </ProgressProvider>
      </AuthProvider>
    </SettingsProvider>
  );
}
