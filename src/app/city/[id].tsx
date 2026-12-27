import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { ActivitiesView } from '@/components/ActivitiesView';
import { shortName } from '@/components/format';
import { CityMap } from '@/components/map/CityMap';
import { CheckButton, PlaceCard } from '@/components/PlaceCard';
import { AppBar, Cover, Screen, ThemeToggle } from '@/components/Screen';
import { BosphorusPoster } from '@/components/illustrations/BosphorusPoster';
import { Grid, Split, useLayout, useWide } from '@/components/layout';
import { DistrictLine, type LineStop } from '@/components/DistrictLine';
import {
  Barcode,
  Bouncy,
  BRAND,
  Button,
  Card,
  Chip,
  Icon,
  IconButton,
  Pill,
  ProgressBar,
  Row,
  SearchBox,
  Segmented,
  Stamp,
  Tag,
  Ticket,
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
  const { lg } = useLayout();
  /** The district opened on the metro line: null = the one you're on, 'all' = every district. */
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

  // Metro line stops: the first unfinished district is "current".
  const dStats = city.districts.map((d) => progress.districtStats(city, d.id));
  const isComplete = (i: number) => dStats[i].total > 0 && dStats[i].done === dStats[i].total;
  const currentIdx = city.districts.findIndex((_, i) => !isComplete(i));
  const currentId = currentIdx >= 0 ? city.districts[currentIdx].id : null;
  const stops: LineStop[] = city.districts.map((d, i) => ({
    id: d.id,
    emoji: d.emoji,
    label: shortName(l(d.name)),
    done: dStats[i].done,
    total: dStats[i].total,
    state: isComplete(i) ? 'completed' : i === currentIdx ? 'current' : 'open',
  }));
  const searching = !!query.trim() || filter !== 'all';
  const openId = open ?? currentId ?? city.districts[0]?.id;
  const shownDistricts = searching || openId === 'all' ? city.districts : city.districts.filter((d) => d.id === openId);

  const bar = (
    <AppBar
      back="/journey"
      title={l(city.name)}
      right={
        <>
          <IconButton name="map" size={42} accessibilityLabel={t('fullScreen')} onPress={() => router.push(`/map/${city.id}`)} />
          {lg && <ThemeToggle />}
        </>
      }
    />
  );

  return (
    <Screen bar={bar}>
      <Cover color={BRAND.ultra} art={<BosphorusPoster />}>
        {progress.completed[city.id] && <Tag label={t('completed')} icon="trophy" color={BRAND.ink} bg={BRAND.saffron} />}
        <Txt variant="hero" color="#fff" style={wideMap ? { fontSize: 76, lineHeight: 80 } : undefined}>
          {l(city.name)}
        </Txt>
        <Txt color="#fff" style={{ fontSize: 18, lineHeight: 26 }}>
          {l(city.tagline)}
        </Txt>
        <View style={{ gap: 8, maxWidth: 460 }}>
          <ProgressBar pct={stats.pct} tone="saffron" height={18} track="rgba(255,255,255,0.7)" />
          <Txt variant="small" color="#fff">
            {t('placesVisited')}: {stats.done}/{stats.total}
          </Txt>
        </View>
        {city.planning && (
          <Button
            title={t(progress.plan ? 'planOpen' : 'planTitle')}
            icon="calendar"
            kind="accent"
            onPress={() => router.navigate('/plan')}
            style={{ alignSelf: 'flex-start' }}
          />
        )}
      </Cover>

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
            gap={wideMap ? 32 : 18}
            side={
              <>
                {/* Closest next stop */}
                {next ? (
                  <Ticket
                    color={BRAND.saffron}
                    dot={BRAND.ink}
                    main={
                      <View style={{ padding: 20, paddingBottom: 16, gap: 10 }}>
                        <Txt variant="label" color={BRAND.ink}>
                          {t('closestNext')}
                        </Txt>
                        <Row gap={12}>
                          <Bouncy style={{ flex: 1, gap: 4 }} onPress={() => router.push(`/place/${next.place.id}`)} accessibilityLabel={l(next.place.name)}>
                            <Txt variant="title" color={BRAND.ink}>
                              {l(next.place.name)}
                            </Txt>
                            <Txt variant="small" color={BRAND.ink}>
                              {formatDistance(next.km, units)} {startLabel}
                            </Txt>
                          </Bouncy>
                          <CheckButton placeId={next.place.id} size={50} ink />
                        </Row>
                        {denied && (
                          <Txt variant="small" color={BRAND.ink} style={{ fontWeight: '600' }}>
                            {t('locationDenied')}
                          </Txt>
                        )}
                      </View>
                    }
                    stub={
                      <Bouncy onPress={locate} disabled={locating} accessibilityLabel={t('useMyLocation')}>
                        <Row gap={8} style={{ minHeight: 52, justifyContent: 'space-between', paddingHorizontal: 20 }}>
                          <Row gap={7}>
                            {locating ? <ActivityIndicator size="small" color={BRAND.ink} /> : <Icon name="locate" size={18} color={BRAND.ink} />}
                            <Txt variant="label" color={BRAND.ink}>
                              {locating ? t('locating') : t('useMyLocation')}
                            </Txt>
                          </Row>
                          <Barcode seed={next.place.id} height={22} color={BRAND.ink} />
                        </Row>
                      </Bouncy>
                    }
                  />
                ) : (
                  <Card tone="must" style={{ alignItems: 'center', gap: 12 }}>
                    <Stamp emoji="🏆" size="lg" tone="must" />
                    <Txt variant="h2" center>
                      {t('allVisited')}
                    </Txt>
                  </Card>
                )}

                {view === 'districts' && !searching && (
                  <>
                    <DistrictLine vertical={wideMap} stops={stops} selected={openId === 'all' ? null : openId} onSelect={setOpen} />
                    <Row gap={8} style={{ justifyContent: 'space-between' }}>
                      <Txt variant="small" dim style={{ flex: 1 }}>
                        {t('tapDistrict')}
                      </Txt>
                      <Chip label={t('allDistricts')} icon="list" active={openId === 'all'} onPress={() => setOpen(openId === 'all' ? null : 'all')} />
                    </Row>
                  </>
                )}
              </>
            }
            main={
              <>
                <SearchBox value={query} onChangeText={setQuery} placeholder={t('search')} />

                <Row gap={8} style={{ flexWrap: 'wrap' }}>
                  <Chip label={t('all')} active={filter === 'all'} onPress={() => setFilter('all')} />
                  <Chip label={t('gems')} icon="diamond" active={filter === 'gems'} onPress={() => setFilter('gems')} />
                  <Chip label={t('mustSee')} icon="star" active={filter === 'must'} onPress={() => setFilter('must')} />
                  <Chip label={t('toVisit')} icon="ellipse-outline" active={filter === 'todo'} onPress={() => setFilter('todo')} />
                  <Chip label={t('visited')} icon="checkmark-circle" active={filter === 'done'} onPress={() => setFilter('done')} />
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

                {filtered.length === 0 && (
                  <Card style={{ alignItems: 'center', gap: 8 }}>
                    <Stamp emoji="🔍" size="md" />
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
                        <View key={d.id} style={{ gap: 16 }}>
                          <Row gap={16} style={{ paddingTop: 4 }}>
                            <Stamp emoji={d.emoji} size="md" />
                            <View style={{ flex: 1, gap: 6 }}>
                              <Row style={{ justifyContent: 'space-between' }} gap={8}>
                                <Txt variant="title" style={{ flexShrink: 1 }}>
                                  {l(d.name)}
                                </Txt>
                                <Pill label={`${complete ? '✓ ' : ''}${ds.done}/${ds.total}`} tone={complete ? 'success' : 'muted'} />
                              </Row>
                              <ProgressBar pct={ds.total ? ds.done / ds.total : 0} height={14} tone={complete ? 'good' : 'brand'} />
                            </View>
                          </Row>
                          <Grid min={300} max={5} gap={12}>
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
                      <Txt variant="small" color={colors.primaryInk} style={{ fontWeight: '600' }}>
                        {t('routeTotal', { km: formatDistance(routeKm, units) })} · {startLabel}
                      </Txt>
                    </Card>
                    <Grid min={300} max={5} gap={12}>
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
                        borderRadius: 20,
                        overflow: 'hidden',
                      }}
                    >
                      <CityMap city={city} places={filtered} height={wideMap ? 640 : 460} fitKey={`${filter}|${query}`} />
                    </View>
                    <Row gap={12} style={{ flexWrap: 'wrap' }}>
                      <Legend color={colors.accent} label={t('legendNext')} ring />
                      <Legend color={BRAND.ultra} label={t('legendStop')} />
                      <Legend color={colors.gem} label={t('gem')} />
                      <Legend color={BRAND.saffron} label={t('must')} />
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
          backgroundColor: ring ? BRAND.ultra : color,
          borderWidth: ring ? 3 : 2,
          borderColor: ring ? color : '#FFFFFF',
        }}
      />
      <Txt variant="small" color={colors.textDim}>
        {label}
      </Txt>
    </Row>
  );
}
