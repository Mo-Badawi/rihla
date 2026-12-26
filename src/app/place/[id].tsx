import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, TextInput, View, type TextStyle } from 'react-native';
import { CATEGORY_ICON, formatMinutes, priceLabel } from '@/components/format';
import { Grid, useLayout, useWide } from '@/components/layout';
import { AppBar, Screen, ThemeToggle } from '@/components/Screen';
import { Barcode, Bouncy, BRAND, Button, Card, Icon, Row, Tag, Ticket, Txt, useFont } from '@/components/ui';
import { PlaceCard } from '@/components/PlaceCard';
import { PLACES, cityOfPlace } from '@/data/world';
import { directionsUrl, nearest } from '@/services/geo';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

/** One printed field on the ticket. */
function Fact({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ width: '50%', paddingVertical: 8, paddingHorizontal: 6 }}>
      <Txt variant="small" dim>
        {label}
      </Txt>
      <Txt variant="h2" numberOfLines={3}>
        {value}
      </Txt>
    </View>
  );
}

/** Your memory of the place. Saved when the field loses focus. */
function NoteEditor({ placeId, initial }: { placeId: string; initial: string }) {
  const { t, colors, flip } = useSettings();
  const font = useFont('400');
  const { setNote } = useProgress();
  const [note, setLocal] = useState(initial);
  const [lastSaved, setLastSaved] = useState(initial);
  const [saved, setSaved] = useState(false);
  const [focus, setFocus] = useState(false);

  const save = () => {
    setFocus(false);
    if (note === lastSaved) return;
    setNote(placeId, note);
    setLastSaved(note);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <View style={{ gap: 8 }}>
      <Row style={{ justifyContent: 'space-between' }}>
        <Row gap={6}>
          <Icon name="create-outline" size={16} color={colors.textDim} />
          <Txt variant="label" dim>
            {t('yourNote')}
          </Txt>
        </Row>
        {saved && (
          <Txt variant="small" color={colors.success}>
            ✓ {t('saved')}
          </Txt>
        )}
      </Row>
      <TextInput
        value={note}
        onChangeText={setLocal}
        onFocus={() => setFocus(true)}
        onBlur={save}
        multiline
        placeholder={t('notePlaceholder')}
        placeholderTextColor={colors.textDim}
        style={
          {
            minHeight: 100,
            backgroundColor: colors.surface,
            borderColor: focus ? colors.primary : colors.border,
            borderWidth: 1.5,
            borderRadius: 14,
            padding: 14,
            color: colors.text,
            fontSize: 15,
            textAlignVertical: 'top',
            textAlign: flip ? 'right' : 'left',
            outlineStyle: 'none',
            ...font,
          } as unknown as TextStyle
        }
      />
    </View>
  );
}

