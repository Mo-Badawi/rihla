import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { alpha, RIM, useFont, type IconName } from '@/components/ui';
import { useSettings } from '@/store/settings';

function TabIcon({ name, focused, color }: { name: IconName; focused: boolean; color: string }) {
  const { colors, isDark } = useSettings();
  return (
    <View
      style={{
        width: 54,
        height: 32,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: focused ? alpha(colors.primary, isDark ? 0.18 : 0.12) : 'transparent',
        borderWidth: RIM,
        borderColor: focused ? alpha(colors.primary, 0.4) : 'transparent',
      }}
    >
      <Ionicons name={name} size={20} color={color} />
    </View>
  );
}

export default function TabsLayout() {
  const { t, colors } = useSettings();
  const insets = useSafeAreaInsets();
  const font = useFont('800');
  const icon = (on: IconName, off: IconName) =>
    function TabBarIcon({ color, focused }: { color: unknown; focused: boolean }) {
      return <TabIcon name={focused ? on : off} focused={focused} color={color as string} />;
    };
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textDim,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: RIM,
          height: 74 + insets.bottom,
          paddingTop: 8,
          paddingBottom: insets.bottom + 6,
        },
        tabBarLabelStyle: { ...font, fontSize: 11, lineHeight: 16, marginTop: 3 },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="journey" options={{ title: t('tabJourney'), tabBarIcon: icon('compass', 'compass-outline') }} />
      <Tabs.Screen name="passport" options={{ title: t('tabPassport'), tabBarIcon: icon('ribbon', 'ribbon-outline') }} />
      <Tabs.Screen name="settings" options={{ title: t('tabSettings'), tabBarIcon: icon('settings', 'settings-outline') }} />
    </Tabs>
  );
}
