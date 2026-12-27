import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Linking, View } from 'react-native';
import { CATEGORY_ICON, CATEGORY_TONE, clock, formatDate, formatMinutes, interestEmoji, priceLabel, shortName } from '@/components/format';
import { Grid, Split, useWide } from '@/components/layout';
import { CityMap } from '@/components/map/CityMap';
import { CheckButton } from '@/components/PlaceCard';
import { Bouncy, BRAND, Button, Card, Icon, Pill, ProgressBar, Row, Ticket, Txt, type IconName } from '@/components/ui';
import { isTaste, TASTES } from '@/data/tastes';
import type { City, Place } from '@/data/types';
import { PLACES } from '@/data/world';
import { distanceKm } from '@/services/geo';
import { dateOfDay, isRamadan, missingFrom, swapStop, timeDay, toISODate, type TimedStop, type TripPlan } from '@/services/planner';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';
import { tone as toneOf } from '@/theme/colors';

/** The parts of the city a day is about, longest stay first. */
function areasOf(city: City, stops: Place[]): string[] {
  const time = new Map<string, number>();
  for (const s of stops) {
    // Things to do have no district of their own: use the one around them.
    const near = s.kind ? city.places.reduce((a, b) => (distanceKm(s, b) < distanceKm(s, a) ? b : a)) : s;
    time.set(near.districtId, (time.get(near.districtId) ?? 0) + s.minutes);
  }
  return [...time].sort((a, b) => b[1] - a[1]).map(([id]) => id);
}

/** Google Maps with every stop of the day in order. */
function mapsUrl(stops: Place[]): string {
  const at = (p: Place) => `${p.lat},${p.lng}`;
  const q = [
    `origin=${at(stops[0])}`,
    `destination=${at(stops[stops.length - 1])}`,
    stops.length > 2 ? `waypoints=${encodeURIComponent(stops.slice(1, -1).map(at).join('|'))}` : '',
  ];
  return `https://www.google.com/maps/dir/?api=1&${q.filter(Boolean).join('&')}`;
}

