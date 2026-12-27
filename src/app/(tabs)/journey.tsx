import { router } from 'expo-router';
import { View } from 'react-native';
import { BosphorusPoster } from '@/components/illustrations/BosphorusPoster';
import { Grid, useWide } from '@/components/layout';
import { PlaceCard } from '@/components/PlaceCard';
import { Screen } from '@/components/Screen';
import { Barcode, Board, Bouncy, BRAND, Button, Card, Icon, PageHeader, Pill, ProgressBar, Row, SectionTitle, Stamp, Ticket, Txt } from '@/components/ui';
import { CITIES, COUNTRIES, PLACES } from '@/data/world';
import { useAuth } from '@/store/auth';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

const greetingKey = (hour: number) => (hour < 12 ? 'goodMorning' : hour < 18 ? 'goodAfternoon' : 'goodEvening');

/** One printed field on the boarding pass. */
function Field({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flex: 1 }}>
      <Txt variant="small" dim>
        {label}
      </Txt>
      <Txt variant="h2" numberOfLines={1}>
        {value}
      </Txt>
    </View>
  );
}

/** The way into the trip plan: an invitation at first, then the next stop. */
function PlanCard() {
  const { t, l } = useSettings();
  const { plan, visits } = useProgress();
  const stops = plan?.legs.flatMap((leg) => leg.days.flatMap((d, i) => d.stops.map((id) => ({ day: i + 1, place: PLACES[id] })))) ?? [];
  const next = stops.find((s) => s.place && !visits[s.place.id]);
  const title = !plan ? t('planTitle') : next ? l(next.place.name) : t('planAllDone');
  return (
    <Bouncy onPress={() => router.navigate('/plan')} accessibilityLabel={t(plan ? 'planOpen' : 'planTitle')}>
      <Row gap={16} style={{ backgroundColor: BRAND.saffron, borderRadius: 20, padding: 20 }}>
        <Stamp emoji="🗓️" size="md" tone="primary" />
        <View style={{ flex: 1, gap: 2 }}>
          {next && (
            <Txt variant="label" color={BRAND.ink}>
              {t('planNext')} · {t('planDayN', { n: next.day })}
            </Txt>
          )}
          <Txt variant="title" color={BRAND.ink}>
            {title}
          </Txt>
          {!plan && <Txt color={BRAND.ink}>{t('planSub')}</Txt>}
        </View>
        <Icon name="arrow-forward" size={26} color={BRAND.ink} />
      </Row>
    </Bouncy>
  );
}

