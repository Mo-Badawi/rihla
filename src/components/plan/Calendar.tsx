import { useState } from 'react';
import { View } from 'react-native';
import { formatDate } from '@/components/format';
import { Bouncy, BRAND, Card, IconButton, Row, Txt } from '@/components/ui';
import { toISODate } from '@/services/planner';
import { useSettings } from '@/store/settings';

/** Pick a day: one month at a time, weeks start on Monday, the past is off. */
export function Calendar({ value, onChange }: { value: string | null; onChange: (iso: string) => void }) {
  const { t, lang, colors, flip } = useSettings();
  const today = toISODate(new Date());
  const [first, setFirst] = useState(() => {
    const [y, m] = (value ?? today).split('-').map(Number);
    return new Date(y, m - 1, 1, 12);
  });
  const move = (by: number) => setFirst(new Date(first.getFullYear(), first.getMonth() + by, 1, 12));
  const lead = (first.getDay() + 6) % 7;
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((lead + count) / 7) * 7 }, (_, i) => (i >= lead && i < lead + count ? i - lead + 1 : null));
  const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));

  return (
    <Card style={{ maxWidth: 420, width: '100%', gap: 10, alignSelf: flip ? 'flex-end' : 'flex-start' }}>
      <Row>
        <IconButton
          name="chevron-back"
          size={38}
          accessibilityLabel={t('planPrev')}
          disabled={toISODate(first).slice(0, 7) <= today.slice(0, 7)}
          onPress={() => move(-1)}
        />
        <Txt variant="h3" center style={{ flex: 1 }}>
          {formatDate(first, lang, { month: 'long', year: 'numeric' })}
        </Txt>
        <IconButton name="chevron-forward" size={38} accessibilityLabel={t('planNextMonth')} onPress={() => move(1)} />
      </Row>
      <Row gap={2}>
        {/* 1 January 2024 was a Monday. */}
        {Array.from({ length: 7 }, (_, i) => (
          <Txt key={i} variant="tiny" dim center style={{ flex: 1 }}>
            {formatDate(new Date(2024, 0, 1 + i, 12), lang, { weekday: lang === 'ar' ? 'narrow' : 'short' })}
          </Txt>
        ))}
      </Row>
      {weeks.map((week, w) => (
        <Row key={w} gap={2}>
          {week.map((d, i) => {
            if (!d) return <View key={i} style={{ flex: 1, height: 40 }} />;
            const date = new Date(first.getFullYear(), first.getMonth(), d, 12);
            const iso = toISODate(date);
            const on = iso === value;
            return (
              <Bouncy
                key={i}
                disabled={iso < today}
                accessibilityLabel={formatDate(date, lang, { day: 'numeric', month: 'long', year: 'numeric' })}
                accessibilityState={{ selected: on }}
                onPress={() => onChange(iso)}
                style={{ flex: 1, minHeight: 40, borderRadius: 12, justifyContent: 'center', backgroundColor: on ? BRAND.saffron : 'transparent' }}
              >
                <Txt variant="label" center color={on ? BRAND.ink : iso === today ? colors.primary : colors.text}>
                  {d}
                </Txt>
              </Bouncy>
            );
          })}
        </Row>
      ))}
    </Card>
  );
}
