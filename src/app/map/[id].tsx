import { router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CityMap, useRouteStart } from '@/components/map/CityMap';
import { CheckButton } from '@/components/PlaceCard';
import { Bouncy, Icon, ProgressBar, Row, Txt } from '@/components/ui';
import { CITIES } from '@/data/world';
import { formatDistance, nearest } from '@/services/geo';
import { useLocation } from '@/store/location';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

/** Full-screen map of a city with the whole smart route drawn on it. */
export default function MapScreen() {
  const { id, focus } = useLocalSearchParams<{ id: string; focus?: string }>();
  const city = CITIES[id ?? ''];
  const { t, l, colors } = useSettings();
  const progress = useProgress();
  const { locating, denied, locate } = useLocation();
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const { start, kind } = useRouteStart(city ?? CITIES.istanbul);

  if (!city) return null;
  const stats = progress.cityStats(city);
  const next = nearest(start, city.places.filter((p) => !progress.visits[p.id]));
  const units = { m: t('m'), km: t('km') };
  const fromLabel = kind === 'here' ? t('fromHere') : kind === 'last' ? t('fromLast') : t('fromCenter');

  const fab = {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <CityMap city={city} places={city.places} height={height} fitKey="full" focusId={focus ?? null} rounded={false} bottomInset={insets.bottom + 130} />

      {/* Top bar */}
      <Row style={[styles.top, { top: insets.top + 10 }]} gap={10}>
        <Bouncy onPress={() => (router.canGoBack() ? router.back() : router.replace(`/city/${city.id}`))} style={fab}>
          <Icon name="arrow-back" />
        </Bouncy>
        <View style={[styles.pill, { backgroundColor: colors.surface }]}>
          <Txt variant="small" style={{ fontWeight: '800' }}>
            {city.emoji} {l(city.name)} · {stats.done}/{stats.total}
          </Txt>
          <View style={{ width: 90 }}>
            <ProgressBar pct={stats.pct} height={4} />
          </View>
        </View>
        <Bouncy onPress={locate} disabled={locating} style={fab}>
          {locating ? <ActivityIndicator color={colors.primary} /> : <Icon name="locate" color={colors.primary} />}
        </Bouncy>
      </Row>

      {/* Next stop card */}
      <View style={[styles.bottom, { bottom: insets.bottom + 14 }]}>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          {next ? (
            <Row gap={12}>
              <Bouncy style={{ flex: 1, gap: 2 }} onPress={() => router.push(`/place/${next.place.id}`)}>
                <Row gap={6}>
                  <Icon name="navigate-circle" size={16} color={colors.accent} />
                  <Txt variant="label" color={colors.accent}>{t('closestNext')}</Txt>
                </Row>
                <Txt variant="h2" numberOfLines={1}>{l(next.place.name)}</Txt>
                <Txt variant="small" dim>
                  {formatDistance(next.km, units)} {fromLabel}
                </Txt>
              </Bouncy>
              <CheckButton placeId={next.place.id} size={44} />
            </Row>
          ) : (
            <Txt variant="h2" center>🏆 {t('allVisited')}</Txt>
          )}
          {denied && <Txt variant="small" color={colors.danger}>{t('locationDenied')}</Txt>}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  top: { position: 'absolute', left: 14, right: 14, justifyContent: 'space-between', zIndex: 1000 },
  pill: { flexShrink: 1, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8, alignItems: 'center', gap: 4 },
  bottom: { position: 'absolute', left: 14, right: 14, alignItems: 'center', zIndex: 1000 },
  card: { width: '100%', maxWidth: 520, borderRadius: 22, padding: 14, borderWidth: StyleSheet.hairlineWidth, gap: 6 },
});
