import { router } from 'expo-router';
import { View } from 'react-native';
import { Screen } from '@/components/Screen';
import { alpha, Bouncy, Card, IconBadge, ProgressRing, Row, SectionTitle, Txt, type IconName, type ToneName } from '@/components/ui';
import { CATEGORY_ICON, CATEGORY_TONE } from '@/components/format';
import { ISTANBUL_ASIAN_DISTRICTS, ISTANBUL_ASIAN_EXTRA } from '@/data/cities/istanbul';
import { CITIES, PLACES } from '@/data/world';
import type { StringKey } from '@/i18n/strings';
import { distanceKm } from '@/services/geo';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

function Stat({ value, label, icon, tone }: { value: string | number; label: string; icon: IconName; tone: ToneName }) {
  return (
    <Card style={{ flexBasis: '30%', flexGrow: 1, padding: 12, gap: 8 }}>
      <IconBadge name={icon} tone={tone} size={36} />
      <View>
        <Txt variant="title" style={{ fontSize: 22, lineHeight: 28 }}>{value}</Txt>
        <Txt variant="tiny" dim numberOfLines={2}>{label}</Txt>
      </View>
    </Card>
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
      <View style={{ gap: 2 }}>
        <Txt variant="label" color={colors.primary}>{t('passport')}</Txt>
        <Txt variant="display">📘 {t('tabPassport')}</Txt>
      </View>

      <Row gap={10} style={{ flexWrap: 'wrap' }}>
        <Stat value={visitedPlaces.length} label={t('placesVisited')} icon="checkmark-done" tone="success" />
        <Stat value={doneActivities.length} label={t('activitiesCount')} icon="flash" tone="accent" />
        <Stat value={gems} label={t('gemsFound')} icon="diamond" tone="gem" />
        <Stat value={citiesDone} label={t('citiesDone')} icon="trophy" tone="must" />
        <Stat value={km.toFixed(1)} label={t('kmExplored')} icon="footsteps" tone="cobalt" />
      </Row>

      {/* City stamps */}
      <Row gap={12} style={{ flexWrap: 'wrap' }}>
        {cities.map((c) => {
          const s = progress.cityStats(c);
          const done = !!progress.completed[c.id];
          return (
            <Bouncy key={c.id} onPress={() => router.push(`/city/${c.id}`)} accessibilityLabel={l(c.name)}>
              <Card style={{ alignItems: 'center', gap: 6, paddingHorizontal: 18 }}>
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
                  <ProgressRing pct={s.pct} size={84} stroke={7} color={done ? colors.accent : colors.primary}>
                    <Txt style={{ fontSize: 30, lineHeight: 38, opacity: s.done ? 1 : 0.4 }}>{c.emoji}</Txt>
                  </ProgressRing>
                </View>
                <Txt variant="h3" center>{l(c.name)}</Txt>
                <Txt variant="small" dim center>{done ? '🏆' : `${s.done}/${s.total}`}</Txt>
              </Card>
            </Bouncy>
          );
        })}
      </Row>

      <SectionTitle title={t('achievements')} emoji="🏅" right={<Txt variant="small" dim>{achievements.filter((a) => a.ok).length}/{achievements.length}</Txt>} />
      <Row gap={10} style={{ flexWrap: 'wrap' }}>
        {achievements.map((a) => (
          <Card
            key={a.key}
            tone={a.ok ? 'must' : undefined}
            style={{
              flexBasis: '30%',
              flexGrow: 1,
              alignItems: 'center',
              gap: 4,
              padding: 12,
              backgroundColor: a.ok ? undefined : colors.surfaceAlt,
            }}
          >
            <View
              style={{
                width: 52,
                height: 52,
                borderRadius: 26,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: a.ok ? colors.surface : alpha(colors.textDim, 0.12),
              }}
            >
              <Txt style={{ fontSize: 28, lineHeight: 36, opacity: a.ok ? 1 : 0.5 }} center>{a.ok ? a.emoji : '🔒'}</Txt>
            </View>
            <Txt variant="small" center style={{ fontWeight: '900' }}>{t(a.key)}</Txt>
            <Txt variant="tiny" center dim style={{ fontWeight: '700' }}>
              {t(`${a.key}_d` as StringKey)}
            </Txt>
          </Card>
        ))}
      </Row>

      <SectionTitle title={t('recent')} emoji="🕒" />
      {visits.length === 0 ? (
        <Card style={{ alignItems: 'center', gap: 6 }}>
          <Txt style={{ fontSize: 40, lineHeight: 48 }}>🗺️</Txt>
          <Txt dim center>{t('noVisits')}</Txt>
        </Card>
      ) : (
        <Card style={{ gap: 12 }}>
          {visits
            .slice(-8)
            .reverse()
            .map(([id, v]) => (
              <Bouncy key={id} onPress={() => router.push(`/place/${id}`)} accessibilityLabel={l(PLACES[id].name)}>
                <Row gap={12}>
                  <IconBadge name={CATEGORY_ICON[PLACES[id].category]} tone={CATEGORY_TONE[PLACES[id].category]} size={36} />
                  <Txt variant="h3" style={{ flex: 1 }} numberOfLines={1}>{l(PLACES[id].name)}</Txt>
                  <Txt variant="small" dim>{fmt(v.at)}</Txt>
                </Row>
              </Bouncy>
            ))}
        </Card>
      )}
    </Screen>
  );
}
