import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { View } from 'react-native';
import { Screen } from '@/components/Screen';
import { Bouncy, Button, Card, Icon, ProgressBar, ProgressRing, Row, Txt } from '@/components/ui';
import { CITIES, COUNTRIES } from '@/data/world';
import { useAuth } from '@/store/auth';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

export default function Journey() {
  const { t, l, colors, lang } = useSettings();
  const { session } = useAuth();
  const progress = useProgress();

  const hour = new Date().getHours();
  const greet = hour < 12 ? t('goodMorning') : hour < 18 ? t('goodAfternoon') : t('goodEvening');
  const firstName = session?.user.name.split(' ')[0] ?? t('traveler');

  const city = CITIES[progress.currentCityId ?? 'istanbul'];
  const stats = progress.cityStats(city);
  const started = !!progress.started[city.id];

  const go = () => {
    if (!started) progress.startCity(city.id);
    router.push(`/city/${city.id}`);
  };

  return (
    <Screen>
      <Row style={{ justifyContent: 'space-between' }}>
        <View style={{ flex: 1 }}>
          <Txt dim>{greet}{lang === 'ar' ? '،' : ','}</Txt>
          <Txt variant="title">{firstName} ✈️</Txt>
        </View>
        <Bouncy
          onPress={() => router.navigate('/settings')}
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: colors.surfaceAlt,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {session ? (
            <Txt variant="h2" center>{session.user.name[0]?.toUpperCase()}</Txt>
          ) : (
            <Icon name="person-outline" size={20} />
          )}
        </Bouncy>
      </Row>

      {/* Hero: the "bags at the hotel, here we go" moment */}
      <LinearGradient
        colors={city.colors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ borderRadius: 28, padding: 22, gap: 16, overflow: 'hidden' }}
      >
        <Txt style={{ position: 'absolute', right: -10, top: -14, fontSize: 130, opacity: 0.16 }}>{city.emoji}</Txt>
        <View style={{ gap: 4 }}>
          <Txt variant="title" color="#fff">
            {started ? l(city.name) : t('heroTitle')}
          </Txt>
          <Txt color="rgba(255,255,255,0.88)">{started ? l(city.tagline) : t('heroSub')}</Txt>
        </View>
        <Row gap={14}>
          <ProgressRing pct={stats.pct} size={74} color="#fff" track="rgba(255,255,255,0.25)">
            <Txt color="#fff" center style={{ fontWeight: '800' }}>
              {Math.round(stats.pct * 100)}%
            </Txt>
          </ProgressRing>
          <View style={{ flex: 1, gap: 2 }}>
            <Txt variant="h2" color="#fff">
              {l(city.name)} · {city.emoji}
            </Txt>
            <Txt variant="small" color="rgba(255,255,255,0.85)">
              {t('ofTotal', { done: stats.done, total: stats.total })} · {t('placesN', { n: stats.total })}
            </Txt>
          </View>
        </Row>
        <Button
          title={progress.completed[city.id] ? t('completed') + ' 🏆' : started ? t('continueJourney') : t('startJourney')}
          icon={started ? 'navigate' : 'rocket'}
          onPress={go}
          style={{ backgroundColor: '#fff' }}
          color={city.colors[0]}
        />
      </LinearGradient>

      {/* Things to do teaser */}
      {!!city.activities?.length && (
        <Bouncy onPress={() => router.push(`/city/${city.id}?tab=activities`)}>
          <Card style={{ gap: 6, borderColor: colors.accent + '66', borderWidth: 1.5 }}>
            <Row gap={10}>
              <Txt style={{ fontSize: 28, lineHeight: 34 }}>🪂</Txt>
              <View style={{ flex: 1, gap: 2 }}>
                <Txt variant="h2" style={{ fontSize: 16 }}>
                  {t('tabActivities')} · {l(city.name)}
                </Txt>
                <Txt variant="small" dim>{t('activitiesTeaser', { n: city.activities.length })}</Txt>
              </View>
              <Txt variant="small" color={colors.accent} style={{ fontWeight: '800' }}>
                {progress.activityStats(city).done}/{city.activities.length}
              </Txt>
              <Icon name="chevron-forward" color={colors.textDim} />
            </Row>
          </Card>
        </Bouncy>
      )}

      <Txt variant="label" dim style={{ marginTop: 4 }}>
        {t('yourWorld')}
      </Txt>

      {COUNTRIES.map((country) => {
        const open = country.cityIds.length > 0;
        return (
          <Card key={country.id} style={{ gap: 12, opacity: open ? 1 : 0.6 }}>
            <Row gap={10}>
              <Txt style={{ fontSize: 30, lineHeight: 38 }}>{country.flag}</Txt>
              <Txt variant="h2" style={{ flex: 1 }}>
                {l(country.name)}
              </Txt>
              {!open && (
                <Row gap={4}>
                  <Icon name="lock-closed" size={14} color={colors.textDim} />
                  <Txt variant="small" dim>{t('comingSoon')}</Txt>
                </Row>
              )}
            </Row>

            {country.cityIds.map((id) => {
              const c = CITIES[id];
              const s = progress.cityStats(c);
              const done = !!progress.completed[id];
              return (
                <Bouncy
                  key={id}
                  onPress={() => {
                    if (!progress.started[id]) progress.startCity(id);
                    router.push(`/city/${id}`);
                  }}
                  style={{ backgroundColor: colors.surfaceAlt, borderRadius: 16, padding: 12, gap: 8 }}
                >
                  <Row gap={10}>
                    <Txt style={{ fontSize: 24, lineHeight: 30 }}>{c.emoji}</Txt>
                    <View style={{ flex: 1 }}>
                      <Txt variant="h2" style={{ fontSize: 16 }}>{l(c.name)}</Txt>
                      <Txt variant="small" dim>
                        {done ? t('completed') + ' 🏆' : t('ofTotal', { done: s.done, total: s.total })}
                      </Txt>
                    </View>
                    <Icon name="chevron-forward" color={colors.textDim} />
                  </Row>
                  <ProgressBar pct={s.pct} color={done ? colors.success : colors.accent} height={6} />
                </Bouncy>
              );
            })}

            {country.upcoming.length > 0 && (
              <View style={{ gap: 8 }}>
                <Txt variant="small" dim style={{ fontWeight: '700' }}>
                  {t('comingNext')}
                </Txt>
                <Row gap={6} style={{ flexWrap: 'wrap' }}>
                  {country.upcoming.map((u, i) => (
                    <Row
                      key={i}
                      gap={4}
                      style={{ borderWidth: 1, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 5 }}
                    >
                      <Icon name="lock-closed" size={11} color={colors.textDim} />
                      <Txt variant="small" dim>{l(u)}</Txt>
                    </Row>
                  ))}
                </Row>
              </View>
            )}
          </Card>
        );
      })}
    </Screen>
  );
}
