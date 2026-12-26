import { Tabs, type BottomTabBarProps } from 'expo-router/js-tabs';
import { View } from 'react-native';
import { useLayout } from '@/components/layout';
import { AppBar, InTabs, NAV, NavLinks, ThemeToggle } from '@/components/Screen';
import { Bouncy, BRAND, Icon, Row, Txt } from '@/components/ui';
import { useSettings } from '@/store/settings';

/** Phones and tablets: a dark dock floating over the page. Follows the reading direction. */
function Dock({ state, navigateToTab, insets }: BottomTabBarProps) {
  const { t, colors } = useSettings();
  return (
    <View
      pointerEvents="box-none"
      style={{ position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 16, paddingBottom: Math.max(14, insets.bottom), alignItems: 'center' }}
    >
      <Row gap={4} style={{ width: '100%', maxWidth: 460, backgroundColor: colors.dark ? '#2A3772' : BRAND.ink, borderRadius: 37, padding: 7, borderWidth: 3, borderColor: colors.bg }}>
        {state.routes.map((route, i) => {
          const nav = NAV.find((n) => n.name === route.name)!;
          const on = state.index === i;
          const fg = on ? BRAND.ink : '#FFFFFF';
          return (
            <Bouncy
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              accessibilityLabel={t(nav.label)}
              onPress={() => navigateToTab(route.key)}
              style={{
                flexGrow: 1,
                flexBasis: 0,
                minHeight: 52,
                justifyContent: 'center',
                borderRadius: 26,
                backgroundColor: on ? BRAND.saffron : 'transparent',
              }}
            >
              <Row gap={7} style={{ justifyContent: 'center' }}>
                <Icon name={nav.icon[on ? 0 : 1]} size={20} color={fg} />
                <Txt variant="label" color={fg} numberOfLines={1}>
                  {t(nav.label)}
                </Txt>
              </Row>
            </Bouncy>
          );
        })}
      </Row>
    </View>
  );
}

/** PC: the tabs are links in the top bar, so pages keep the full width. */
function TopNav({ state, navigateToTab }: BottomTabBarProps) {
  return (
    <AppBar
      links={<NavLinks active={state.routes[state.index].name} onPress={(name) => navigateToTab(state.routes.find((r) => r.name === name)!.key)} />}
      right={<ThemeToggle />}
    />
  );
}

export default function TabsLayout() {
  const { t } = useSettings();
  const { lg } = useLayout();
  return (
    <InTabs.Provider value>
      <Tabs
        tabBar={(props) => (lg ? <TopNav {...props} /> : <Dock {...props} />)}
        screenOptions={{ headerShown: false, tabBarPosition: lg ? 'top' : 'bottom' }}
      >
        {NAV.map((n) => (
          <Tabs.Screen key={n.name} name={n.name} options={{ title: t(n.label) }} />
        ))}
      </Tabs>
    </InTabs.Provider>
  );
}
