import { useMemo, useState } from 'react';
import { TextInput, View, type TextStyle } from 'react-native';
import { ACTIVITY_CATEGORIES, type ActivityCategory, type City } from '@/data/types';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';
import { ACTIVITY_EMOJI, CATEGORY_ICON } from './format';
import { PlaceCard } from './PlaceCard';
import { Bouncy, Card, Chip, Icon, ProgressBar, Row, Txt } from './ui';

type Extra = 'all' | 'todo' | 'done' | 'family' | 'sunnah' | 'nearby';

/** The "Things to do" tab of a city: activities grouped by mood. */
export function ActivitiesView({ city }: { city: City }) {
  const { t, colors, flip } = useSettings();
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
      <Card style={{ gap: 10 }}>
        <Row style={{ justifyContent: 'space-between' }}>
          <Row gap={6}>
            <Icon name="flash" size={18} color={colors.accent} />
            <Txt variant="label" color={colors.accent}>{t('tabActivities')}</Txt>
          </Row>
          <Txt variant="small" style={{ fontWeight: '800' }}>
            {t('activitiesDone', { done: stats.done, total: stats.total })}
          </Txt>
        </Row>
        <ProgressBar pct={stats.total ? stats.done / stats.total : 0} height={6} color={colors.accent} />
        <Txt variant="small" dim>{t('activitiesIntro')}</Txt>
        <Row gap={6}>
          <Icon name="checkmark-circle" size={14} color={colors.success} />
          <Txt variant="small" color={colors.success} style={{ flex: 1, fontWeight: '700' }}>{t('halalNote')}</Txt>
        </Row>
      </Card>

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

      {/* Mood */}
      <Row gap={8} style={{ flexWrap: 'wrap' }}>
        <Chip label={t('all')} active={cat === 'all'} onPress={() => setCat('all')} />
        {ACTIVITY_CATEGORIES.map((c) => (
          <Chip key={c} label={`${ACTIVITY_EMOJI[c]} ${t(`cat_${c}`)}`} active={cat === c} onPress={() => setCat(c)} />
        ))}
      </Row>

      {/* Extra filters */}
      <Row gap={8} style={{ flexWrap: 'wrap' }}>
        <Chip label={t('familyFriendly')} icon="people" active={extra === 'family'} onPress={() => setExtra(extra === 'family' ? 'all' : 'family')} />
        <Chip label={t('sunnah')} icon="moon" tint={colors.success} active={extra === 'sunnah'} onPress={() => setExtra(extra === 'sunnah' ? 'all' : 'sunnah')} />
        <Chip label={t('inTheCity')} icon="business" active={extra === 'nearby'} onPress={() => setExtra(extra === 'nearby' ? 'all' : 'nearby')} />
        <Chip label={t('toVisit')} icon="ellipse-outline" active={extra === 'todo'} onPress={() => setExtra(extra === 'todo' ? 'all' : 'todo')} />
        <Chip label={t('visited')} icon="checkmark-circle" tint={colors.success} active={extra === 'done'} onPress={() => setExtra(extra === 'done' ? 'all' : 'done')} />
      </Row>

      {groups.length === 0 && <Txt dim center style={{ paddingVertical: 24 }}>{t('noResults')}</Txt>}

      {groups.map(({ c, items }) => {
        const done = items.filter((a) => progress.visits[a.id]).length;
        return (
          <View key={c} style={{ gap: 10 }}>
            <Row gap={10}>
              <Txt style={{ fontSize: 24, lineHeight: 30 }}>{ACTIVITY_EMOJI[c]}</Txt>
              <Txt variant="h2" style={{ flex: 1, fontSize: 17 }}>{t(`cat_${c}`)}</Txt>
              <Row gap={4}>
                <Icon name={CATEGORY_ICON[c]} size={14} color={colors.textDim} />
                <Txt variant="small" color={done === items.length ? colors.success : colors.textDim} style={{ fontWeight: '700' }}>
                  {done}/{items.length}
                </Txt>
              </Row>
            </Row>
            {items.map((a) => (
              <PlaceCard key={a.id} place={a} />
            ))}
          </View>
        );
      })}
    </View>
  );
}
