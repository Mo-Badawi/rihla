import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { ActivityIndicator, TextInput, View, type TextStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ActivitiesView } from '@/components/ActivitiesView';
import { CityMap } from '@/components/map/CityMap';
import { CheckButton, PlaceCard } from '@/components/PlaceCard';
import { Screen } from '@/components/Screen';
import { Bouncy, Button, Card, Chip, Icon, ProgressBar, ProgressRing, Row, Segmented, Txt } from '@/components/ui';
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
  const { t, l, colors, flip } = useSettings();
  const progress = useProgress();
  const insets = useSafeAreaInsets();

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

  const locMsg = denied ? t('locationDenied') : '';

  const header = (
    <LinearGradient
      colors={city.colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ paddingTop: insets.top + 8, paddingBottom: 26, paddingHorizontal: 18, marginBottom: 16, borderBottomLeftRadius: 30, borderBottomRightRadius: 30 }}
    >
      <View style={{ width: '100%', maxWidth: 720, alignSelf: 'center', gap: 14 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <Bouncy
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/journey'))}
            style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}
          >
            <Icon name="arrow-back" color="#fff" />
          </Bouncy>
          {progress.completed[city.id] && (
            <View style={{ backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 }}>
              <Txt variant="small" color="#fff" style={{ fontWeight: '800' }}>🏆 {t('completed')}</Txt>
            </View>
          )}
        </Row>
        <Row gap={16}>
          <View style={{ flex: 1, gap: 2 }}>
            <Txt variant="display" color="#fff">{l(city.name)}</Txt>
            <Txt color="rgba(255,255,255,0.88)">{l(city.tagline)}</Txt>
          </View>
          <ProgressRing pct={stats.pct} size={86} stroke={8} color="#fff" track="rgba(255,255,255,0.25)">
            <Txt color="#fff" center style={{ fontWeight: '900', fontSize: 18 }}>{stats.done}</Txt>
            <Txt color="rgba(255,255,255,0.8)" center variant="small" style={{ marginTop: -4 }}>/ {stats.total}</Txt>
          </ProgressRing>
        </Row>
      </View>
    </LinearGradient>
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
          <Card style={{ gap: 12, borderColor: colors.accent + '66', borderWidth: 1.5 }}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Row gap={6}>
                <Icon name="navigate-circle" size={20} color={colors.accent} />
                <Txt variant="label" color={colors.accent}>{t('closestNext')}</Txt>
              </Row>
              <Bouncy onPress={locate} disabled={locating}>
                <Row gap={4}>
                  {locating ? <ActivityIndicator size="small" color={colors.primary} /> : <Icon name="locate" size={16} color={colors.primary} />}
                  <Txt variant="small" color={colors.primary} style={{ fontWeight: '700' }}>
                    {locating ? t('locating') : t('useMyLocation')}
                  </Txt>
                </Row>
              </Bouncy>
            </Row>
            <Row gap={12}>
              <Bouncy style={{ flex: 1, gap: 2 }} onPress={() => router.push(`/place/${next.place.id}`)}>
                <Txt variant="h2">{l(next.place.name)}</Txt>
                <Txt variant="small" dim>
                  {formatDistance(next.km, units)} {startLabel}
                </Txt>
              </Bouncy>
              <CheckButton placeId={next.place.id} size={40} />
            </Row>
            {!!locMsg && <Txt variant="small" color={colors.danger}>{locMsg}</Txt>}
          </Card>
        ) : (
          <Card style={{ alignItems: 'center', gap: 6 }}>
            <Txt style={{ fontSize: 36, lineHeight: 44 }}>🏆</Txt>
            <Txt variant="h2" center>{t('allVisited')}</Txt>
          </Card>
        )}

        {/* Search */}
        <Row style={{ backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: 14, paddingHorizontal: 12 }}>
          <Icon name="search" size={18} color={colors.textDim} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={t('search')}
            placeholderTextColor={colors.textDim}
            style={{ flex: 1, paddingVertical: 12, color: colors.text, fontSize: 15, textAlign: flip ? 'right' : 'left', outlineStyle: 'none' } as unknown as TextStyle}
          />
          {!!query && (
            <Bouncy onPress={() => setQuery('')}>
              <Icon name="close-circle" size={18} color={colors.textDim} />
            </Bouncy>
          )}
        </Row>

        {/* Filters */}
        <Row gap={8} style={{ flexWrap: 'wrap' }}>
          <Chip label={t('all')} active={filter === 'all'} onPress={() => setFilter('all')} />
          <Chip label={t('gems')} icon="diamond" tint={colors.gem} active={filter === 'gems'} onPress={() => setFilter('gems')} />
          <Chip label={t('mustSee')} icon="star" tint={colors.must} active={filter === 'must'} onPress={() => setFilter('must')} />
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
          <Txt dim center style={{ paddingVertical: 24 }}>{t('noResults')}</Txt>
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
                <Bouncy sound={false} onPress={() => setCollapsed((c) => ({ ...c, [d.id]: isOpen }))}>
                  <Row gap={10}>
                    <Txt style={{ fontSize: 24, lineHeight: 30 }}>{d.emoji}</Txt>
                    <View style={{ flex: 1, gap: 5 }}>
                      <Row style={{ justifyContent: 'space-between' }}>
                        <Txt variant="h2" style={{ flexShrink: 1, fontSize: 17 }}>{l(d.name)}</Txt>
                        <Txt variant="small" color={complete ? colors.success : colors.textDim} style={{ fontWeight: '700' }}>
                          {complete ? '✓ ' : ''}{ds.done}/{ds.total}
                        </Txt>
                      </Row>
                      <ProgressBar pct={ds.total ? ds.done / ds.total : 0} height={5} color={complete ? colors.success : colors.accent} />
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
            <Card style={{ backgroundColor: colors.surfaceAlt, gap: 4 }}>
              <Row gap={8}>
                <Icon name="sparkles" size={16} color={colors.accent} />
                <Txt variant="small" style={{ flex: 1 }}>{t('routeExplain')}</Txt>
              </Row>
              <Txt variant="small" dim style={{ fontWeight: '700' }}>
                {t('routeTotal', { km: formatDistance(routeKm, units) })} · {startLabel}
              </Txt>
            </Card>
            {route.map((step, i) => (
              <PlaceCard key={step.place.id} place={step.place} index={i} legKm={step.legKm} />
            ))}
          </View>
        )}
        {view === 'map' && filtered.length > 0 && (
          <View style={{ gap: 10 }}>
            <CityMap city={city} places={filtered} height={460} fitKey={`${filter}|${query}`} />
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
          width: 12,
          height: 12,
          borderRadius: 6,
          backgroundColor: ring ? '#0F4C5C' : color,
          borderWidth: ring ? 3 : 0,
          borderColor: color,
        }}
      />
      <Txt variant="small" color={colors.textDim}>{label}</Txt>
    </Row>
  );
}
