import { useMemo, useState } from 'react';
import { View } from 'react-native';
import { ACTIVITY_CATEGORIES, type ActivityCategory, type City } from '@/data/types';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';
import { ACTIVITY_EMOJI, CATEGORY_TONE } from './format';
import { Grid } from './layout';
import { PlaceCard } from './PlaceCard';
import { Card, Chip, Icon, Illustration, Pill, ProgressBar, Row, SearchBox, Txt } from './ui';

type Extra = 'all' | 'todo' | 'done' | 'family' | 'sunnah' | 'nearby';

/** The "Things to do" tab of a city: activities grouped by mood. */
export function ActivitiesView({ city }: { city: City }) {
  const { t, colors } = useSettings();
  const progress = useProgress();
  const [cat, setCat] = useState<ActivityCategory | 'all'>('all');
  const [extra, setExtra] = useState<Extra>('all');
  const [query, setQuery] = useState('');
  const activities = useMemo(() => city.activities ?? [], [city]);
  const stats = progress.activityStats(city);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return activities.filter((a) => {
      if (cat !== 'all' && a.category !== cat) return false;
      if (extra === 'todo' && progress.visits[a.id]) return false;
      if (extra === 'done' && !progress.visits[a.id]) return false;
      if (extra === 'family' && !a.family) return false;
      if (extra === 'sunnah' && !a.sunnah) return false;
      if (extra === 'nearby' && a.dayTrip) return false;
      if (q && ![...Object.values(a.name), ...(a.area ? Object.values(a.area) : [])].some((n) => n.toLocaleLowerCase().includes(q))) return false;
      return true;
    });
  }, [activities, cat, extra, query, progress.visits]);

  const groups = ACTIVITY_CATEGORIES.map((c) => ({ c, items: filtered.filter((a) => a.category === c) })).filter((g) => g.items.length);

  return (
    <View style={{ gap: 14 }}>
      <Card style={{ gap: 12 }}>
        <Row gap={14}>
          <Illustration emoji="🪂" size="md" glaze={2} />
          <View style={{ flex: 1, gap: 2 }}>
            <Txt variant="h2">{t('tabActivities')}</Txt>
            <Txt variant="small" color={colors.accent} style={{ fontWeight: '700' }}>
              {t('activitiesDone', { done: stats.done, total: stats.total })}
            </Txt>
          </View>
        </Row>
        <ProgressBar pct={stats.total ? stats.done / stats.total : 0} tone="gold" />
        <Txt variant="small" dim>
          {t('activitiesIntro')}
        </Txt>
        <Row gap={8} style={{ backgroundColor: colors.successBg, borderRadius: 14, padding: 10 }}>
          <Icon name="shield-checkmark" size={18} color={colors.success} />
          <Txt variant="small" color={colors.success} style={{ flex: 1, fontWeight: '600' }}>
            {t('halalNote')}
          </Txt>
        </Row>
      </Card>

      <SearchBox value={query} onChangeText={setQuery} placeholder={t('search')} />

      {/* Mood */}
      <Row gap={8} style={{ flexWrap: 'wrap' }}>
        <Chip label={t('all')} active={cat === 'all'} onPress={() => setCat('all')} />
        {ACTIVITY_CATEGORIES.map((c) => (
          <Chip key={c} emoji={ACTIVITY_EMOJI[c]} label={t(`cat_${c}`)} tone={CATEGORY_TONE[c]} active={cat === c} onPress={() => setCat(c)} />
        ))}
      </Row>

      {/* Extra filters */}
      <Row gap={8} style={{ flexWrap: 'wrap' }}>
        <Chip label={t('familyFriendly')} icon="people" active={extra === 'family'} onPress={() => setExtra(extra === 'family' ? 'all' : 'family')} />
        <Chip label={t('sunnah')} icon="moon" tone="success" active={extra === 'sunnah'} onPress={() => setExtra(extra === 'sunnah' ? 'all' : 'sunnah')} />
        <Chip label={t('inTheCity')} icon="business" active={extra === 'nearby'} onPress={() => setExtra(extra === 'nearby' ? 'all' : 'nearby')} />
        <Chip label={t('toVisit')} icon="ellipse-outline" active={extra === 'todo'} onPress={() => setExtra(extra === 'todo' ? 'all' : 'todo')} />
        <Chip
          label={t('visited')}
          icon="checkmark-circle"
          tone="success"
          active={extra === 'done'}
          onPress={() => setExtra(extra === 'done' ? 'all' : 'done')}
        />
      </Row>

      {groups.length === 0 && (
        <Txt dim center style={{ paddingVertical: 24 }}>
          {t('noResults')}
        </Txt>
      )}

      {groups.map(({ c, items }) => {
        const done = items.filter((a) => progress.visits[a.id]).length;
        return (
          <View key={c} style={{ gap: 10 }}>
            <Row gap={12} style={{ paddingTop: 6 }}>
              <Illustration emoji={ACTIVITY_EMOJI[c]} size="sm" />
              <View style={{ flex: 1, gap: 6 }}>
                <Row style={{ justifyContent: 'space-between' }}>
                  <Txt variant="h3" style={{ flexShrink: 1 }}>
                    {t(`cat_${c}`)}
                  </Txt>
                  <Pill label={`${done === items.length ? '✓ ' : ''}${done}/${items.length}`} tone={done === items.length ? 'success' : 'muted'} />
                </Row>
                <ProgressBar pct={items.length ? done / items.length : 0} height={8} tone={done === items.length ? 'good' : 'gold'} />
              </View>
            </Row>
            <Grid min={320} max={3} gap={10}>
              {items.map((a) => (
                <PlaceCard key={a.id} place={a} />
              ))}
            </Grid>
          </View>
        );
      })}
    </View>
  );
}
