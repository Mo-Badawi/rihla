import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { ACTIVITY_EMOJI, daysLabel, formatDate } from '@/components/format';
import { Grid, Split } from '@/components/layout';
import { Barcode, Bouncy, BRAND, Button, Chip, Icon, IconButton, Row, Segmented, Stamp, Ticket, Txt } from '@/components/ui';
import { ACTIVITY_CATEGORIES, type ActivityCategory, type City } from '@/data/types';
import { dateOfDay, MAX_DAYS, planCity, toISODate, type Pace, type TripPlan } from '@/services/planner';
import { playSound, vibrate } from '@/services/feedback';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';
import { Calendar } from './Calendar';

const PACES: Pace[] = ['relaxed', 'balanced', 'full'];

function Question({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <View style={{ gap: 12, marginBottom: 14 }}>
      <View style={{ gap: 3 }}>
        <Txt variant="title">{title}</Txt>
        {note && <Txt dim>{note}</Txt>}
      </View>
      {children}
    </View>
  );
}

/** The questions: how long, when, what you love, and how busy. */
export function PlanForm({ city, onDone, onCancel }: { city: City; onDone: () => void; onCancel?: () => void }) {
  const { t, l, lang, colors, flip, sound, haptics } = useSettings();
  const { plan, visits, setPlan } = useProgress();
  const [today] = useState(() => toISODate(new Date()));
  const [tomorrow] = useState(() => toISODate(dateOfDay(today, 1)!));
  const [days, setDays] = useState(plan?.legs[0].days.length ?? 2);
  // A start in the past is no use for a new plan.
  const [start, setStart] = useState<string | null>(plan?.startDate && plan.startDate >= today ? plan.startDate : null);
  const [picking, setPicking] = useState(!!start && start !== today && start !== tomorrow);
  const [interests, setInterests] = useState<ActivityCategory[]>(plan?.interests ?? []);
  const [pace, setPace] = useState<Pace>(plan?.pace ?? 'balanced');
  const [busy, setBusy] = useState(false);

  const toggle = (c: ActivityCategory) => setInterests((xs) => (xs.includes(c) ? xs.filter((x) => x !== c) : [...xs, c]));

  const build = () => {
    setBusy(true);
    // Let the button show that it is working before the planning starts.
    setTimeout(() => {
      const req = { days, startDate: start, interests, pace };
      const next: TripPlan = {
        startDate: start,
        interests,
        pace,
        legs: [{ cityId: city.id, days: planCity(city, { ...req, exclude: (id) => !!visits[id] }) }],
        skipped: [],
      };
      setPlan(next);
      playSound('start', sound);
      vibrate('start', haptics);
      setBusy(false);
      onDone();
    }, 60);
  };

  const when = start ? formatDate(dateOfDay(start, 0)!, lang, { weekday: 'short', day: 'numeric', month: 'short' }) : t('planNoDate');

  return (
    <Split
      breakpoint={900}
      sideWidth={400}
      gap={28}
      main={
        <>
          <Grid min={380} max={2} gap={20}>
            <Question title={t('planDays')}>
              <Row gap={14}>
                <IconButton name="remove" size={52} accessibilityLabel={t('planLess')} disabled={days <= 1} onPress={() => setDays(days - 1)} />
                <View style={{ backgroundColor: colors.board, borderRadius: 18, minWidth: 112, paddingVertical: 8, paddingHorizontal: 18 }}>
                  <Txt variant="hero" center color={BRAND.saffron} style={{ fontSize: 60, lineHeight: 70 }}>
                    {days}
                  </Txt>
                </View>
                <IconButton name="add" size={52} accessibilityLabel={t('planMore')} disabled={days >= MAX_DAYS} onPress={() => setDays(days + 1)} />
              </Row>
            </Question>

            <Question title={t('planWhen')} note={start ? undefined : t('planNoDateNote')}>
              <Row gap={8} style={{ flexWrap: 'wrap' }}>
                {(
                  [
                    ['planToday', today],
                    ['planTomorrow', tomorrow],
                  ] as const
                ).map(([key, iso]) => (
                  <Chip
                    key={key}
                    label={t(key)}
                    active={!picking && start === iso}
                    onPress={() => {
                      setStart(iso);
                      setPicking(false);
                    }}
                  />
                ))}
                <Chip label={t('planPickDate')} icon="calendar-outline" active={picking} onPress={() => setPicking(true)} />
                <Chip
                  label={t('planNoDate')}
                  active={!picking && !start}
                  onPress={() => {
                    setStart(null);
                    setPicking(false);
                  }}
                />
              </Row>
              {picking && <Calendar value={start} onChange={setStart} />}
            </Question>
          </Grid>

          <Question title={t('planLove')} note={t('planLoveNote')}>
            <Grid min={158} max={4} gap={10}>
              {ACTIVITY_CATEGORIES.map((c) => {
                const on = interests.includes(c);
                return (
                  <Bouncy
                    key={c}
                    onPress={() => toggle(c)}
                    accessibilityLabel={t(`cat_${c}`)}
                    accessibilityState={{ selected: on }}
                    style={{
                      flexGrow: 1,
                      minHeight: 124,
                      borderRadius: 20,
                      padding: 14,
                      gap: 10,
                      justifyContent: 'space-between',
                      backgroundColor: on ? BRAND.saffron : colors.surface,
                    }}
                  >
                    <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <Stamp emoji={ACTIVITY_EMOJI[c]} size="md" />
                      <Icon name={on ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={on ? BRAND.ink : colors.border} />
                    </Row>
                    <Txt variant="h3" color={on ? BRAND.ink : colors.text}>
                      {t(`cat_${c}`)}
                    </Txt>
                  </Bouncy>
                );
              })}
            </Grid>
          </Question>

          <Question title={t('planPace')} note={t(`pace_${pace}_d`)}>
            <Segmented<Pace> value={pace} onChange={setPace} options={PACES.map((p) => ({ value: p, label: t(`pace_${p}`) }))} />
          </Question>
        </>
      }
      side={
        <Ticket
          color={BRAND.ultra}
          stubColor={colors.surface}
          r={14}
          style={{ borderRadius: 24 }}
          main={
            <View style={{ padding: 24, gap: 4 }}>
              <Row style={{ justifyContent: 'space-between' }}>
                <Txt variant="hero" color="#fff">
                  {city.code}
                </Txt>
                <Barcode seed={`${city.id}${days}${interests.join()}`} height={36} color="#fff" />
              </Row>
              <Txt variant="h2" color="#fff">
                {l(city.name)} · {daysLabel(days, lang)}
              </Txt>
              <Txt color="#fff">
                {when} · {t(`pace_${pace}`)}
              </Txt>
              {interests.length > 0 && (
                <View style={{ flexDirection: flip ? 'row-reverse' : 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                  {interests.map((c) => (
                    <Stamp key={c} emoji={ACTIVITY_EMOJI[c]} size="sm" />
                  ))}
                </View>
              )}
            </View>
          }
          stub={
            <View style={{ padding: 20, gap: 10 }}>
              <Button title={busy ? t('planBuilding') : t('planBuild')} kind="accent" size="lg" iconEnd="arrow-forward" disabled={busy} onPress={build} />
              {onCancel && <Button title={t('cancel')} kind="link" size="sm" onPress={onCancel} />}
            </View>
          }
        />
      }
    />
  );
}