export function PlanView({ city, plan, onEdit }: { city: City; plan: TripPlan; onEdit: () => void }) {
  const { t, l, lang, colors } = useSettings();
  const { visits, setPlan } = useProgress();
  const wide = useWide(900);
  const [today] = useState(() => toISODate(new Date()));

  const leg = plan.legs[0];
  const days = useMemo(() => leg.days.map((d) => d.stops.map((id) => PLACES[id]).filter(Boolean)), [leg]);
  const planned = days.flat();
  const doneCount = planned.filter((p) => visits[p.id]).length;

  // Open today's page; without a date, the first day with something left to do.
  const [day, setDay] = useState(() => {
    const byDate = days.findIndex((_, i) => plan.startDate && toISODate(dateOfDay(plan.startDate, i)!) === today);
    const byProgress = days.findIndex((d) => d.some((p) => !visits[p.id]));
    return Math.max(0, byDate >= 0 ? byDate : byProgress);
  });
  const [confirming, setConfirming] = useState(false);
  const [stuck, setStuck] = useState<string | null>(null);
  const missing = missingFrom(city, plan, planned);
  const named = (season: boolean) =>
    missing
      .filter((m) => m.season === season)
      .map(({ interest: i }) => (isTaste(i) ? l(TASTES[i].name) : t(`cat_${i}`)))
      .join(lang === 'ar' ? '، ' : ', ');

  const stops = days[day] ?? [];
  const date = dateOfDay(plan.startDate, day);
  const timed = timeDay(city, stops);

  const save = (ids: string[], out: string) => {
    const next = leg.days.map((d, i) => (i === day ? { stops: ids } : d));
    setPlan({ ...plan, legs: [{ ...leg, days: next }, ...plan.legs.slice(1)], skipped: [...plan.skipped, out] });
    setStuck(null);
  };
  const remove = (id: string) =>
    save(
      stops.filter((p) => p.id !== id).map((p) => p.id),
      id,
    );
  const swap = (id: string) => {
    const ids = swapStop(city, stops, id, {
      startDate: plan.startDate,
      interests: plan.interests,
      pace: plan.pace,
      day,
      days: days.length,
      planned,
      exclude: (x) => !!visits[x] || plan.skipped.includes(x),
    });
    if (ids) save(ids, id);
    else setStuck(id);
  };

  const dayNames = (i: number) =>
    areasOf(city, days[i])
      .slice(0, 2)
      .map((id) => shortName(l(city.districts.find((d) => d.id === id)!.name)))
      .join(' · ');

  return (
    <>
      <Card style={{ gap: 12 }}>
        <Row gap={12}>
          <Txt variant="h2" style={{ flex: 1 }}>
            {planned.length > 0 && doneCount === planned.length
              ? t('planAllDone')
              : `${t('planStops')}: ${t('ofTotal', { done: doneCount, total: planned.length })}`}
          </Txt>
          <Row gap={4} style={{ flexWrap: 'wrap', flexShrink: 1 }}>
            {plan.interests.map((c) => (
              <Txt key={c} style={{ fontSize: 20, lineHeight: 26 }}>
                {interestEmoji(c)}
              </Txt>
            ))}
          </Row>
        </Row>
        <ProgressBar
          pct={planned.length ? doneCount / planned.length : 0}
          tone={planned.length > 0 && doneCount === planned.length ? 'good' : 'brand'}
          height={18}
        />
        {[named(false) && t('planMissing', { list: named(false) }), named(true) && t(plan.startDate ? 'planOffSeason' : 'planNeedsDate', { list: named(true) })]
          .filter(Boolean)
          .map((line) => (
            <Txt key={line} variant="small" dim>
              {line}
            </Txt>
          ))}
      </Card>

      {/* One ticket per day */}
      <Grid min={wide ? 210 : 108} max={7} gap={10}>
        {days.map((d, i) => {
          const on = i === day;
          const dt = dateOfDay(plan.startDate, i);
          const left = d.filter((p) => !visits[p.id]).length;
          const isToday = !!dt && toISODate(dt) === today;
          return (
            <Bouncy
              key={i}
              onPress={() => {
                setDay(i);
                setStuck(null);
              }}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              accessibilityLabel={t('planDayN', { n: i + 1 })}
              style={{ flexGrow: 1, borderRadius: 18, padding: 14, gap: 4, backgroundColor: on ? BRAND.ultra : colors.surface }}
            >
              <Row style={{ justifyContent: 'space-between' }}>
                <Txt variant="h2" color={on ? '#fff' : colors.text}>
                  {t('planDayN', { n: i + 1 })}
                </Txt>
                {d.length > 0 && left === 0 && <Icon name="checkmark-circle" size={20} color={on ? '#fff' : colors.success} />}
              </Row>
              {dt && (
                <Txt variant="small" color={on ? '#fff' : isToday ? colors.accentInk : colors.textDim} style={isToday ? { fontWeight: '600' } : undefined}>
                  {isToday ? `${t('planToday')} · ` : ''}
                  {formatDate(dt, lang, { weekday: 'short', day: 'numeric', month: 'short' })}
                </Txt>
              )}
              <Txt variant="small" color={on ? '#fff' : colors.textDim} numberOfLines={2}>
                {d.length ? dayNames(i) : '–'}
              </Txt>
            </Bouncy>
          );
        })}
      </Grid>

      {stops.length === 0 ? (
        <Txt dim center style={{ paddingVertical: 28 }}>
          {t('planDayEmpty')}
        </Txt>
      ) : (
        <Split
          breakpoint={1000}
          sideWidth={620}
          gap={20}
          main={
            <View>
              {timed.map((s, i) => (
                <View key={s.place.id}>
                  <Between stop={s} prev={timed[i - 1]} rest={!!date && isRamadan(date)} />
                  <StopTicket stop={s} stuck={stuck === s.place.id} onSwap={() => swap(s.place.id)} onRemove={() => remove(s.place.id)} />
                </View>
              ))}
            </View>
          }
          side={
            <View style={{ gap: 12 }}>
              <CityMap city={city} places={stops} height={wide ? 520 : 340} fitKey={`day${day}|${stops.map((p) => p.id).join()}`} fixed />
              <Button title={t('planMaps')} icon="navigate" kind="soft" onPress={() => Linking.openURL(mapsUrl(stops))} />
              <Txt variant="small" dim>
                {t('planNote')}
              </Txt>
            </View>
          }
        />
      )}

      {confirming ? (
        <Card style={{ gap: 14 }}>
          <Txt variant="h3">{t('planDeleteConfirm')}</Txt>
          <Row gap={10}>
            <Button title={t('cancel')} kind="ghost" onPress={() => setConfirming(false)} />
            <Button title={t('planDeleteYes')} kind="danger" onPress={() => setPlan(null)} />
          </Row>
        </Card>
      ) : (
        <Row gap={10} style={{ flexWrap: 'wrap', marginTop: 8 }}>
          <Button title={t('planEdit')} icon="options" kind="ghost" onPress={onEdit} />
          <Button title={t('planDelete')} icon="trash-outline" kind="danger" onPress={() => setConfirming(true)} />
        </Row>
      )}
    </>
  );
}

