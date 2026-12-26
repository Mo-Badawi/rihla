import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { View } from 'react-native';
import { Screen } from '@/components/Screen';
import {
  alpha,
  Bouncy,
  Button,
  Card,
  EDGE,
  Icon,
  IconBadge,
  IconButton,
  ProgressBar,
  ProgressRing,
  RADIUS,
  Row,
  SectionTitle,
  TilePattern,
  Txt,
  type IconName,
  type ToneName,
} from '@/components/ui';
import { CITIES, COUNTRIES, PLACES } from '@/data/world';
import { useAuth } from '@/store/auth';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

function MiniStat({ value, label, icon, tone }: { value: number | string; label: string; icon: IconName; tone: ToneName }) {
  return (
    <Card style={{ flex: 1, padding: 12, gap: 6, alignItems: 'center' }}>
      <IconBadge name={icon} tone={tone} size={36} />
      <Txt variant="title" center style={{ fontSize: 22, lineHeight: 26 }}>{value}</Txt>
      <Txt variant="tiny" dim center numberOfLines={2}>{label}</Txt>
    </Card>
  );
}

export default function Journey() {
  const { t, l, colors, lang } = useSettings();
  const { session } = useAuth();
  const progress = useProgress();

  const hour = new Date().getHours();
  const greet = hour < 12 ? t('goodMorning') : hour < 18 ? t('goodAfternoon') : t('goodEvening');
  const firstName = session?.user.name.split(' ')[0] ?? t('traveler');

  const city = CITIES[progress.currentCityId ?? 'istanbul'];
  const stats = progress.cityStats(city);
  const acts = progress.activityStats(city);
  const started = !!progress.started[city.id];
  const done = !!progress.completed[city.id];
  const gems = Object.keys(progress.visits).filter((id) => PLACES[id]?.gem).length;

  const go = () => {
    if (!started) progress.startCity(city.id);
    router.push(`/city/${city.id}`);
  };

  return (
    <Screen>
      {/* Top bar */}
      <Row gap={12}>
        <View style={{ flex: 1, gap: 0 }}>
          <Txt variant="small" dim>{greet}{lang === 'ar' ? '،' : ','}</Txt>
          <Txt variant="title">{firstName} ✈️</Txt>
        </View>
        <IconButton kind="surface" accessibilityLabel="settings" onPress={() => router.navigate('/settings')}>
          {session ? (
            <Txt variant="h2" center color={colors.primary}>{session.user.name[0]?.toUpperCase()}</Txt>
          ) : (
            <Icon name="person" size={20} color={colors.primary} />
          )}
        </IconButton>
      </Row>

      {/* Hero: the "bags at the hotel, here we go" moment */}
      <View style={{ paddingBottom: EDGE }}>
        <View style={{ position: 'absolute', left: 0, right: 0, top: EDGE, bottom: 0, borderRadius: RADIUS.xl, backgroundColor: city.colors[0] }} />
        <View style={{ position: 'absolute', left: 0, right: 0, top: EDGE, bottom: 0, borderRadius: RADIUS.xl, backgroundColor: alpha('#000000', 0.3) }} />
        <LinearGradient
          colors={city.colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ borderRadius: RADIUS.xl, padding: 20, gap: 16, overflow: 'hidden' }}
        >
          <TilePattern color="#FFFFFF" opacity={0.4} gold="#FFD27A" />
          <Txt style={{ position: 'absolute', right: -14, top: -18, fontSize: 140, lineHeight: 170, opacity: 0.18 }}>{city.emoji}</Txt>
          <View style={{ gap: 4 }}>
            <Txt variant="label" color="rgba(255,255,255,0.8)">
              {city.emoji} {l(city.name)}
            </Txt>
            <Txt variant="display" color="#fff">
              {started ? l(city.tagline) : t('heroTitle')}
            </Txt>
            {!started && <Txt color="rgba(255,255,255,0.9)">{t('heroSub')}</Txt>}
          </View>
          <Row gap={14}>
            <ProgressRing pct={stats.pct} size={70} stroke={8} color="#fff" track="rgba(255,255,255,0.25)">
              <Txt color="#fff" center variant="h3">{Math.round(stats.pct * 100)}%</Txt>
            </ProgressRing>
            <View style={{ flex: 1, gap: 6 }}>
              <Txt variant="h3" color="#fff">
                {t('ofTotal', { done: stats.done, total: stats.total })} · {t('placesN', { n: stats.total })}
              </Txt>
              <ProgressBar pct={stats.pct} color="#fff" track="rgba(255,255,255,0.22)" height={10} />
            </View>
          </Row>
          <Button
            title={done ? t('completed') + ' 🏆' : started ? t('continueJourney') : t('startJourney')}
            icon={started ? 'navigate' : 'rocket'}
            kind="secondary"
            color={city.colors[0]}
            onPress={go}
          />
        </LinearGradient>
      </View>

      {/* Quick stats */}
      <Row gap={10}>
        <MiniStat value={stats.done} label={t('placesVisited')} icon="checkmark-done" tone="success" />
        <MiniStat value={gems} label={t('gemsFound')} icon="diamond" tone="gem" />
        <MiniStat value={acts.done} label={t('activitiesCount')} icon="flash" tone="accent" />
      </Row>

      {/* Things to do teaser */}
      {!!city.activities?.length && (
        <Bouncy onPress={() => router.push(`/city/${city.id}?tab=activities`)}>
          <Card tone="accent" style={{ gap: 10 }}>
            <Row gap={12}>
              <IconBadge emoji="🪂" tone="accent" size={48} />
              <View style={{ flex: 1, gap: 2 }}>
                <Txt variant="h3">{t('tabActivities')} · {l(city.name)}</Txt>
                <Txt variant="small" dim>{t('activitiesTeaser', { n: city.activities.length })}</Txt>
              </View>
              <Icon name="chevron-forward" color={colors.accent} />
            </Row>
            <ProgressBar pct={acts.total ? acts.done / acts.total : 0} color={colors.accent} height={10} track={alpha(colors.accent, 0.15)} />
          </Card>
        </Bouncy>
      )}

      <SectionTitle title={t('yourWorld')} emoji="🌍" />

      {COUNTRIES.map((country) => {
        const open = country.cityIds.length > 0;
        return (
          <Card key={country.id} style={{ gap: 12, opacity: open ? 1 : 0.72 }}>
            <Row gap={12}>
              <IconBadge emoji={country.flag} tone={open ? 'primary' : 'cobalt'} size={44} />
              <Txt variant="h2" style={{ flex: 1 }}>
                {l(country.name)}
              </Txt>
              {!open && (
                <Row gap={4} style={{ backgroundColor: colors.surfaceAlt, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 }}>
                  <Icon name="lock-closed" size={12} color={colors.textDim} />
                  <Txt variant="tiny" dim>{t('comingSoon')}</Txt>
                </Row>
              )}
            </Row>

            {country.cityIds.map((id) => {
              const c = CITIES[id];
              const s = progress.cityStats(c);
              const cityDone = !!progress.completed[id];
              return (
                <Bouncy
                  key={id}
                  onPress={() => {
                    if (!progress.started[id]) progress.startCity(id);
                    router.push(`/city/${id}`);
                  }}
                >
                  <Card flat style={{ backgroundColor: colors.surfaceAlt, padding: 12, gap: 10 }}>
                    <Row gap={10}>
                      <Txt style={{ fontSize: 26, lineHeight: 32 }}>{c.emoji}</Txt>
                      <View style={{ flex: 1 }}>
                        <Txt variant="h3">{l(c.name)}</Txt>
                        <Txt variant="small" dim>
                          {cityDone ? t('completed') + ' 🏆' : t('ofTotal', { done: s.done, total: s.total })}
                        </Txt>
                      </View>
                      <Icon name="chevron-forward" color={colors.textDim} />
                    </Row>
                    <ProgressBar pct={s.pct} color={cityDone ? colors.success : colors.primary} height={10} track={colors.surface} />
                  </Card>
                </Bouncy>
              );
            })}

            {country.upcoming.length > 0 && (
              <View style={{ gap: 8 }}>
                <Txt variant="label" dim>{t('comingNext')}</Txt>
                <Row gap={6} style={{ flexWrap: 'wrap' }}>
                  {country.upcoming.map((u, i) => (
                    <Row
                      key={i}
                      gap={4}
                      style={{ borderWidth: 2, borderColor: colors.border, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4 }}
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
