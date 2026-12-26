import { View } from 'react-native';
import { LANGUAGES } from '@/i18n/strings';
import { useSettings } from '@/store/settings';
import { alpha, Press3D, Row, Txt } from './ui';

/** Three pressable tiles (Sarman's `.tile3d`), the active one tinted brand-soft. */
export function LanguagePicker({ onDark }: { onDark?: boolean }) {
  const { lang, set, colors } = useSettings();
  return (
    <Row gap={8}>
      {LANGUAGES.map((L) => {
        const active = L.code === lang;
        const fg = onDark ? '#fff' : active ? colors.primary : colors.text;
        const face = onDark ? (active ? 'rgba(255,255,255,0.24)' : 'rgba(255,255,255,0.08)') : active ? colors.primarySoft : colors.surface;
        const edge = onDark ? 'rgba(0,0,0,0.25)' : active ? alpha(colors.primary, 0.45) : colors.borderStrong;
        const border = onDark ? (active ? '#FFFFFF' : 'rgba(255,255,255,0.3)') : active ? colors.primary : colors.border;
        return (
          <View key={L.code} style={{ flex: 1 }}>
            <Press3D
              onPress={() => set({ lang: L.code })}
              face={face}
              edge={edge}
              border={border}
              radius={18}
              accessibilityLabel={L.label}
              accessibilityState={{ selected: active }}
              faceStyle={{ paddingVertical: 10, alignItems: 'center', gap: 1 }}
            >
              <Txt center variant="h3" color={fg} style={{ fontSize: 17, fontWeight: '800' }}>
                {L.badge}
              </Txt>
              <Txt center variant="small" color={fg} style={{ opacity: 0.85, fontWeight: '600' }}>
                {L.label}
              </Txt>
            </Press3D>
          </View>
        );
      })}
    </Row>
  );
}
