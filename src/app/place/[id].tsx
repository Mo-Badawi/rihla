import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, TextInput, View, type TextStyle } from 'react-native';
import { CATEGORY_ICON, CATEGORY_TONE, formatMinutes, priceLabel } from '@/components/format';
import { Split } from '@/components/layout';
import { AppBar, HeroCard, Screen } from '@/components/Screen';
import { Bouncy, Button, Card, Icon, IconBadge, Row, Tag, Txt, useFont, type IconName, type ToneName } from '@/components/ui';
import { PLACES, cityOfPlace } from '@/data/world';
import { directionsUrl, formatDistance, nearest } from '@/services/geo';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

function Info({ icon, label, value, tone = 'primary' }: { icon: IconName; label: string; value: string; tone?: ToneName }) {
  return (
    <Card style={{ flexBasis: '46%', flexGrow: 1, padding: 12 }}>
      <Row gap={10}>
        <IconBadge name={icon} tone={tone} size={40} />
        <View style={{ flex: 1 }}>
          <Txt variant="tiny" dim numberOfLines={1}>
            {label}
          </Txt>
          <Txt variant="h3" numberOfLines={2}>
            {value}
          </Txt>
        </View>
      </Row>
    </Card>
  );
}

/** Your memory of the place. Saved when the field loses focus. */
function NoteEditor({ placeId, initial }: { placeId: string; initial: string }) {
  const { t, colors, flip } = useSettings();
  const font = useFont('600');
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
            borderWidth: 2,
            borderRadius: 18,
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
  const { t, l, lang, colors } = useSettings();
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
  const units = { m: t('m'), km: t('km') };
  const dateFmt = (iso: string) =>
    new Date(iso).toLocaleDateString(lang === 'ar' ? 'ar' : lang === 'tr' ? 'tr-TR' : 'en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  const glass = 'rgba(255,255,255,0.22)';
  const bar = <AppBar back={`/city/${city.id}`} title={district ? `${district.emoji} ${l(district.name)}` : l(city.name)} />;
  const header = (
    <HeroCard
      colors={place.gem ? ['#4C1D95', '#7C3AED'] : place.must ? ['#8A5200', '#B87A00'] : city.colors}
      watermark={<Icon name={CATEGORY_ICON[place.category]} size={180} color="#fff" />}
    >
      <Row gap={6} style={{ flexWrap: 'wrap' }}>
        {place.gem && <Tag label={t('gem')} color="#4C1D95" bg="#EFE7FF" icon="diamond" />}
        {place.must && <Tag label={t('must')} color="#7D5000" bg="#FDF1CD" icon="star" />}
        {place.sunnah && <Tag label={t('sunnah')} color="#0A5C32" bg="#DAF5E4" icon="moon" />}
        {place.family && <Tag label={t('familyFriendly')} color="#fff" bg={glass} icon="people" />}
        {place.dayTrip && <Tag label={t('dayTrip')} color="#fff" bg={glass} icon="car" />}
        <Tag label={t(`cat_${place.category}`)} color="#fff" bg={glass} icon={CATEGORY_ICON[place.category]} />
      </Row>
      <Txt variant="display" color="#fff" style={{ fontSize: 32, lineHeight: 38 }}>
        {l(place.name)}
      </Txt>
      <Txt variant="small" color="rgba(255,255,255,0.92)" style={{ fontWeight: '600' }}>
        {place.area ? `📍 ${l(place.area)} · ` : district ? `${district.emoji} ${l(district.name)} · ` : ''}
        {l(city.name)}
      </Txt>
    </HeroCard>
  );

  return (
    <Screen bar={bar}>
      {header}
      {/* The big check-in */}
      {visit ? (
        <Card tone="success" style={{ gap: 10 }}>
          <Row gap={12}>
            <View
              style={{
                width: 44,
                height: 44,
                borderRadius: 22,
                backgroundColor: colors.success,
                borderBottomWidth: 3,
                borderBottomColor: colors.successInk,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="checkmark" size={24} color={colors.dark ? colors.bg : '#FFFFFF'} />
            </View>
            <Txt variant="h3" style={{ flex: 1 }} color={colors.success}>
              {t('visitedOn', { date: dateFmt(visit.at) })}
            </Txt>
            <Bouncy sound={false} onPress={() => progress.toggleVisit(place.id)} accessibilityLabel={t('unmark')}>
              <Txt variant="small" dim style={{ textDecorationLine: 'underline' }}>
                {t('unmark')}
              </Txt>
            </Bouncy>
          </Row>
        </Card>
      ) : (
        <Button
          title={activity ? t('markDone') : t('markVisited')}
          icon="checkmark-circle"
          kind="success"
          size="lg"
          onPress={() => progress.toggleVisit(place.id)}
        />
      )}

      <Split
        sideFirst
        sideAtStart={false}
        sideWidth={380}
        breakpoint={860}
        side={
          <>
            <Row gap={10} style={{ flexWrap: 'wrap' }}>
              <Info icon="time" label={t('duration')} value={formatMinutes(place.minutes, t)} tone="cobalt" />
              {place.paid !== undefined && <Info icon="ticket" label={t('entry')} value={place.paid ? t('ticket') : t('free')} tone="must" />}
              {place.price !== undefined && <Info icon="cash" label={t('cost')} value={priceLabel(place.price, t('free'))} tone="must" />}
              {place.season && <Info icon="calendar" label={t('season')} value={l(place.season)} tone="success" />}
              {place.book && <Info icon="call" label={t('bookAhead')} value="✓" tone="accent" />}
            </Row>

            <Row gap={10} style={{ flexWrap: 'wrap' }}>
              {!activity && (
                <Button
                  title={t('showOnMap')}
                  icon="location"
                  kind="ghost"
                  style={{ flexGrow: 1, flexBasis: 140 }}
                  onPress={() => router.push(`/map/${city.id}?focus=${place.id}`)}
                />
              )}
              <Button
                title={t('directions')}
                icon="navigate"
                kind="soft"
                style={{ flexGrow: 1, flexBasis: 140 }}
                onPress={() => Linking.openURL(directionsUrl(place))}
              />
            </Row>
          </>
        }
        main={
          <>
            <Card style={{ gap: 8 }}>
              <Row gap={8}>
                <IconBadge name={CATEGORY_ICON[place.category]} tone={CATEGORY_TONE[place.category]} size={32} />
                <Txt variant="label" dim>
                  {t('about')}
                </Txt>
              </Row>
              <Txt style={{ fontSize: 16, lineHeight: 26 }}>{l(place.description)}</Txt>
            </Card>

            <Card tone="must" style={{ gap: 8 }}>
              <Row gap={8}>
                <IconBadge emoji="💡" tone="must" size={32} />
                <Txt variant="label" color={colors.mustInk}>
                  {t('insiderTip')}
                </Txt>
              </Row>
              <Txt>{l(place.tip)}</Txt>
            </Card>

            {visit && <NoteEditor key={place.id + visit.at} placeId={place.id} initial={visit.note ?? ''} />}

            {next && (
              <Bouncy onPress={() => router.replace(`/place/${next.place.id}`)} accessibilityLabel={l(next.place.name)}>
                <Card tone="primary" style={{ gap: 8 }}>
                  <Row gap={6}>
                    <Icon name="footsteps" size={16} color={colors.primary} />
                    <Txt variant="label" color={colors.primary}>
                      {t('closestNext')}
                    </Txt>
                  </Row>
                  <Row gap={12}>
                    <IconBadge name={CATEGORY_ICON[next.place.category]} tone={CATEGORY_TONE[next.place.category]} />
                    <View style={{ flex: 1 }}>
                      <Txt variant="h3">{l(next.place.name)}</Txt>
                      <Txt variant="small" dim>
                        📍 {formatDistance(next.km, units)}
                      </Txt>
                    </View>
                    <Icon name="chevron-forward" color={colors.primary} />
                  </Row>
                </Card>
              </Bouncy>
            )}
          </>
        }
      />
    </Screen>
  );
}
