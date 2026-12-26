import { Ionicons } from '@expo/vector-icons';
import { Tabs, type BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, View } from 'react-native';
import { alpha, Row, Txt, type IconName } from '@/components/ui';
import { playSound, vibrate } from '@/services/feedback';
import { useSettings } from '@/store/settings';

const ICONS: Record<string, [IconName, IconName]> = {
  journey: ['compass', 'compass-outline'],
  passport: ['ribbon', 'ribbon-outline'],
  settings: ['settings', 'settings-outline'],
};

/**
 * Bottom bar in the Sarman style: every tab the same size; the active one is
 * a brand-soft tile with a gold underline. The row follows the reading
 * direction, so in Arabic the first tab sits on the right.
 */
function TabBar({ state, descriptors, navigateToTab, insets }: BottomTabBarProps) {
  const s = useSettings();
  const { colors } = s;
  return (
    <View
      style={{
        backgroundColor: alpha(colors.surface, 0.97),
        borderTopWidth: 1,
        borderTopColor: colors.border,
        paddingHorizontal: 8,
        paddingTop: 6,
        paddingBottom: Math.max(6, insets.bottom),
      }}
    >
      <Row gap={4} style={{ width: '100%', maxWidth: 560, alignSelf: 'center' }}>
        {state.routes.map((route, i) => {
          const active = state.index === i;
          const { options } = descriptors[route.key];
          const label = typeof options.title === 'string' ? options.title : route.name;
          const [on, off] = ICONS[route.name] ?? ['ellipse', 'ellipse-outline'];
          const color = active ? colors.primary : colors.textDim;
          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={label}
              onPress={() => {
                if (!active) {
                  playSound('tap', s.sound);
                  vibrate('tap', s.haptics);
                }
                navigateToTab(route.key);
              }}
              style={({ pressed }) => ({
                flex: 1,
                minHeight: 56,
                borderRadius: 14,
                alignItems: 'center',
                justifyContent: 'center',
                gap: 3,
                paddingVertical: 6,
                backgroundColor: active ? colors.primarySoft : pressed ? colors.surfaceAlt : 'transparent',
                borderBottomWidth: 2,
                borderBottomColor: active ? alpha(colors.must, 0.7) : 'transparent',
                transform: [{ scale: pressed ? 0.95 : 1 }],
              })}
            >
              <Ionicons name={active ? on : off} size={22} color={color} />
              <Txt variant="tiny" center color={color} numberOfLines={1} style={{ fontSize: 12, fontWeight: active ? '700' : '600' }}>
                {label}
              </Txt>
            </Pressable>
          );
        })}
      </Row>
    </View>
  );
}

export default function TabsLayout() {
  const { t } = useSettings();
  return (
    <Tabs tabBar={(props) => <TabBar {...props} />} screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="journey" options={{ title: t('tabJourney') }} />
      <Tabs.Screen name="passport" options={{ title: t('tabPassport') }} />
      <Tabs.Screen name="settings" options={{ title: t('tabSettings') }} />
    </Tabs>
  );
}
