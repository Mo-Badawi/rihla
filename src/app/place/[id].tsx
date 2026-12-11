import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, TextInput, View, type TextStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CATEGORY_ICON, formatMinutes, priceLabel } from '@/components/format';
import { Screen } from '@/components/Screen';
import { Bouncy, Button, Card, Icon, Row, Tag, Txt, type IconName } from '@/components/ui';
import { PLACES, cityOfPlace } from '@/data/world';
import { directionsUrl, formatDistance, nearest } from '@/services/geo';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

function Info({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  const { colors } = useSettings();
  return (
    <View style={{ flex: 1, backgroundColor: colors.surface, borderRadius: 16, padding: 12, gap: 4, borderWidth: 1, borderColor: colors.border }}>
      <Icon name={icon} size={18} color={colors.primary} />
      <Txt variant="small" dim>{label}</Txt>
      <Txt variant="h2" style={{ fontSize: 15 }}>{value}</Txt>
    </View>
  );
}

/** Your memory of the place. Saved when the field loses focus. */
function NoteEditor({ placeId, initial }: { placeId: string; initial: string }) {
  const { t, colors, flip } = useSettings();
  const { setNote } = useProgress();
  const [note, setLocal] = useState(initial);
  const [lastSaved, setLastSaved] = useState(initial);
  const [saved, setSaved] = useState(false);

  const save = () => {
    if (note === lastSaved) return;
    setNote(placeId, note);
    setLastSaved(note);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <View style={{ gap: 8 }}>
      <Row style={{ justifyContent: 'space-between' }}>
        <Txt variant="label" dim>{t('yourNote')}</Txt>
        {saved && <Txt variant="small" color={colors.success}>✓ {t('saved')}</Txt>}
      </Row>
      <TextInput
        value={note}
        onChangeText={setLocal}
        onBlur={save}
        multiline
        placeholder={t('notePlaceholder')}
        placeholderTextColor={colors.textDim}
        style={{
          minHeight: 90,
          backgroundColor: colors.surface,
          borderColor: colors.border,
          borderWidth: 1,
          borderRadius: 16,
          padding: 14,
          color: colors.text,
          fontSize: 15,
          textAlignVertical: 'top',
          textAlign: flip ? 'right' : 'left',
          outlineStyle: 'none',
        } as unknown as TextStyle}
      />
    </View>
  );
}

export default function PlaceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const place = PLACES[id ?? ''];
  const city = place ? cityOfPlace(place.id) : undefined;
  const { t, l, lang, colors } = useSettings();
  const progress = useProgress();
  const insets = useSafeAreaInsets();
  const visit = place ? progress.visits[place.id] : undefined;

  if (!place || !city) return null;
  const activity = place.kind === 'activity';
  const district = city.districts.find((d) => d.id === place.districtId);
  // Suggest the closest unvisited thing of the same kind (place → place, activity → activity).
  const pool: typeof city.places = activity ? (city.activities ?? []) : city.places;
  const next = nearest(place, pool.filter((p) => p.id !== place.id && !progress.visits[p.id]));
  const units = { m: t('m'), km: t('km') };
  const dateFmt = (iso: string) =>
    new Date(iso).toLocaleDateString(lang === 'ar' ? 'ar' : lang === 'tr' ? 'tr-TR' : 'en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  const header = (
    <LinearGradient
      colors={place.gem ? ['#4C1D95', '#7C3AED'] : city.colors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ paddingTop: insets.top + 8, paddingBottom: 28, paddingHorizontal: 18, marginBottom: 16, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, overflow: 'hidden' }}
    >
      <Icon
        name={CATEGORY_ICON[place.category]}
        size={180}
        color="rgba(255,255,255,0.1)"
        style={{ position: 'absolute', right: -30, bottom: -30 }}
      />
      <View style={{ width: '100%', maxWidth: 720, alignSelf: 'center', gap: 12 }}>
        <Bouncy
          onPress={() => (router.canGoBack() ? router.back() : router.replace(`/city/${city.id}`))}
          style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}
        >
          <Icon name="arrow-back" color="#fff" />
        </Bouncy>
        <Row gap={6} style={{ flexWrap: 'wrap' }}>
          {place.gem && <Tag label={t('gem')} color="#4C1D95" bg="#EDE4FF" icon="diamond" />}
          {place.must && <Tag label={t('must')} color="#92400E" bg="#FDF0D9" icon="star" />}
          {place.sunnah && <Tag label={t('sunnah')} color="#065F46" bg="#D1FAE5" icon="moon" />}
          {place.family && <Tag label={t('familyFriendly')} color="#fff" bg="rgba(255,255,255,0.2)" icon="people" />}
          {place.dayTrip && <Tag label={t('dayTrip')} color="#fff" bg="rgba(255,255,255,0.2)" icon="car" />}
          <Tag label={t(`cat_${place.category}`)} color="#fff" bg="rgba(255,255,255,0.2)" icon={CATEGORY_ICON[place.category]} />
        </Row>
        <Txt variant="display" color="#fff">{l(place.name)}</Txt>
        <Txt color="rgba(255,255,255,0.88)">
          {district ? `${district.emoji} ${l(district.name)}` : place.area ? `📍 ${l(place.area)}` : ''} · {l(city.name)}
        </Txt>
      </View>
    </LinearGradient>
  );

  return (
    <Screen header={header} edges={['bottom']}>
      {/* The big check-in */}
      {visit ? (
        <Card style={{ backgroundColor: colors.successBg, borderColor: colors.success, gap: 10 }}>
          <Row gap={10}>
            <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: colors.success, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="checkmark" size={24} color="#fff" />
            </View>
            <Txt variant="h2" style={{ flex: 1 }} color={colors.success}>
              {t('visitedOn', { date: dateFmt(visit.at) })}
            </Txt>
            <Bouncy sound={false} onPress={() => progress.toggleVisit(place.id)}>
              <Txt variant="small" dim style={{ fontWeight: '700', textDecorationLine: 'underline' }}>{t('unmark')}</Txt>
            </Bouncy>
          </Row>
        </Card>
      ) : (
        <Button title={activity ? t('markDone') : t('markVisited')} icon="checkmark-circle" kind="accent" onPress={() => progress.toggleVisit(place.id)} />
      )}

      <Row gap={10}>
        <Info icon="time-outline" label={t('duration')} value={formatMinutes(place.minutes, t)} />
        {place.paid !== undefined && (
          <Info icon="ticket-outline" label={t('entry')} value={place.paid ? t('ticket') : t('free')} />
        )}
        {place.price !== undefined && <Info icon="cash-outline" label={t('cost')} value={priceLabel(place.price, t('free'))} />}
      </Row>

      {(place.season || place.book) && (
        <Row gap={10}>
          {place.season && <Info icon="calendar-outline" label={t('season')} value={l(place.season)} />}
          {place.book && <Info icon="call-outline" label={t('bookAhead')} value="✓" />}
        </Row>
      )}

      <View style={{ gap: 6 }}>
        <Txt variant="label" dim>{t('about')}</Txt>
        <Txt style={{ fontSize: 16, lineHeight: 26 }}>{l(place.description)}</Txt>
      </View>

      <Card style={{ backgroundColor: colors.mustBg, borderColor: colors.must + '55', gap: 6 }}>
        <Row gap={6}>
          <Txt style={{ fontSize: 18 }}>💡</Txt>
          <Txt variant="label" color={colors.must}>{t('insiderTip')}</Txt>
        </Row>
        <Txt>{l(place.tip)}</Txt>
      </Card>

      <Row gap={10}>
        {!activity && (
          <Button
            title={t('showOnMap')}
            icon="location"
            kind="secondary"
            style={{ flex: 1 }}
            onPress={() => router.push(`/map/${city.id}?focus=${place.id}`)}
          />
        )}
        <Button title={t('directions')} icon="navigate" kind="secondary" style={{ flex: 1 }} onPress={() => Linking.openURL(directionsUrl(place))} />
      </Row>

      {visit && <NoteEditor key={place.id + visit.at} placeId={place.id} initial={visit.note ?? ''} />}

      {next && (
        <Bouncy onPress={() => router.replace(`/place/${next.place.id}`)}>
          <Card style={{ gap: 6 }}>
            <Row gap={6}>
              <Icon name="footsteps" size={16} color={colors.accent} />
              <Txt variant="label" color={colors.accent}>{t('closestNext')}</Txt>
            </Row>
            <Row gap={10}>
              <View style={{ flex: 1 }}>
                <Txt variant="h2">{l(next.place.name)}</Txt>
                <Txt variant="small" dim>{formatDistance(next.km, units)}</Txt>
              </View>
              <Icon name="chevron-forward" color={colors.textDim} />
            </Row>
          </Card>
        </Bouncy>
      )}
    </Screen>
  );
}
