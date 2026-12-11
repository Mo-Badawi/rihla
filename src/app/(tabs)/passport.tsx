import { router } from 'expo-router';
import { View } from 'react-native';
import { Screen } from '@/components/Screen';
import { Bouncy, Card, Icon, ProgressRing, Row, Txt, type IconName } from '@/components/ui';
import { ISTANBUL_ASIAN_DISTRICTS, ISTANBUL_ASIAN_EXTRA } from '@/data/cities/istanbul';
import { CITIES, PLACES } from '@/data/world';
import type { StringKey } from '@/i18n/strings';
import { distanceKm } from '@/services/geo';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

function Stat({ value, label, icon, color }: { value: string | number; label: string; icon: IconName; color: string }) {
  const { colors } = useSettings();
  return (
    <View style={{ flexBasis: '47%', flexGrow: 1, backgroundColor: colors.surface, borderRadius: 18, padding: 14, gap: 4, borderWidth: 1, borderColor: colors.border }}>
      <Icon name={icon} size={20} color={color} />
      <Txt variant="title">{value}</Txt>
      <Txt variant="small" dim>{label}</Txt>
    </View>
  );
}

export default function Passport() {
  const { t, l, colors, lang } = useSettings();
  const progress = useProgress();

  const visits = Object.entries(progress.visits)
    .filter(([id]) => PLACES[id])
    .sort((a, b) => a[1].at.localeCompare(b[1].at));
  const visitedAll = visits.map(([id]) => PLACES[id]);
  const visitedPlaces = visitedAll.filter((p) => p.kind !== 'activity');
  const doneActivities = visitedAll.filter((p) => p.kind === 'activity');
  const gems = visitedAll.filter((p) => p.gem).length;
  let km = 0;
  for (let i = 1; i < visitedPlaces.length; i++) km += distanceKm(visitedPlaces[i - 1], visitedPlaces[i]);
  const citiesDone = Object.keys(progress.completed).length;

  const cities = Object.values(CITIES);
  const anyDistrictDone = cities.some((c) =>
    c.districts.some((d) => {
      const s = progress.districtStats(c, d.id);
      return s.total > 0 && s.done === s.total;
    }),
  );
  const half = cities.some((c) => progress.cityStats(c).pct >= 0.5);
  const asia = visitedPlaces.some((p) => ISTANBUL_ASIAN_DISTRICTS.has(p.districtId) || ISTANBUL_ASIAN_EXTRA.has(p.id));
  const europe = visitedPlaces.some((p) => p.id.startsWith('ist-') && !ISTANBUL_ASIAN_DISTRICTS.has(p.districtId) && !ISTANBUL_ASIAN_EXTRA.has(p.id));

  const achievements: { key: StringKey; emoji: string; ok: boolean }[] = [
    { key: 'ach_first', emoji: '👣', ok: visits.length >= 1 },
    { key: 'ach_ten', emoji: '🧭', ok: visitedPlaces.length >= 10 },
    { key: 'ach_gems', emoji: '💎', ok: gems >= 5 },
    { key: 'ach_continents', emoji: '🌉', ok: asia && europe },
    { key: 'ach_district', emoji: '🏘️', ok: anyDistrictDone },
    { key: 'ach_half', emoji: '⏳', ok: half },
    { key: 'ach_city', emoji: '👑', ok: citiesDone > 0 },
    { key: 'ach_adrenaline', emoji: '⚡', ok: doneActivities.filter((a) => a.category === 'adrenaline').length >= 3 },
    { key: 'ach_sunnah', emoji: '🏹', ok: doneActivities.some((a) => a.sunnah) },
    { key: 'ach_doer', emoji: '🎯', ok: doneActivities.length >= 10 },
  ];

  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString(lang === 'ar' ? 'ar' : lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'short' });

  return (
    <Screen>
      <View style={{ gap: 4 }}>
        <Txt variant="label" dim>{t('passport')}</Txt>
        <Txt variant="display">📘 {t('tabPassport')}</Txt>
      </View>

      <Row gap={10} style={{ flexWrap: 'wrap' }}>
        <Stat value={visitedPlaces.length} label={t('placesVisited')} icon="checkmark-done-circle" color={colors.success} />
        <Stat value={doneActivities.length} label={t('activitiesCount')} icon="flash" color={colors.accent} />
        <Stat value={gems} label={t('gemsFound')} icon="diamond" color={colors.gem} />
        <Stat value={citiesDone} label={t('citiesDone')} icon="trophy" color={colors.must} />
        <Stat value={km.toFixed(1)} label={t('kmExplored')} icon="footsteps" color={colors.accent} />
      </Row>

      {/* City stamps */}
      <Row gap={12} style={{ flexWrap: 'wrap' }}>
        {cities.map((c) => {
          const s = progress.cityStats(c);
          const done = !!progress.completed[c.id];
          return (
            <Bouncy key={c.id} onPress={() => router.push(`/city/${c.id}`)} style={{ alignItems: 'center', gap: 6 }}>
              <View
                style={{
                  width: 104,
                  height: 104,
                  borderRadius: 52,
                  borderWidth: 3,
                  borderStyle: 'dashed',
                  borderColor: done ? colors.accent : colors.border,
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: [{ rotate: done ? '-8deg' : '0deg' }],
                  backgroundColor: done ? colors.mustBg : 'transparent',
                }}
              >
                <ProgressRing pct={s.pct} size={84} stroke={5} color={done ? colors.accent : colors.primary}>
                  <Txt style={{ fontSize: 30, lineHeight: 36, opacity: s.done ? 1 : 0.35 }}>{c.emoji}</Txt>
                </ProgressRing>
              </View>
              <Txt variant="small" center style={{ fontWeight: '700' }}>{l(c.name)}</Txt>
              <Txt variant="small" dim center>{done ? '🏆' : `${s.done}/${s.total}`}</Txt>
            </Bouncy>
          );
        })}
      </Row>

      <Txt variant="label" dim>{t('achievements')}</Txt>
      <Row gap={10} style={{ flexWrap: 'wrap' }}>
        {achievements.map((a) => (
          <View
            key={a.key}
            style={{
              flexBasis: '30%',
              flexGrow: 1,
              alignItems: 'center',
              gap: 4,
              padding: 12,
              borderRadius: 18,
              backgroundColor: a.ok ? colors.surface : colors.surfaceAlt,
              borderWidth: 1,
              borderColor: a.ok ? colors.accent + '88' : colors.border,
              opacity: a.ok ? 1 : 0.55,
            }}
          >
            <Txt style={{ fontSize: 30, lineHeight: 38 }} center>{a.ok ? a.emoji : '🔒'}</Txt>
            <Txt variant="small" center style={{ fontWeight: '800' }}>{t(a.key)}</Txt>
            <Txt variant="small" center dim style={{ fontSize: 11, lineHeight: 15 }}>
              {t(`${a.key}_d` as StringKey)}
            </Txt>
          </View>
        ))}
      </Row>

      <Txt variant="label" dim>{t('recent')}</Txt>
      {visits.length === 0 ? (
        <Card style={{ alignItems: 'center', gap: 6 }}>
          <Txt style={{ fontSize: 36, lineHeight: 44 }}>🗺️</Txt>
          <Txt dim center>{t('noVisits')}</Txt>
        </Card>
      ) : (
        <Card style={{ gap: 12 }}>
          {visits
            .slice(-8)
            .reverse()
            .map(([id, v]) => (
              <Bouncy key={id} onPress={() => router.push(`/place/${id}`)}>
                <Row gap={10}>
                  <Icon name="checkmark-circle" size={20} color={colors.success} />
                  <Txt style={{ flex: 1 }} numberOfLines={1}>{l(PLACES[id].name)}</Txt>
                  <Txt variant="small" dim>{fmt(v.at)}</Txt>
                </Row>
              </Bouncy>
            ))}
        </Card>
      )}
    </Screen>
  );
}