export default function PlaceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const place = PLACES[id ?? ''];
  const city = place ? cityOfPlace(place.id) : undefined;
  const { t, l, lang, colors, flip } = useSettings();
  const { lg } = useLayout();
  const wide = useWide(820);
  const progress = useProgress();
  const visit = place ? progress.visits[place.id] : undefined;

  if (!place || !city) return null;
  const activity = place.kind === 'activity';
  const district = city.districts.find((d) => d.id === place.districtId);
  // Suggest the closest unvisited thing of the same kind (place → place, activity → activity).
  const pool: typeof city.places = activity ? (city.activities ?? []) : city.places;
  const next = nearest(
    place,
    pool.filter((p) => p.id !== place.id && !progress.visits[p.id]),
  );
  const dateFmt = (iso: string) =>
    new Date(iso).toLocaleDateString(lang === 'ar' ? 'ar' : lang === 'tr' ? 'tr-TR' : 'en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  // Printed in plum for hidden gems, saffron for must-sees, orange for things to do.
  const paper = place.gem ? BRAND.plum : place.must ? BRAND.saffron : activity ? BRAND.orange : BRAND.ultra;
  const fg = paper === BRAND.plum || paper === BRAND.ultra ? '#FFFFFF' : BRAND.ink;
  const tagBg = fg === '#FFFFFF' ? 'rgba(255,255,255,0.2)' : 'rgba(11,20,55,0.13)';
  const tags = [
    place.gem && { label: t('gem'), icon: 'diamond' as const },
    place.must && { label: t('must'), icon: 'star' as const },
    place.sunnah && { label: t('sunnah'), icon: 'moon' as const },
    place.family && { label: t('familyFriendly'), icon: 'people' as const },
    place.dayTrip && { label: t('dayTrip'), icon: 'car' as const },
    { label: t(`cat_${place.category}`), icon: CATEGORY_ICON[place.category] },
  ].filter((x) => !!x);

  return (
    <Screen bar={<AppBar back={`/city/${city.id}`} title={district ? l(district.name) : l(city.name)} right={lg ? <ThemeToggle /> : null} />}>
      <Ticket
        row={wide}
        r={wide ? 16 : 12}
        color={paper}
        stubColor={colors.surface}
        stubStyle={wide ? { width: 380 } : undefined}
        style={{ borderRadius: wide ? 28 : 20 }}
        main={
          <View style={{ flexGrow: 1, minHeight: wide ? 380 : 210, padding: wide ? 44 : 22, gap: 14, justifyContent: 'flex-end' }}>
            <View pointerEvents="none" style={{ position: 'absolute', top: wide ? -30 : -14, [flip ? 'left' : 'right']: wide ? -20 : -14, opacity: 0.22 }}>
              <Icon name={CATEGORY_ICON[place.category]} size={wide ? 320 : 170} color={fg} />
            </View>
            <Row gap={6} style={{ flexWrap: 'wrap' }}>
              {tags.map((x) => (
                <Tag key={x.label} label={x.label} icon={x.icon} color={fg} bg={tagBg} />
              ))}
            </Row>
            <Txt variant="hero" color={fg} style={wide ? { fontSize: 64, lineHeight: 68, maxWidth: 820 } : { fontSize: 38, lineHeight: 42 }}>
              {l(place.name)}
            </Txt>
            <Txt color={fg}>{[place.area ? l(place.area) : district ? l(district.name) : null, l(city.name)].filter(Boolean).join(' · ')}</Txt>
          </View>
        }
        stub={
          <View style={{ flexGrow: 1, padding: wide ? 28 : 20, gap: 16 }}>
            <Row gap={0} style={{ flexWrap: 'wrap', marginHorizontal: -6, alignItems: 'flex-start' }}>
              <Fact label={t('duration')} value={formatMinutes(place.minutes, t)} />
              {place.paid !== undefined && <Fact label={t('entry')} value={place.paid ? t('ticket') : t('free')} />}
              {place.price !== undefined && <Fact label={t('cost')} value={priceLabel(place.price, t('free'))} />}
              {place.season && <Fact label={t('season')} value={l(place.season)} />}
              {place.book && <Fact label={t('bookAhead')} value="✓" />}
            </Row>
            <View style={{ flexGrow: 1 }} />
            {wide && <Barcode seed={place.id} height={44} />}
            {visit ? (
              <Row gap={12} style={{ backgroundColor: colors.successBg, borderRadius: 14, padding: 14 }}>
                <Icon name="checkmark-circle" size={30} color={colors.success} />
                <Txt variant="h3" style={{ flex: 1 }} color={colors.successInk}>
                  {t('visitedOn', { date: dateFmt(visit.at) })}
                </Txt>
                <Bouncy sound={false} onPress={() => progress.toggleVisit(place.id)} accessibilityLabel={t('unmark')}>
                  <Txt variant="small" color={colors.successInk} style={{ textDecorationLine: 'underline' }}>
                    {t('unmark')}
                  </Txt>
                </Bouncy>
              </Row>
            ) : (
              <Button
                title={activity ? t('markDone') : t('markVisited')}
                icon="checkmark-circle"
                kind="primary"
                size="lg"
                onPress={() => progress.toggleVisit(place.id)}
              />
            )}
          </View>
        }
      />

      <Row gap={10} style={{ flexWrap: 'wrap' }}>
        {!activity && <Button title={t('showOnMap')} icon="location" kind="ghost" onPress={() => router.push(`/map/${city.id}?focus=${place.id}`)} />}
        <Button title={t('directions')} icon="navigate" kind="soft" onPress={() => Linking.openURL(directionsUrl(place))} />
      </Row>

      <Grid min={400} max={2} gap={wide ? 24 : 18}>
        <Card style={{ gap: 10, flexGrow: 1, padding: wide ? 32 : 22 }}>
          <Txt variant="title">{t('about')}</Txt>
          <Txt style={{ fontSize: 17, lineHeight: 28 }}>{l(place.description)}</Txt>
        </Card>
        <Card tone="must" style={{ gap: 10, flexGrow: 1, padding: wide ? 32 : 22 }}>
          <Txt variant="title" color={colors.mustInk}>
            {t('insiderTip')}
          </Txt>
          <Txt style={{ fontSize: 17, lineHeight: 28 }}>{l(place.tip)}</Txt>
        </Card>
        {visit && <NoteEditor key={place.id + visit.at} placeId={place.id} initial={visit.note ?? ''} />}
        {next && (
          <View style={{ gap: 10 }}>
            <Txt variant="title">{t('closestNext')}</Txt>
            <PlaceCard place={next.place} legKm={next.km} replace />
          </View>
        )}
      </Grid>
    </Screen>
  );
}
