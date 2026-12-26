import { View } from 'react-native';
import { LANGUAGES } from '@/i18n/strings';
import { useSettings } from '@/store/settings';
import { Bouncy, Row, Txt } from './ui';

export function LanguagePicker({ onDark }: { onDark?: boolean }) {
  const { lang, set, colors } = useSettings();
  return (
    <Row gap={8}>
      {LANGUAGES.map((L) => {
        const active = L.code === lang;
        const fg = onDark ? '#fff' : active ? colors.primary : colors.text;
        return (
          <Bouncy
            key={L.code}
            onPress={() => set({ lang: L.code })}
            style={{
              flex: 1,
              paddingVertical: 10,
              borderRadius: 16,
              borderWidth: 2,
              borderBottomWidth: active ? 4 : 2,
              alignItems: 'center',
              gap: 2,
              borderColor: active ? (onDark ? '#fff' : colors.primary) : onDark ? 'rgba(255,255,255,0.3)' : colors.border,
              backgroundColor: active ? (onDark ? 'rgba(255,255,255,0.22)' : colors.primarySoft) : onDark ? 'transparent' : colors.surface,
            }}
          >
            <View>
              <Txt center variant="h3" color={fg}>
                {L.badge}
              </Txt>
              <Txt center variant="small" color={fg} style={{ opacity: 0.85 }}>
                {L.label}
              </Txt>
            </View>
          </Bouncy>
        );
      })}
    </Row>
  );
}
