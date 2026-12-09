import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';
import { useSettings } from '@/store/settings';

export default function TabsLayout() {
  const { t, colors } = useSettings();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textDim,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarLabelStyle: { fontWeight: '700' },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen
        name="journey"
        options={{ title: t('tabJourney'), tabBarIcon: ({ color, size }) => <Ionicons name="compass" color={color as string} size={size} /> }}
      />
      <Tabs.Screen
        name="passport"
        options={{ title: t('tabPassport'), tabBarIcon: ({ color, size }) => <Ionicons name="ribbon" color={color as string} size={size} /> }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: t('tabSettings'), tabBarIcon: ({ color, size }) => <Ionicons name="settings-sharp" color={color as string} size={size} /> }}
      />
    </Tabs>
  );
}
