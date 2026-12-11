import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import type { Place } from '@/data/types';
import { formatDistance } from '@/services/geo';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';
import { CATEGORY_ICON, formatMinutes, priceLabel } from './format';
import { Bouncy, Icon, Row, Tag, Txt } from './ui';

/** The animated checkbox: pops and turns green when you check a place. */
export function CheckButton({ placeId, size = 34 }: { placeId: string; size?: number }) {
  const { isVisited, toggleVisit } = useProgress();
  const { colors } = useSettings();
  const done = isVisited(placeId);
  const [scale] = useState(() => new Animated.Value(1));
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    scale.setValue(0.6);
    Animated.spring(scale, { toValue: 1, useNativeDriver: true, friction: 3, tension: 120 }).start();
  }, [done, scale]);

  return (
    <Bouncy sound={false} onPress={() => toggleVisit(placeId)} accessibilityLabel="toggle visited">
      <Animated.View
        style={[
          styles.check,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: done ? colors.success : colors.border,
            backgroundColor: done ? colors.success : 'transparent',
            transform: [{ scale }],
          },
        ]}
      >
        {done && <Icon name="checkmark" size={size * 0.62} color="#fff" />}
      </Animated.View>
    </Bouncy>
  );
}

export function PlaceCard({ place, index, legKm }: { place: Place; index?: number; legKm?: number }) {
  const { l, t, colors } = useSettings();
  const { isVisited } = useProgress();
  const done = isVisited(place.id);

  return (
    <Pressable onPress={() => router.push(`/place/${place.id}`)}>
      {({ pressed }) => (
        <Row
          gap={12}
          style={[
            styles.card,
            {
              backgroundColor: done ? colors.successBg : colors.surface,
              borderColor: done ? colors.success + '55' : colors.border,
              opacity: pressed ? 0.85 : 1,
            },
          ]}
        >
          {index !== undefined ? (
            <View style={[styles.index, { backgroundColor: done ? colors.success : colors.primary }]}>
              <Txt variant="small" color="#fff" center style={{ fontWeight: '800' }}>
                {index + 1}
              </Txt>
            </View>
          ) : (
            <View style={[styles.icon, { backgroundColor: colors.surfaceAlt }]}>
              <Icon name={CATEGORY_ICON[place.category]} size={20} color={colors.primary} />
            </View>
          )}
          <View style={{ flex: 1, gap: 4 }}>
            <Txt
              variant="h2"
              numberOfLines={2}
              style={[{ fontSize: 16, lineHeight: 21 }, done && { textDecorationLine: 'line-through', opacity: 0.7 }]}
            >
              {l(place.name)}
            </Txt>
            <Row gap={6} style={{ flexWrap: 'wrap' }}>
              {place.gem && <Tag label={t('gem')} color={colors.gem} bg={colors.gemBg} icon="diamond" />}
              {place.must && <Tag label={t('must')} color={colors.must} bg={colors.mustBg} icon="star" />}
              {place.sunnah && <Tag label={t('sunnah')} color={colors.success} bg={colors.successBg} icon="moon" />}
              {place.dayTrip && <Tag label={t('dayTrip')} color={colors.primary} bg={colors.surfaceAlt} icon="car" />}
              <Txt variant="small" dim>
                {place.kind === 'activity' ? '' : `${t(`cat_${place.category}`)} · `}
                {formatMinutes(place.minutes, t)}
                {place.price !== undefined ? ` · ${priceLabel(place.price, t('free'))}` : ''}
                {legKm !== undefined ? ` · ${formatDistance(legKm, { m: t('m'), km: t('km') })}` : ''}
              </Txt>
            </Row>
            {place.area && (
              <Txt variant="small" dim numberOfLines={1}>
                📍 {l(place.area)}
              </Txt>
            )}
          </View>
          <CheckButton placeId={place.id} />
        </Row>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: 12, borderRadius: 18, borderWidth: 1 },
  icon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  index: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  check: { borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
});
