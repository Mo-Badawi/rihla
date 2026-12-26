import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { ActivitiesView } from '@/components/ActivitiesView';
import { CityMap } from '@/components/map/CityMap';
import { CheckButton, PlaceCard } from '@/components/PlaceCard';
import { HeroHeader, HeroPill, Screen } from '@/components/Screen';
import {
  alpha,
  Bouncy,
  Button,
  Card,
  Chip,
  Icon,
  IconBadge,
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
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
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
    () => (view === 'route' ? planRoute(start, filtered.filter((p) => !progress.visits[p.id])) : []),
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

  const header = (
    <HeroHeader
      colors={city.colors}
      fallback="/journey"
      watermark={<Txt style={{ fontSize: 170, lineHeight: 200 }}>{city.emoji}</Txt>}
      right={
        progress.completed[city.id] ? (
          <HeroPill>
            <Txt variant="small" color="#fff">🏆 {t('completed')}</Txt>
          </HeroPill>
        ) : undefined
      }
    >
      <Row gap={16}>
        <View style={{ flex: 1, gap: 4 }}>
          <Txt variant="hero" color="#fff">{l(city.name)}</Txt>
          <Txt color="rgba(255,255,255,0.9)">{l(city.tagline)}</Txt>
        </View>
        <ProgressRing pct={stats.pct} size={88} stroke={9} color="#fff" track="rgba(255,255,255,0.25)">
          <Txt color="#fff" center variant="title" style={{ fontSize: 22, lineHeight: 26 }}>{stats.done}</Txt>
          <Txt color="rgba(255,255,255,0.85)" center variant="tiny">/ {stats.total}</Txt>
        </ProgressRing>
      </Row>
    </HeroHeader>
  );

  return (
    <Screen header={header} edges={['bottom']}>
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
          {/* Closest next stop */}
          {next ? (
            <Card tone="accent" style={{ gap: 12 }}>
              <Row style={{ justifyContent: 'space-between' }}>
                <Row gap={6} style={{ flexShrink: 1 }}>
                  <Icon name="navigate-circle" size={20} color={colors.accent} />
                  <Txt variant="label" color={colors.accent}>{t('closestNext')}</Txt>
                </Row>
                <Bouncy onPress={locate} disabled={locating} accessibilityLabel={t('useMyLocation')}>
                  <Row gap={4} style={{ backgroundColor: colors.surface, borderRadius: 999, borderWidth: 2, borderColor: colors.border, paddingHorizontal: 10, paddingVertical: 4 }}>
                    {locating ? <ActivityIndicator size="small" color={colors.primary} /> : <Icon name="locate" size={14} color={colors.primary} />}
                    <Txt variant="tiny" color={colors.primary}>
                      {locating ? t('locating') : t('useMyLocation')}
                    </Txt>
                  </Row>
                </Bouncy>
              </Row>
              <Row gap={12}>
                <Bouncy style={{ flex: 1, gap: 2 }} onPress={() => router.push(`/place/${next.place.id}`)}>
                  <Txt variant="h2">{l(next.place.name)}</Txt>
                  <Txt variant="small" dim>
                    📍 {formatDistance(next.km, units)} {startLabel}
                  </Txt>
                </Bouncy>
                <CheckButton placeId={next.place.id} size={46} />
              </Row>
              {denied && <Txt variant="small" color={colors.danger}>{t('locationDenied')}</Txt>}
            </Card>
          ) : (
            <Card tone="success" style={{ alignItems: 'center', gap: 6 }}>
              <Txt style={{ fontSize: 40, lineHeight: 48 }}>🏆</Txt>
              <Txt variant="h2" center>{t('allVisited')}</Txt>
            </Card>
          )}

          <SearchBox value={query} onChangeText={setQuery} placeholder={t('search')} />

          {/* Filters */}
          <Row gap={8} style={{ flexWrap: 'wrap' }}>
            <Chip label={t('all')} active={filter === 'all'} onPress={() => setFilter('all')} />
            <Chip label={t('gems')} icon="diamond" tint={colors.gem} active={filter === 'gems'} onPress={() => setFilter('gems')} />
            <Chip label={t('mustSee')} icon="star" tint={colors.mustInk} active={filter === 'must'} onPress={() => setFilter('must')} />
            <Chip label={t('toVisit')} icon="ellipse-outline" active={filter === 'todo'} onPress={() => setFilter('todo')} />
            <Chip label={t('visited')} icon="checkmark-circle" tint={colors.success} active={filter === 'done'} onPress={() => setFilter('done')} />
          </Row>

          <Segmented<View_>
            value={view}
            onChange={setView}
            options={[
              { value: 'districts', label: t('byDistrict'), icon: 'grid' },
              { value: 'route', label: t('smartRoute'), icon: 'git-branch' },
              { value: 'map', label: t('map'), icon: 'map' },
            ]}
          />

          {filtered.length === 0 && (
            <Card style={{ alignItems: 'center', gap: 6 }}>
              <Txt style={{ fontSize: 34, lineHeight: 42 }}>🔍</Txt>
              <Txt dim center>{t('noResults')}</Txt>
            </Card>
          )}

          {view === 'districts' &&
            city.districts.map((d) => {
              const places = filtered.filter((p) => p.districtId === d.id);
              if (!places.length) return null;
              const ds = progress.districtStats(city, d.id);
              const isOpen = !collapsed[d.id];
              const complete = ds.done === ds.total;
              return (
                <View key={d.id} style={{ gap: 10 }}>
                  <Bouncy sound={false} onPress={() => setCollapsed((c) => ({ ...c, [d.id]: isOpen }))} accessibilityLabel={l(d.name)}>
                    <Row gap={12} style={{ paddingTop: 6 }}>
                      <IconBadge emoji={d.emoji} tone={complete ? 'success' : 'primary'} size={44} />
                      <View style={{ flex: 1, gap: 6 }}>
                        <Row style={{ justifyContent: 'space-between' }} gap={8}>
                          <Txt variant="h3" style={{ flexShrink: 1 }}>{l(d.name)}</Txt>
                          <Txt variant="small" color={complete ? colors.success : colors.textDim}>
                            {complete ? '✓ ' : ''}{ds.done}/{ds.total}
                          </Txt>
                        </Row>
                        <ProgressBar pct={ds.total ? ds.done / ds.total : 0} height={8} color={complete ? colors.success : colors.primary} />
                      </View>
                      <Icon name={isOpen ? 'chevron-up' : 'chevron-down'} size={18} color={colors.textDim} />
                    </Row>
                  </Bouncy>
                  {isOpen && places.map((p: Place) => <PlaceCard key={p.id} place={p} />)}
                </View>
              );
            })}

          {view === 'route' && route.length > 0 && (
            <View style={{ gap: 10 }}>
              <Card tone="primary" style={{ gap: 6 }}>
                <Row gap={8}>
                  <Icon name="sparkles" size={16} color={colors.primary} />
                  <Txt variant="small" style={{ flex: 1 }}>{t('routeExplain')}</Txt>
                </Row>
                <Txt variant="small" color={colors.primary}>
                  {t('routeTotal', { km: formatDistance(routeKm, units) })} · {startLabel}
                </Txt>
              </Card>
              {route.map((step, i) => (
                <PlaceCard key={step.place.id} place={step.place} index={i} legKm={step.legKm} />
              ))}
            </View>
          )}

          {view === 'map' && filtered.length > 0 && (
            <View style={{ gap: 12 }}>
              <View style={{ borderRadius: 22, borderWidth: 2, borderColor: colors.border, borderBottomWidth: 4, borderBottomColor: colors.borderStrong, overflow: 'hidden' }}>
                <CityMap city={city} places={filtered} height={460} fitKey={`${filter}|${query}`} />
              </View>
              <Row gap={12} style={{ flexWrap: 'wrap' }}>
                <Legend color={colors.accent} label={t('legendNext')} ring />
                <Legend color="#0F4C5C" label={t('legendStop')} />
                <Legend color={colors.gem} label={t('gem')} />
                <Legend color="#D97706" label={t('must')} />
                <Legend color={colors.success} label={t('visited')} />
              </Row>
              <Txt variant="small" dim>{t('mapNote')}</Txt>
              <Button title={t('fullScreen')} icon="expand" kind="secondary" onPress={() => router.push(`/map/${city.id}`)} />
            </View>
          )}

          {view === 'route' && route.length === 0 && filtered.length > 0 && (
            <Txt dim center style={{ paddingVertical: 24 }}>{t('allVisited')}</Txt>
          )}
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
      <Txt variant="small" color={colors.textDim}>{label}</Txt>
    </Row>
  );
}
