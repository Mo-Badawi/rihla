import { LANGUAGES } from '@/i18n/strings';
import { useSettings } from '@/store/settings';
import { Bouncy, Row, Txt } from './ui';

/** The three languages, each written in its own script. */
export function LanguagePicker() {
  const { lang, set, colors } = useSettings();
  return (
    <Row gap={8}>
      {LANGUAGES.map((L) => {
        const active = L.code === lang;
        return (
          <Bouncy
            key={L.code}
            onPress={() => set({ lang: L.code })}
            accessibilityLabel={L.label}
            accessibilityState={{ selected: active }}
            style={{
              flexGrow: 1,
              flexBasis: 0,
              minHeight: 48,
              justifyContent: 'center',
              borderRadius: 14,
              borderWidth: 1.5,
              borderColor: active ? colors.text : colors.border,
              backgroundColor: active ? colors.text : 'transparent',
            }}
          >
            <Txt center variant="label" color={active ? colors.bg : colors.text} style={{ fontSize: 15, lineHeight: 20 }}>
              {L.label}
            </Txt>
          </Bouncy>
        );
      })}
    </Row>
  );
}
