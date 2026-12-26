import { router } from 'expo-router';
import { View } from 'react-native';
import { Screen } from '@/components/Screen';
import { Split, Grid } from '@/components/layout';
import { Airmail, Board, Bouncy, Card, IconBadge, PageHeader, Pill, ProgressBar, Row, SectionTitle, Stamp, Txt } from '@/components/ui';
import { CATEGORY_ICON, CATEGORY_TONE } from '@/components/format';
import { ISTANBUL_ASIAN_DISTRICTS, ISTANBUL_ASIAN_EXTRA } from '@/data/cities/istanbul';
import { CITIES, PLACES } from '@/data/world';
import type { StringKey } from '@/i18n/strings';
import { distanceKm } from '@/services/geo';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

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

  const bestDistrict = Math.max(
    0,
    ...cities.flatMap((c) =>
      c.districts.map((d) => {
        const s = progress.districtStats(c, d.id);
        return s.total ? s.done / s.total : 0;
      }),
    ),
  );
  const bestCity = Math.max(0, ...cities.map((c) => progress.cityStats(c).pct));
  const adrenaline = doneActivities.filter((a) => a.category === 'adrenaline').length;

  // [current, target] for each badge, so locked badges show how close you are.
  const achievements: {
    key: StringKey;
    emoji: string;
    ok: boolean;
    cur: number;
    target: number;
  }[] = [
    {
      key: 'ach_first',
      emoji: '👣',
      ok: visits.length >= 1,
      cur: visits.length,
      target: 1,
    },
    {
      key: 'ach_ten',
      emoji: '🧭',
      ok: visitedPlaces.length >= 10,
      cur: visitedPlaces.length,
      target: 10,
    },
    { key: 'ach_gems', emoji: '💎', ok: gems >= 5, cur: gems, target: 5 },
    {
      key: 'ach_continents',
      emoji: '🌉',
      ok: asia && europe,
      cur: Number(asia) + Number(europe),
      target: 2,
    },
    {
      key: 'ach_district',
      emoji: '🏘️',
      ok: anyDistrictDone,
      cur: Math.round(bestDistrict * 100),
      target: 100,
    },
    {
      key: 'ach_half',
      emoji: '⏳',
      ok: half,
      cur: Math.round(bestCity * 100),
      target: 50,
    },
    {
      key: 'ach_city',
      emoji: '👑',
      ok: citiesDone > 0,
      cur: Math.round(bestCity * 100),
      target: 100,
    },
    {
      key: 'ach_adrenaline',
      emoji: '⚡',
      ok: adrenaline >= 3,
      cur: adrenaline,
      target: 3,
    },
    {
      key: 'ach_sunnah',
      emoji: '🏹',
      ok: doneActivities.some((a) => a.sunnah),
      cur: doneActivities.filter((a) => a.sunnah).length,
      target: 1,
    },
    {
      key: 'ach_doer',
      emoji: '🎯',
      ok: doneActivities.length >= 10,
      cur: doneActivities.length,
      target: 10,
    },
  ];
  const unlocked = achievements.filter((a) => a.ok).length;

  const fmt = (iso: string) => new Date(iso).toLocaleDateString(lang === 'ar' ? 'ar' : lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'short' });

  return (
    <Screen>
      <PageHeader title={t('passport')} />

      <Board
        items={[
          { label: t('placesVisited'), value: visitedPlaces.length },
          { label: t('activitiesCount'), value: doneActivities.length },
          { label: t('gemsFound'), value: gems },
          { label: t('kmExplored'), value: km.toFixed(1) },
          { label: t('citiesDone'), value: citiesDone },
          { label: t('achievements'), value: `${unlocked}/${achievements.length}` },
        ]}
      />

      <Split
        sideFirst
        sideWidth={440}
        breakpoint={940}
        gap={28}
        side={
          <Card style={{ padding: 0, overflow: 'hidden' }}>
            <Airmail height={12} />
            <View style={{ padding: 28, gap: 28, alignItems: 'center', minHeight: 300, justifyContent: 'center' }}>
              {cities.map((c) => {
                const s = progress.cityStats(c);
                const done = !!progress.completed[c.id];
                const ink = done ? colors.success : s.done ? colors.primary : colors.textDim;
                return (
                  <Bouncy key={c.id} onPress={() => router.push(`/city/${c.id}`)} accessibilityLabel={l(c.name)}>
                    {/* An entry stamp: pale until the city is finished */}
                    <View style={{ transform: [{ rotate: '-7deg' }], borderWidth: 4, borderColor: ink, borderRadius: 16, padding: 5 }}>
                      <View style={{ borderWidth: 1.5, borderColor: ink, borderRadius: 9, paddingHorizontal: 30, paddingVertical: 14, alignItems: 'center' }}>
                        <Txt variant="h2" color={ink} center>
                          {l(c.name)}
                        </Txt>
                        <Txt variant="hero" color={ink} center style={{ fontSize: 68, lineHeight: 72 }}>
                          {c.code}
                        </Txt>
                        <Txt variant="label" color={ink} center>
                          {done ? t('completed') : `${s.done}/${s.total}`}
                        </Txt>
                      </View>
                    </View>
                  </Bouncy>
                );
              })}
            </View>
          </Card>
        }
        main={
          <>
            <SectionTitle title={t('recent')} />
            {visits.length === 0 ? (
              <Row gap={16}>
                <Stamp emoji="🗺️" size="md" />
                <Txt dim style={{ flex: 1 }}>
                  {t('noVisits')}
                </Txt>
              </Row>
            ) : (
              <View>
                {visits
                  .slice(-6)
                  .reverse()
                  .map(([id, v], i) => (
                    <Bouncy key={id} onPress={() => router.push(`/place/${id}`)} accessibilityLabel={l(PLACES[id].name)}>
                      <Row gap={14} style={{ paddingVertical: 10, borderTopWidth: i ? 1 : 0, borderTopColor: colors.border }}>
                        <IconBadge name={CATEGORY_ICON[PLACES[id].category]} tone={CATEGORY_TONE[PLACES[id].category]} size={40} />
                        <Txt variant="h3" style={{ flex: 1 }} numberOfLines={1}>
                          {l(PLACES[id].name)}
                        </Txt>
                        <Txt variant="small" dim>
                          {fmt(v.at)}
                        </Txt>
                      </Row>
                    </Bouncy>
                  ))}
              </View>
            )}
          </>
        }
      />

      {/* The stamp album */}
      <SectionTitle title={t('achievements')} right={<Pill label={`${unlocked}/${achievements.length}`} tone="primary" />} />
      <Grid min={150} max={10} gap={20}>
        {achievements.map((a) => (
          <View key={a.key} style={{ alignItems: 'center', gap: 8 }}>
            <Stamp emoji={a.emoji} size="lg" blank={!a.ok} />
            <Txt variant="h3" center>
              {t(a.key)}
            </Txt>
            <Txt variant="small" center dim>
              {t(`${a.key}_d` as StringKey)}
            </Txt>
            {!a.ok && (
              <View style={{ alignSelf: 'stretch', gap: 4, marginTop: 'auto', paddingTop: 4 }}>
                <ProgressBar pct={a.cur / a.target} height={12} />
                <Txt variant="tiny" center dim>
                  {Math.min(a.cur, a.target)}/{a.target}
                </Txt>
              </View>
            )}
          </View>
        ))}
      </Grid>
    </Screen>
  );
}
