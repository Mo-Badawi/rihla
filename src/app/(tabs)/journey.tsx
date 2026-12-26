import { router } from 'expo-router';
import { View } from 'react-native';
import { Skyline } from '@/components/illustrations/Skyline';
import { Grid, useWide } from '@/components/layout';
import { Screen } from '@/components/Screen';
import { Bouncy, Button, Card, Icon, Illustration, Pill, ProgressBar, RADIUS, Row, SectionTitle, StatCard, Txt } from '@/components/ui';
import { CITIES, COUNTRIES, PLACES } from '@/data/world';
import { useAuth } from '@/store/auth';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

/** Turkish greetings by the clock: the app is about Türkiye, so we greet in Turkish. */
function greeting(hour: number) {
  if (hour < 12) return { tr: 'Günaydın', key: 'goodMorning' } as const;
  if (hour < 18) return { tr: 'İyi günler', key: 'goodAfternoon' } as const;
  return { tr: 'İyi akşamlar', key: 'goodEvening' } as const;
}

export default function Journey() {
  const { t, l, colors, lang, flip } = useSettings();
  const { session } = useAuth();
  const progress = useProgress();

  const g = greeting(new Date().getHours());
  const name = session?.user.name.split(' ')[0] ?? t('traveler');

  const city = CITIES[progress.currentCityId ?? 'istanbul'];
  const stats = progress.cityStats(city);
  const acts = progress.activityStats(city);
  const started = !!progress.started[city.id];
  const done = !!progress.completed[city.id];
  const gems = Object.keys(progress.visits).filter((id) => PLACES[id]?.gem && !PLACES[id]?.kind).length;
  const totalGems = city.places.filter((p) => p.gem).length;

  const wide = useWide(820);
  const go = () => {
    if (!started) progress.startCity(city.id);
    router.push(`/city/${city.id}`);
  };

  return (
    <Screen>
      {/* Greeting */}
      <Row gap={14}>
        <Illustration emoji="🧳" size="lg" glaze={0} />
        <View style={{ flex: 1, gap: 6 }}>
          <Txt variant="display" style={{ fontSize: 27, lineHeight: 33 }}>
            {lang === 'tr' ? g.tr : t(g.key)}
            {lang === 'ar' ? '، ' : ', '}
            {name}!
          </Txt>
          {lang !== 'tr' && (
            <Row
              style={{
                alignSelf: 'flex-start',
                backgroundColor: colors.surfaceAlt,
                borderRadius: 12,
                paddingHorizontal: 10,
                paddingVertical: 4,
              }}
              gap={6}
            >
              <Txt style={{ fontSize: 14, lineHeight: 18 }}>🇹🇷</Txt>
              <Txt variant="small" dim>
                <Txt variant="small" style={{ fontWeight: '700' }}>
                  {g.tr}
                </Txt>{' '}
                = {t(g.key)}
              </Txt>
            </Row>
          )}
        </View>
      </Row>

      {/* Continue the journey: skyline on top, then the call to action */}
      <Card
        style={{
          padding: 0,
          overflow: 'hidden',
          flexDirection: wide ? (flip ? 'row-reverse' : 'row') : 'column',
        }}
      >
        <View
          style={
            wide
              ? { flex: 1.1, minHeight: 300, overflow: 'hidden' }
              : {
                  height: 168,
                  overflow: 'hidden',
                  borderTopLeftRadius: RADIUS.lg - 2,
                  borderTopRightRadius: RADIUS.lg - 2,
                }
          }
        >
          <Skyline height={wide ? '100%' : 168} />
        </View>
        <View
          style={{
            padding: wide ? 28 : 20,
            gap: 12,
            flex: wide ? 1 : undefined,
            justifyContent: 'center',
          }}
        >
          <Txt variant="label" color={colors.primary}>
            {city.emoji} {started ? t('continueJourney') : l(city.name)}
          </Txt>
          <Txt variant="display" style={wide ? undefined : { fontSize: 26, lineHeight: 32 }}>
            {started ? l(city.tagline) : t('heroTitle')}
          </Txt>
          {!started && <Txt dim>{t('heroSub')}</Txt>}
          <View style={{ gap: 6 }}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Txt variant="small" dim style={{ fontWeight: '600' }}>
                {t('placesN', { n: stats.total })}
              </Txt>
              <Txt variant="small" color={colors.primary} style={{ fontWeight: '800' }}>
                {t('ofTotal', { done: stats.done, total: stats.total })} · {Math.round(stats.pct * 100)}%
              </Txt>
            </Row>
            <ProgressBar pct={stats.pct} tone={done ? 'good' : 'brand'} />
          </View>
          <Button
            title={done ? t('completed') + ' 🏆' : started ? t('continueJourney') : t('startJourney')}
            icon={started ? 'navigate' : 'rocket'}
            iconEnd={done ? undefined : 'arrow-forward'}
            kind={done ? 'gold' : 'primary'}
            size="lg"
            onPress={go}
          />
        </View>
      </Card>

      {/* Stats */}
      <Grid min={150} max={4} gap={10}>
        <StatCard label={t('placesVisited')} value={`${stats.done}/${stats.total}`} icon="checkmark-done" tone="success" ring={stats.pct} />
        <StatCard label={t('gemsFound')} value={`${gems}/${totalGems}`} icon="diamond" tone="gem" />
        <StatCard label={t('activitiesCount')} value={`${acts.done}/${acts.total}`} icon="flash" tone="accent" />
        <StatCard label={t('citiesDone')} value={Object.keys(progress.completed).length} icon="trophy" tone="must" />
      </Grid>

      <Grid min={380} max={2} gap={18}>
        {/* Things to do */}
        {!!city.activities?.length && (
          <Bouncy onPress={() => router.push(`/city/${city.id}?tab=activities`)} accessibilityLabel={t('tabActivities')}>
            <Card style={{ gap: 12 }}>
              <Row gap={14}>
                <Illustration emoji="🪂" size="md" glaze={2} />
                <View style={{ flex: 1, gap: 3 }}>
                  <Txt variant="h2">{t('tabActivities')}</Txt>
                  <Txt variant="small" dim>
                    {t('activitiesTeaser', { n: city.activities.length })}
                  </Txt>
                </View>
                <Icon name="chevron-forward" color={colors.textDim} />
              </Row>
              <ProgressBar pct={acts.total ? acts.done / acts.total : 0} tone="gold" height={12} />
            </Card>
          </Bouncy>
        )}

        <View style={{ gap: 14 }}>
          <SectionTitle title={t('yourWorld')} emoji="🌍" />

          {COUNTRIES.map((country) => {
            const open = country.cityIds.length > 0;
            return (
              <Card key={country.id} style={{ gap: 14 }}>
                <Row gap={12}>
                  <Illustration emoji={country.flag} size="sm" />
                  <Txt variant="h2" style={{ flex: 1 }}>
                    {l(country.name)}
                  </Txt>
                  {!open && <Pill label={t('comingSoon')} icon="lock-closed" />}
                </Row>

                {country.cityIds.map((id) => {
                  const c = CITIES[id];
                  const s = progress.cityStats(c);
                  const cityDone = !!progress.completed[id];
                  return (
                    <Bouncy
                      key={id}
                      accessibilityLabel={l(c.name)}
                      onPress={() => {
                        if (!progress.started[id]) progress.startCity(id);
                        router.push(`/city/${id}`);
                      }}
                    >
                      <View
                        style={{
                          backgroundColor: colors.surfaceAlt,
                          borderRadius: RADIUS.md,
                          padding: 12,
                          gap: 10,
                        }}
                      >
                        <Row gap={12}>
                          <Illustration emoji={c.emoji} size="sm" glaze={0} />
                          <View style={{ flex: 1 }}>
                            <Txt variant="h3">{l(c.name)}</Txt>
                            <Txt variant="small" dim>
                              {cityDone
                                ? t('completed') + ' 🏆'
                                : t('ofTotal', {
                                    done: s.done,
                                    total: s.total,
                                  })}
                            </Txt>
                          </View>
                          <Icon name="chevron-forward" color={colors.textDim} />
                        </Row>
                        <ProgressBar pct={s.pct} tone={cityDone ? 'good' : 'brand'} height={10} track={colors.surface} />
                      </View>
                    </Bouncy>
                  );
                })}

                {country.upcoming.length > 0 && (
                  <View style={{ gap: 8 }}>
                    <Txt variant="label" dim>
                      {t('comingNext')}
                    </Txt>
                    <Row gap={6} style={{ flexWrap: 'wrap' }}>
                      {country.upcoming.map((u, i) => (
                        <Pill key={i} label={l(u)} icon="lock-closed" />
                      ))}
                    </Row>
                  </View>
                )}
              </Card>
            );
          })}
        </View>
      </Grid>
    </Screen>
  );
}