/** What happens between two stops: free time, lunch and the way there. */
function Between({ stop, prev, rest }: { stop: TimedStop; prev?: TimedStop; rest: boolean }) {
  const { t, colors, flip } = useSettings();
  if (!prev || !stop.leg) return null;
  const free = stop.at - (prev.at + prev.place.minutes) - stop.leg.minutes - (stop.lunchBefore ? 60 : 0);
  const lines: [IconName, string][] = [];
  if (stop.lunchBefore) lines.push(rest ? ['moon-outline', t('planRest')] : ['restaurant-outline', t('planLunch')]);
  if (free >= 45) lines.push(['cafe-outline', t('planFree')]);
  lines.push(stop.leg.walk ? ['walk-outline', t('planWalk', { n: stop.leg.minutes })] : ['bus-outline', t('planRide', { n: stop.leg.minutes })]);
  return (
    <View
      style={{
        [flip ? 'marginRight' : 'marginLeft']: 38,
        [flip ? 'borderRightWidth' : 'borderLeftWidth']: 3,
        borderStyle: 'dotted',
        borderColor: colors.border,
        paddingHorizontal: 18,
        paddingVertical: 10,
        gap: 6,
      }}
    >
      {lines.map(([icon, label]) => (
        <Row key={label} gap={8}>
          <Icon name={icon} size={16} color={colors.textDim} />
          <Txt variant="small" dim>
            {label}
          </Txt>
        </Row>
      ))}
    </View>
  );
}

/** One stop: the time on the stub, the place on the ticket. */
function StopTicket({ stop, stuck, onSwap, onRemove }: { stop: TimedStop; stuck: boolean; onSwap: () => void; onRemove: () => void }) {
  const { t, l, colors } = useSettings();
  const { isVisited } = useProgress();
  const { place, when } = stop;
  const done = isVisited(place.id);
  const tn = toneOf(colors, done ? 'success' : CATEGORY_TONE[place.category]);
  const meta = [t(`cat_${place.category}`), formatMinutes(place.minutes, t), place.price !== undefined ? priceLabel(place.price, t('free')) : null]
    .filter(Boolean)
    .join(' · ');
  // Prayer and sunset move through the year, so those stops show the moment, not a clock time.
  const moment = when === 'fajr' || when === 'jumuah' || when === 'sunset';
  return (
    <Ticket
      row
      stubFirst
      r={8}
      dot={colors.bg}
      stubColor={tn.main}
      stubStyle={{ width: 78, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 }}
      stub={
        <View style={{ alignItems: 'center', gap: 6 }}>
          <Icon name={CATEGORY_ICON[place.category]} size={22} color={tn.on} />
          <Txt variant={moment ? 'tiny' : 'h3'} color={tn.on} center style={{ fontWeight: '600' }}>
            {moment ? t(`moment_${when}`) : clock(stop.at)}
          </Txt>
        </View>
      }
      main={
        <View style={{ padding: 14, gap: 8 }}>
          <Row gap={10}>
            <Bouncy
              onPress={() => router.push(`/place/${place.id}`)}
              accessibilityRole="link"
              accessibilityLabel={l(place.name)}
              style={{ flex: 1, gap: 4, opacity: done ? 0.6 : 1 }}
            >
              <Txt variant="h3">{l(place.name)}</Txt>
              <Txt variant="small" dim>
                {meta}
              </Txt>
            </Bouncy>
            <CheckButton placeId={place.id} />
          </Row>
          {(place.must || place.gem || place.book) && (
            <Row gap={5} style={{ flexWrap: 'wrap' }}>
              {place.must && <Pill label={t('must')} tone="must" icon="star" />}
              {place.gem && <Pill label={t('gem')} tone="gem" icon="diamond" />}
              {place.book && <Pill label={t('bookAhead')} tone="accent" icon="call" />}
            </Row>
          )}
          {!done && (
            <Row gap={18}>
              <Action icon="shuffle" label={t('planSwap')} name={`${t('planSwap')}: ${l(place.name)}`} onPress={onSwap} />
              <Action icon="close" label={t('planRemove')} name={`${t('planRemove')}: ${l(place.name)}`} onPress={onRemove} />
            </Row>
          )}
          {stuck && (
            <Txt variant="small" color={colors.accentInk}>
              {t('planNoSwap')}
            </Txt>
          )}
        </View>
      }
    />
  );
}

function Action({ icon, label, name, onPress }: { icon: IconName; label: string; name: string; onPress: () => void }) {
  const { colors } = useSettings();
  return (
    <Bouncy onPress={onPress} accessibilityLabel={name} style={{ minHeight: 32, justifyContent: 'center' }}>
      <Row gap={5}>
        <Icon name={icon} size={16} color={colors.primaryInk} />
        <Txt variant="label" color={colors.primaryInk}>
          {label}
        </Txt>
      </Row>
    </Bouncy>
  );
}
