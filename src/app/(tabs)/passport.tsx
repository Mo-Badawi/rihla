import { router } from 'expo-router';
import { View } from 'react-native';
import { Screen } from '@/components/Screen';
import { Grid } from '@/components/layout';
import {
  alpha,
  Bouncy,
  Card,
  Icon,
  IconBadge,
  Illustration,
  PageHeader,
  Pill,
  ProgressBar,
  ProgressRing,
  Row,
  SectionTitle,
  StatCard,
  Txt,
} from '@/components/ui';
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
      <PageHeader emoji="📘" eyebrow={t('passport')} title={t('tabPassport')} />

      <Grid min={150} max={6} gap={10}>
        <StatCard value={visitedPlaces.length} label={t('placesVisited')} icon="checkmark-done" tone="success" />
        <StatCard value={doneActivities.length} label={t('activitiesCount')} icon="flash" tone="accent" />
        <StatCard value={gems} label={t('gemsFound')} icon="diamond" tone="gem" />
        <StatCard value={citiesDone} label={t('citiesDone')} icon="trophy" tone="must" />
        <StatCard value={km.toFixed(1)} label={t('kmExplored')} icon="footsteps" tone="cobalt" />
        <StatCard value={`${unlocked}/${achievements.length}`} label={t('achievements')} icon="ribbon" tone="pink" />
      </Grid>

      <Grid min={380} max={2} gap={18}>
        {/* City stamps on a passport page */}
        <View
          style={{
            flexGrow: 1,
            borderRadius: 28,
            borderWidth: 2,
            borderColor: alpha(colors.mapInk, 0.25),
            backgroundColor: colors.mapPaper,
            padding: 16,
            gap: 12,
          }}
        >
          <View
            pointerEvents="none"
            style={{
              position: 'absolute',
              top: 8,
              left: 8,
              right: 8,
              bottom: 8,
              borderRadius: 22,
              borderWidth: 2,
              borderStyle: 'dashed',
              borderColor: alpha(colors.mapInk, 0.22),
            }}
          />
          <Txt variant="label" color={colors.mapInk} style={{ paddingHorizontal: 4 }}>
            🛂 {t('passport')}
          </Txt>
          <Row gap={14} style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
            {cities.map((c) => {
              const s = progress.cityStats(c);
              const done = !!progress.completed[c.id];
              return (
                <Bouncy
                  key={c.id}
                  onPress={() => router.push(`/city/${c.id}`)}
                  accessibilityLabel={l(c.name)}
                  style={{ alignItems: 'center', gap: 6, padding: 4 }}
                >
                  <View
                    style={{
                      width: 112,
                      height: 112,
                      borderRadius: 56,
                      borderWidth: 3,
                      borderStyle: 'dashed',
                      borderColor: done ? colors.accent : alpha(colors.mapInk, 0.45),
                      alignItems: 'center',
                      justifyContent: 'center',
                      transform: [{ rotate: done ? '-10deg' : '-4deg' }],
                    }}
                  >
                    <ProgressRing pct={s.pct} size={92} stroke={7} color={done ? colors.accent : colors.primary} track={alpha(colors.mapInk, 0.12)}>
                      <Txt
                        style={{
                          fontSize: 34,
                          lineHeight: 42,
                          opacity: s.done ? 1 : 0.45,
                        }}
                      >
                        {c.emoji}
                      </Txt>
                    </ProgressRing>
                  </View>
                  <Txt variant="h3" center color={colors.dark ? colors.text : '#3B2A14'}>
                    {l(c.name)}
                  </Txt>
                  <Pill label={done ? `🏆 ${t('completed')}` : `${s.done}/${s.total}`} tone={done ? 'must' : 'muted'} style={{ alignSelf: 'center' }} />
                </Bouncy>
              );
            })}
          </Row>
        </View>
        <View style={{ gap: 14 }}>
          <SectionTitle title={t('recent')} emoji="🕒" />
          {visits.length === 0 ? (
            <Card style={{ alignItems: 'center', gap: 8 }}>
              <Illustration emoji="🗺️" size="lg" />
              <Txt dim center>
                {t('noVisits')}
              </Txt>
            </Card>
          ) : (
            <Card style={{ gap: 14 }}>
              {visits
                .slice(-8)
                .reverse()
                .map(([id, v]) => (
                  <Bouncy key={id} onPress={() => router.push(`/place/${id}`)} accessibilityLabel={l(PLACES[id].name)}>
                    <Row gap={12}>
                      <IconBadge name={CATEGORY_ICON[PLACES[id].category]} tone={CATEGORY_TONE[PLACES[id].category]} size={40} />
                      <Txt variant="h3" style={{ flex: 1 }} numberOfLines={1}>
                        {l(PLACES[id].name)}
                      </Txt>
                      <Pill label={fmt(v.at)} />
                    </Row>
                  </Bouncy>
                ))}
            </Card>
          )}
        </View>
      </Grid>

      <SectionTitle title={t('achievements')} emoji="🏅" right={<Pill label={`${unlocked}/${achievements.length}`} tone="must" />} />
      <Grid min={170} max={5} gap={10}>
        {achievements.map((a) => (
          <Card
            key={a.key}
            style={{
              flexGrow: 1,
              alignItems: 'center',
              gap: 8,
              padding: 14,
              backgroundColor: a.ok ? colors.surface : colors.surfaceAlt,
            }}
          >
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 20,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: a.ok ? colors.mustBg : alpha(colors.textDim, 0.1),
              }}
            >
              <Txt
                style={{
                  fontSize: 34,
                  lineHeight: 42,
                  opacity: a.ok ? 1 : 0.4,
                }}
                center
              >
                {a.emoji}
              </Txt>
              {!a.ok && (
                <View
                  style={{
                    position: 'absolute',
                    bottom: -4,
                    right: -4,
                    width: 24,
                    height: 24,
                    borderRadius: 12,
                    backgroundColor: colors.surface,
                    borderWidth: 1,
                    borderColor: colors.border,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon name="lock-closed" size={12} color={colors.textDim} />
                </View>
              )}
            </View>
            <Txt variant="h3" center>
              {t(a.key)}
            </Txt>
            <Txt variant="tiny" center dim style={{ fontWeight: '500', fontSize: 12, lineHeight: 16 }}>
              {t(`${a.key}_d` as StringKey)}
            </Txt>
            {a.ok ? (
              <Pill label={`✓ ${t('completed')}`} tone="must" style={{ alignSelf: 'center' }} />
            ) : (
              <View style={{ alignSelf: 'stretch', gap: 4, marginTop: 'auto' }}>
                <ProgressBar pct={a.cur / a.target} tone="gold" height={10} />
                <Txt variant="tiny" center dim>
                  {Math.min(a.cur, a.target)}/{a.target}
                </Txt>
              </View>
            )}
          </Card>
        ))}
      </Grid>
    </Screen>
  );
}
