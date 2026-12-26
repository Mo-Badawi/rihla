import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { ActivitiesView } from '@/components/ActivitiesView';
import { CityMap } from '@/components/map/CityMap';
import { CheckButton, PlaceCard } from '@/components/PlaceCard';
import { AppBar, HeroCard, HeroPill, Screen } from '@/components/Screen';
import { Grid, Split, useWide } from '@/components/layout';
import { TreasureMap, type MapStop } from '@/components/TreasureMap';
import {
  alpha,
  Bouncy,
  Button,
  Card,
  Chip,
  Icon,
  IconButton,
  Illustration,
  Pill,
  ProgressBar,
  ProgressRing,
  Row,
  SearchBox,
  Segmented,
  Txt,
} from '@/components/ui';
import type { Place } from '@/data/types';
import { CITIES, PLACES } from '@/data/world';
import { formatDistance, nearest, planRoute, type LatLng } from '@/services/geo';
import { useLocation } from '@/store/location';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

type Filter = 'all' | 'gems' | 'must' | 'todo' | 'done';
type View_ = 'districts' | 'route' | 'map';
type Mode = 'places' | 'activities';

export default function CityScreen() {
  const { id, tab } = useLocalSearchParams<{ id: string; tab?: string }>();
  const city = CITIES[id ?? ''];
  const [mode, setMode] = useState<Mode>(tab === 'activities' ? 'activities' : 'places');
  const { t, l, colors } = useSettings();
  const progress = useProgress();

  const [filter, setFilter] = useState<Filter>('all');
  const [view, setView] = useState<View_>('districts');
  const [query, setQuery] = useState('');
  const wideMap = useWide(900);
  /** The district opened on the treasure map: null = the one you're on, 'all' = every district. */
  const [open, setOpen] = useState<string | null>(null);
  const { here, locating, denied, locate } = useLocation();

  const filtered = useMemo(() => {
    if (!city) return [];
    const q = query.trim().toLocaleLowerCase();
    return city.places.filter((p) => {
      if (filter === 'gems' && !p.gem) return false;
      if (filter === 'must' && !p.must) return false;
      if (filter === 'todo' && progress.visits[p.id]) return false;
      if (filter === 'done' && !progress.visits[p.id]) return false;
      if (q && !Object.values(p.name).some((n) => n.toLocaleLowerCase().includes(q))) return false;
      return true;
    });
  }, [city, filter, query, progress.visits]);

  // Where is the traveller? Real GPS > last check-in > city center.
  const lastId = city ? progress.lastVisitIn(city) : null;
  const start: LatLng = here ?? (lastId ? PLACES[lastId] : (city?.center ?? { lat: 0, lng: 0 }));

  const route = useMemo(
    () =>
      view === 'route'
        ? planRoute(
            start,
            filtered.filter((p) => !progress.visits[p.id]),
          )
        : [],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [view, start.lat, start.lng, filtered, progress.visits],
  );

  if (!city) return null;

  const stats = progress.cityStats(city);
  const unvisited = city.places.filter((p) => !progress.visits[p.id]);

  const startLabel = here ? t('fromHere') : lastId ? t('fromLast') : t('fromCenter');
  const next = nearest(start, unvisited);
  const units = { m: t('m'), km: t('km') };
  const routeKm = route.reduce((s, r) => s + r.legKm, 0);

  // Treasure map stops: completed districts are gold, the first unfinished one is "current".
  const dStats = city.districts.map((d) => progress.districtStats(city, d.id));
  const isComplete = (i: number) => dStats[i].total > 0 && dStats[i].done === dStats[i].total;
  const currentIdx = city.districts.findIndex((_, i) => !isComplete(i));
  const currentId = currentIdx >= 0 ? city.districts[currentIdx].id : null;
  const stops: MapStop[] = city.districts.map((d, i) => ({
    id: d.id,
    emoji: d.emoji,
    label: l(d.name)
      .split(/[:：]/)[0]
      .split(/,|&|،| ve | و/)[0]
      .trim(),
    sub: `${dStats[i].done}/${dStats[i].total}`,
    state: isComplete(i) ? 'completed' : i === currentIdx ? 'current' : 'open',
  }));
  const searching = !!query.trim() || filter !== 'all';
  const openId = open ?? currentId ?? city.districts[0]?.id;
  const shownDistricts = searching || openId === 'all' ? city.districts : city.districts.filter((d) => d.id === openId);

  const bar = (
    <AppBar
      back="/journey"
      title={`${city.emoji} ${l(city.name)}`}
      right={<IconButton name="map" size={40} accessibilityLabel={t('fullScreen')} onPress={() => router.push(`/map/${city.id}`)} />}
    />
  );

  return (
    <Screen bar={bar}>
      <HeroCard colors={city.colors} watermark={<Txt style={{ fontSize: 170, lineHeight: 200 }}>{city.emoji}</Txt>}>
        {progress.completed[city.id] && (
          <HeroPill>
            <Txt variant="small" color="#fff" style={{ fontWeight: '700' }}>
              🏆 {t('completed')}
            </Txt>
          </HeroPill>
        )}
        <Row gap={16}>
          <View style={{ flex: 1, gap: 4 }}>
            <Txt variant="hero" color="#fff">
              {l(city.name)}
            </Txt>
            <Txt color="rgba(255,255,255,0.92)" style={{ fontWeight: '500' }}>
              {l(city.tagline)}
            </Txt>
          </View>
          <ProgressRing pct={stats.pct} size={86} stroke={9} color="#fff" track="rgba(255,255,255,0.25)">
            <Txt color="#fff" center variant="title" style={{ fontSize: 22, lineHeight: 26 }}>
              {stats.done}
            </Txt>
            <Txt color="rgba(255,255,255,0.85)" center variant="tiny">
              / {stats.total}
            </Txt>
          </ProgressRing>
        </Row>
      </HeroCard>

      {!!city.activities?.length && (
        <Segmented<Mode>
          value={mode}
          onChange={setMode}
          options={[
            { value: 'places', label: `${t('tabPlaces')} · ${stats.total}`, icon: 'location' },
            { value: 'activities', label: `${t('tabActivities')} · ${city.activities.length}`, icon: 'flash' },
          ]}
        />
      )}

      {mode === 'activities' ? (
        <ActivitiesView city={city} />
      ) : (
        <>
          <Split
            sideFirst
            sideWidth={380}
            breakpoint={900}
            side={
              <>
                {/* Closest next stop */}
                {next ? (
                  <Card style={{ gap: 12 }}>
                    <Row style={{ justifyContent: 'space-between' }}>
                      <Txt variant="label" color={colors.accent}>
                        🧭 {t('closestNext')}
                      </Txt>
                      <Bouncy onPress={locate} disabled={locating} accessibilityLabel={t('useMyLocation')}>
                        <Row gap={5} style={{ borderRadius: 999, borderWidth: 2, borderColor: colors.border, paddingHorizontal: 10, paddingVertical: 4 }}>
                          {locating ? <ActivityIndicator size="small" color={colors.primary} /> : <Icon name="locate" size={14} color={colors.primary} />}
                          <Txt variant="tiny" color={colors.primary} style={{ fontWeight: '700' }}>
                            {locating ? t('locating') : t('useMyLocation')}
                          </Txt>
                        </Row>
                      </Bouncy>
                    </Row>
                    <Row gap={12}>
                      <Bouncy style={{ flex: 1, gap: 3 }} onPress={() => router.push(`/place/${next.place.id}`)} accessibilityLabel={l(next.place.name)}>
                        <Txt variant="h2">{l(next.place.name)}</Txt>
                        <Txt variant="small" dim>
                          📍 {formatDistance(next.km, units)} {startLabel}
                        </Txt>
                      </Bouncy>
                      <CheckButton placeId={next.place.id} size={48} />
                    </Row>
                    {denied && (
                      <Txt variant="small" color={colors.danger}>
                        {t('locationDenied')}
                      </Txt>
                    )}
                  </Card>
                ) : (
                  <Card tone="must" style={{ alignItems: 'center', gap: 8 }}>
                    <Illustration emoji="🏆" size="lg" glaze={3} />
                    <Txt variant="h2" center>
                      {t('allVisited')}
                    </Txt>
                  </Card>
                )}

                <SearchBox value={query} onChangeText={setQuery} placeholder={t('search')} />

                <Row gap={8} style={{ flexWrap: 'wrap' }}>
                  <Chip label={t('all')} active={filter === 'all'} onPress={() => setFilter('all')} />
                  <Chip label={t('gems')} icon="diamond" tone="gem" active={filter === 'gems'} onPress={() => setFilter('gems')} />
                  <Chip label={t('mustSee')} icon="star" tone="must" active={filter === 'must'} onPress={() => setFilter('must')} />
                  <Chip label={t('toVisit')} icon="ellipse-outline" active={filter === 'todo'} onPress={() => setFilter('todo')} />
                  <Chip label={t('visited')} icon="checkmark-circle" tone="success" active={filter === 'done'} onPress={() => setFilter('done')} />
                </Row>

                <Segmented<View_>
                  value={view}
                  onChange={setView}
                  options={[
                    { value: 'districts', label: t('byDistrict'), icon: 'map' },
                    { value: 'route', label: t('smartRoute'), icon: 'git-branch' },
                    { value: 'map', label: t('map'), icon: 'navigate' },
                  ]}
                />

                {view === 'districts' && (
                  <>
                    {!searching && (
                      <>
                        <TreasureMap title={l(city.name)} stops={stops} selected={openId === 'all' ? null : openId} onSelect={setOpen} />
                        <Row gap={8} style={{ justifyContent: 'space-between' }}>
                          <Txt variant="small" dim style={{ flex: 1 }}>
                            {t('tapDistrict')}
                          </Txt>
                          <Chip label={t('allDistricts')} icon="list" active={openId === 'all'} onPress={() => setOpen(openId === 'all' ? null : 'all')} />
                        </Row>
                      </>
                    )}
                  </>
                )}
              </>
            }
            main={
              <>
                {filtered.length === 0 && (
                  <Card style={{ alignItems: 'center', gap: 8 }}>
                    <Illustration emoji="🔍" size="md" />
                    <Txt dim center>
                      {t('noResults')}
                    </Txt>
                  </Card>
                )}

                {view === 'districts' && (
                  <>
                    {shownDistricts.map((d) => {
                      const places = filtered.filter((p) => p.districtId === d.id);
                      if (!places.length) return null;
                      const ds = progress.districtStats(city, d.id);
                      const complete = ds.done === ds.total;
                      return (
                        <View key={d.id} style={{ gap: 10 }}>
                          <Row gap={12} style={{ paddingTop: 4 }}>
                            <Illustration emoji={d.emoji} size="sm" />
                            <View style={{ flex: 1, gap: 6 }}>
                              <Row style={{ justifyContent: 'space-between' }} gap={8}>
                                <Txt variant="h3" style={{ flexShrink: 1 }}>
                                  {l(d.name)}
                                </Txt>
                                <Pill label={`${complete ? '✓ ' : ''}${ds.done}/${ds.total}`} tone={complete ? 'success' : 'muted'} />
                              </Row>
                              <ProgressBar pct={ds.total ? ds.done / ds.total : 0} height={8} tone={complete ? 'good' : 'brand'} />
                            </View>
                          </Row>
                          <Grid min={320} max={3} gap={10}>
                            {places.map((p: Place) => (
                              <PlaceCard key={p.id} place={p} />
                            ))}
                          </Grid>
                        </View>
                      );
                    })}
                  </>
                )}

                {view === 'route' && route.length > 0 && (
                  <View style={{ gap: 10 }}>
                    <Card tone="primary" style={{ gap: 6 }}>
                      <Row gap={8}>
                        <Icon name="sparkles" size={16} color={colors.primary} />
                        <Txt variant="small" style={{ flex: 1 }}>
                          {t('routeExplain')}
                        </Txt>
                      </Row>
                      <Txt variant="small" color={colors.primary} style={{ fontWeight: '700' }}>
                        {t('routeTotal', { km: formatDistance(routeKm, units) })} · {startLabel}
                      </Txt>
                    </Card>
                    <Grid min={320} max={3} gap={10}>
                      {route.map((step, i) => (
                        <PlaceCard key={step.place.id} place={step.place} index={i} legKm={step.legKm} />
                      ))}
                    </Grid>
                  </View>
                )}

                {view === 'map' && filtered.length > 0 && (
                  <View style={{ gap: 12 }}>
                    <View
                      style={{
                        borderRadius: 28,
                        borderWidth: 2,
                        borderColor: colors.border,
                        borderBottomWidth: 4,
                        borderBottomColor: colors.borderStrong,
                        overflow: 'hidden',
                      }}
                    >
                      <CityMap city={city} places={filtered} height={wideMap ? 640 : 460} fitKey={`${filter}|${query}`} />
                    </View>
                    <Row gap={12} style={{ flexWrap: 'wrap' }}>
                      <Legend color={colors.accent} label={t('legendNext')} ring />
                      <Legend color="#005A62" label={t('legendStop')} />
                      <Legend color={colors.gem} label={t('gem')} />
                      <Legend color="#C48000" label={t('must')} />
                      <Legend color={colors.success} label={t('visited')} />
                    </Row>
                    <Txt variant="small" dim>
                      {t('mapNote')}
                    </Txt>
                    <Button title={t('fullScreen')} icon="expand" kind="ghost" onPress={() => router.push(`/map/${city.id}`)} />
                  </View>
                )}

                {view === 'route' && route.length === 0 && filtered.length > 0 && (
                  <Txt dim center style={{ paddingVertical: 24 }}>
                    {t('allVisited')}
                  </Txt>
                )}
              </>
            }
          />
        </>
      )}
    </Screen>
  );
}

function Legend({ color, label, ring }: { color: string; label: string; ring?: boolean }) {
  const { colors } = useSettings();
  return (
    <Row gap={6}>
      <View
        style={{
          width: 14,
          height: 14,
          borderRadius: 7,
          backgroundColor: ring ? '#005A62' : color,
          borderWidth: ring ? 3 : 2,
          borderColor: ring ? color : alpha('#FFFFFF', 0.9),
        }}
      />
      <Txt variant="small" color={colors.textDim}>
        {label}
      </Txt>
    </Row>
  );
}
