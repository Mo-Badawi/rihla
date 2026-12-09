import type { ReactNode } from 'react';
import { ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSettings } from '@/store/settings';

/** Scrollable page with safe-area padding and a centered max width (nice on web/tablets). */
export function Screen({
  children,
  header,
  contentStyle,
  edges = ['top'],
}: {
  children: ReactNode;
  header?: ReactNode;
  contentStyle?: StyleProp<ViewStyle>;
  edges?: ('top' | 'bottom')[];
}) {
  const { colors } = useSettings();
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingTop: edges.includes('top') && !header ? insets.top + 12 : 0,
          paddingBottom: (edges.includes('bottom') ? insets.bottom : 0) + 32,
        }}
      >
        {header}
        <View style={[{ width: '100%', maxWidth: 720, alignSelf: 'center', paddingHorizontal: 18, gap: 16 }, contentStyle]}>
          {children}
        </View>
      </ScrollView>
    </View>
  );
}