export default function Journey() {
  const { t, l, colors, isRTL, flip } = useSettings();
  const { session } = useAuth();
  const progress = useProgress();
  const wide = useWide(820);

  const name = session?.user.name.split(' ')[0] ?? t('traveler');
  const city = CITIES[progress.currentCityId ?? 'istanbul'];
  const stats = progress.cityStats(city);
  const acts = progress.activityStats(city);
  const started = !!progress.started[city.id];
  const done = !!progress.completed[city.id];
  const gems = Object.keys(progress.visits).filter((id) => PLACES[id]?.gem && !PLACES[id]?.kind).length;
  const totalGems = city.places.filter((p) => p.gem).length;
  const mustSee = city.places.filter((p) => p.must && !progress.visits[p.id]).slice(0, wide ? 8 : 4);

  const go = () => {
    if (!started) progress.startCity(city.id);
    router.push(`/city/${city.id}`);
  };

  return (
    <Screen>
      <PageHeader title={`${t(greetingKey(new Date().getHours()))}${isRTL ? '، ' : ', '}${name}!`} />

      {/* Your boarding pass */}
      <Ticket
        row={wide}
        r={wide ? 16 : 12}
        color={BRAND.ultra}
        stubColor={colors.surface}
        stubStyle={wide ? { width: 340 } : undefined}
        style={{ borderRadius: wide ? 28 : 20 }}
        main={
          <View style={{ flexGrow: 1, flexDirection: wide ? (flip ? 'row-reverse' : 'row') : 'column-reverse', minHeight: wide ? 420 : undefined }}>
            <View style={{ flex: wide ? 1 : undefined, padding: wide ? 44 : 22, gap: 14, justifyContent: 'center' }}>
              <Txt variant="hero" color="#fff" style={wide ? undefined : { fontSize: 36, lineHeight: 40 }}>
                {started ? l(city.tagline) : t('heroTitle')}
              </Txt>
              {!started && (
                <Txt color="#fff" style={{ fontSize: 18, lineHeight: 26 }}>
                  {t('heroSub')}
                </Txt>
              )}
              <Button
                title={done ? t('completed') : started ? t('continueJourney') : t('startJourney')}
                kind="accent"
                size="lg"
                iconEnd={done ? 'trophy' : 'arrow-forward'}
                onPress={go}
                style={{ alignSelf: wide ? 'flex-start' : 'stretch', marginTop: 6, paddingHorizontal: 28 }}
              />
            </View>
            <View style={wide ? { flex: 1.1 } : { height: 190 }}>
              <BosphorusPoster />
            </View>
          </View>
        }
        stub={
          <View style={{ flexGrow: 1, padding: wide ? 28 : 20, gap: 16 }}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Txt variant="label" dim>
                {t('boardingPass')}
              </Txt>
              {!wide && <Barcode seed={city.id} height={22} />}
            </Row>
            <Txt variant="hero" color={colors.primary} style={{ fontSize: 72, lineHeight: 76, letterSpacing: -2 }}>
              {city.code}
            </Txt>
            <Row gap={12} style={{ alignItems: 'flex-start' }}>
              <Field label={t('destination')} value={l(city.name)} />
              <Field label={t('placesVisited')} value={`${stats.done}/${stats.total}`} />
            </Row>
            <ProgressBar pct={stats.pct} tone={done ? 'good' : 'brand'} height={18} />
            {wide && (
              <>
                <View style={{ flexGrow: 1 }} />
                <Barcode seed={city.id} height={48} />
              </>
            )}
          </View>
        }
      />

      <PlanCard />

      <Board
        items={[
          { label: t('placesVisited'), value: `${stats.done}/${stats.total}` },
          { label: t('gemsFound'), value: `${gems}/${totalGems}` },
          { label: t('activitiesCount'), value: `${acts.done}/${acts.total}` },
          { label: t('citiesDone'), value: Object.keys(progress.completed).length },
        ]}
      />

      {mustSee.length > 0 && (
        <>
          <SectionTitle title={t('startHere')} />
          <Grid min={300} max={4} gap={12}>
            {mustSee.map((p) => (
              <PlaceCard key={p.id} place={p} />
            ))}
          </Grid>
        </>
      )}

      {!!city.activities?.length && (
        <Bouncy onPress={() => router.push(`/city/${city.id}?tab=activities`)} accessibilityLabel={t('tabActivities')} style={{ marginTop: 14 }}>
          <View
            style={{
              backgroundColor: BRAND.orange,
              borderRadius: 20,
              padding: wide ? 36 : 22,
              gap: 18,
              flexDirection: wide ? (flip ? 'row-reverse' : 'row') : 'column',
              alignItems: wide ? 'center' : 'stretch',
            }}
          >
            <View style={{ flex: wide ? 1 : undefined, gap: 6 }}>
              <Row gap={10}>
                <Txt variant="display" color={BRAND.ink}>
                  {t('tabActivities')}
                </Txt>
                <Icon name="arrow-forward" size={28} color={BRAND.ink} />
              </Row>
              <Txt color={BRAND.ink}>{t('activitiesTeaser', { n: city.activities.length })}</Txt>
            </View>
            <Row gap={wide ? 14 : 8} style={{ justifyContent: wide ? 'flex-end' : 'space-between' }}>
              {(['🪂', '🏹', '🐎', '🤿'] as const).map((e, i) => (
                <View key={e} style={{ transform: [{ rotate: `${[-5, 3, -3, 5][i]}deg` }] }}>
                  <Stamp emoji={e} size={wide ? 'lg' : 'md'} tone={(['primary', 'success', 'must', 'cobalt'] as const)[i]} />
                </View>
              ))}
            </Row>
          </View>
        </Bouncy>
      )}

      <SectionTitle title={t('yourWorld')} />
      <Grid min={400} max={3} gap={14}>
        {COUNTRIES.map((country) => (
          <Card key={country.id} style={{ gap: 16, flexGrow: 1 }}>
            <Row gap={14}>
              <Stamp emoji={country.flag} size="md" tone="primary" />
              <Txt variant="title" style={{ flex: 1 }}>
                {l(country.name)}
              </Txt>
              {!country.cityIds.length && <Pill label={t('comingSoon')} />}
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
                  style={{ gap: 10 }}
                >
                  <Row gap={12}>
                    <Txt variant="h2" color={colors.primary}>
                      {c.code}
                    </Txt>
                    <Txt variant="h3" style={{ flex: 1 }}>
                      {l(c.name)}
                    </Txt>
                    <Txt variant="small" dim>
                      {cityDone ? t('completed') : t('ofTotal', { done: s.done, total: s.total })}
                    </Txt>
                    <Icon name="chevron-forward" size={18} color={colors.textDim} />
                  </Row>
                  <ProgressBar pct={s.pct} tone={cityDone ? 'good' : 'brand'} />
                </Bouncy>
              );
            })}
            {country.upcoming.length > 0 && (
              <Txt variant="small" dim>
                {t('comingNext')}: {country.upcoming.map((u) => l(u)).join(isRTL ? '، ' : ', ')}
              </Txt>
            )}
          </Card>
        ))}
      </Grid>
    </Screen>
  );
}
