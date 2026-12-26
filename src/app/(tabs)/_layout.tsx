import { Ionicons } from '@expo/vector-icons';
import { Tabs, type BottomTabBarProps } from 'expo-router/js-tabs';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SIDEBAR, useLayout } from '@/components/layout';
import { Logo, SidebarShown } from '@/components/Screen';
import { alpha, Bouncy, Illustration, ProgressBar, Row, TileBand, Txt, type IconName } from '@/components/ui';
import { CITIES } from '@/data/world';
import { useProgress } from '@/store/progress';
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

/**
 * PC / big tablet: the tabs become a sidebar on the reading-start side, with
 * the logo, the navigation and the current city's progress.
 */
function SideBar({ state, descriptors, navigateToTab }: BottomTabBarProps) {
  const s = useSettings();
  const { colors, l } = s;
  const insets = useSafeAreaInsets();
  const progress = useProgress();
  const city = CITIES[progress.currentCityId ?? 'istanbul'];
  const stats = progress.cityStats(city);
  return (
    <View
      style={{
        width: SIDEBAR,
        backgroundColor: alpha(colors.surface, 0.97),
        borderColor: colors.border,
        [s.flip ? 'borderLeftWidth' : 'borderRightWidth']: 1,
        paddingTop: insets.top,
        paddingBottom: Math.max(16, insets.bottom),
      }}
    >
      <TileBand />
      <View style={{ paddingHorizontal: 18, paddingTop: 18, paddingBottom: 22 }}>
        <Logo />
      </View>
      <View style={{ paddingHorizontal: 12, gap: 6 }}>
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
              style={({ pressed, hovered }: { pressed: boolean; hovered?: boolean }) => ({
                minHeight: 52,
                borderRadius: 16,
                paddingHorizontal: 14,
                justifyContent: 'center',
                backgroundColor: active ? colors.primarySoft : pressed || hovered ? colors.surfaceAlt : 'transparent',
                borderBottomWidth: 2,
                borderBottomColor: active ? alpha(colors.must, 0.7) : 'transparent',
                transform: [{ scale: pressed ? 0.97 : 1 }],
              })}
            >
              <Row gap={12}>
                <Ionicons name={active ? on : off} size={22} color={color} />
                <Txt variant="h3" color={active ? colors.primary : colors.text} style={{ fontWeight: active ? '800' : '600' }}>
                  {label}
                </Txt>
              </Row>
            </Pressable>
          );
        })}
      </View>
      <View style={{ flex: 1 }} />
      <View style={{ paddingHorizontal: 14 }}>
        <Bouncy onPress={() => router.push(`/city/${city.id}`)} accessibilityLabel={l(city.name)}>
          <View
            style={{
              backgroundColor: colors.bg,
              borderWidth: 2,
              borderColor: colors.border,
              borderBottomWidth: 4,
              borderRadius: 22,
              padding: 14,
              gap: 10,
            }}
          >
            <Row gap={10}>
              <Illustration emoji={city.emoji} size="sm" />
              <View style={{ flex: 1 }}>
                <Txt variant="h3" numberOfLines={1}>
                  {l(city.name)}
                </Txt>
                <Txt variant="small" dim>
                  {stats.done}/{stats.total} · {Math.round(stats.pct * 100)}%
                </Txt>
              </View>
            </Row>
            <ProgressBar pct={stats.pct} height={10} />
          </View>
        </Bouncy>
      </View>
    </View>
  );
}

export default function TabsLayout() {
  const { t, flip } = useSettings();
  const { sidebar } = useLayout();
  return (
    <SidebarShown.Provider value={sidebar}>
      <Tabs
        tabBar={(props) => (sidebar ? <SideBar {...props} /> : <TabBar {...props} />)}
        screenOptions={{
          headerShown: false,
          tabBarPosition: sidebar ? (flip ? 'right' : 'left') : 'bottom',
        }}
      >
        <Tabs.Screen name="journey" options={{ title: t('tabJourney') }} />
        <Tabs.Screen name="passport" options={{ title: t('tabPassport') }} />
        <Tabs.Screen name="settings" options={{ title: t('tabSettings') }} />
      </Tabs>
    </SidebarShown.Provider>
  );
}
