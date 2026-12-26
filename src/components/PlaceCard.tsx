import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, View } from 'react-native';
import type { Place } from '@/data/types';
import { formatDistance } from '@/services/geo';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';
import { CATEGORY_ICON, CATEGORY_TONE, formatMinutes, priceLabel } from './format';
import { alpha, Bouncy, Card, Icon, IconBadge, Press3D, Row, ToneTag, Txt } from './ui';

/** The 3D checkbox: pops and turns green when you check a place. */
export function CheckButton({ placeId, size = 40 }: { placeId: string; size?: number }) {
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
    <Animated.View style={{ transform: [{ scale }] }}>
      <Press3D
        sound={false}
        onPress={() => toggleVisit(placeId)}
        accessibilityLabel="toggle visited"
        accessibilityState={{ checked: done }}
        face={done ? colors.success : colors.surface}
        edge={done ? colors.successInk : colors.borderStrong}
        border={done ? undefined : colors.border}
        radius={size / 2}
        faceStyle={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}
      >
        <Icon name="checkmark" size={size * 0.58} color={done ? '#fff' : alpha(colors.textDim, 0.35)} />
      </Press3D>
    </Animated.View>
  );
}

export function PlaceCard({ place, index, legKm }: { place: Place; index?: number; legKm?: number }) {
  const { l, t, colors } = useSettings();
  const { isVisited } = useProgress();
  const done = isVisited(place.id);
  const tone = CATEGORY_TONE[place.category];

  const meta = [
    place.kind === 'activity' ? null : t(`cat_${place.category}`),
    formatMinutes(place.minutes, t),
    place.price !== undefined ? priceLabel(place.price, t('free')) : null,
    legKm !== undefined ? formatDistance(legKm, { m: t('m'), km: t('km') }) : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <Bouncy sound={false} onPress={() => router.push(`/place/${place.id}`)} accessibilityLabel={l(place.name)} style={{ flexGrow: 1 }}>
      <Card tone={done ? 'success' : undefined} style={{ padding: 12, flexGrow: 1, justifyContent: 'center' }}>
        <Row gap={12}>
          {index !== undefined ? (
            <View
              style={{
                width: 42,
                height: 42,
                borderRadius: 14,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: done ? colors.success : colors.primary,
                borderBottomWidth: 3,
                borderBottomColor: done ? colors.successInk : colors.primaryInk,
              }}
            >
              <Txt variant="h3" color="#fff" center>
                {index + 1}
              </Txt>
            </View>
          ) : (
            <IconBadge name={CATEGORY_ICON[place.category]} tone={done ? 'success' : tone} />
          )}
          <View style={{ flex: 1, gap: 5 }}>
            <Txt
              variant="h3"
              numberOfLines={2}
              style={done ? { textDecorationLine: 'line-through', opacity: 0.65 } : undefined}
            >
              {l(place.name)}
            </Txt>
            <Row gap={5} style={{ flexWrap: 'wrap' }}>
              {place.gem && <ToneTag label={t('gem')} tone="gem" icon="diamond" />}
              {place.must && <ToneTag label={t('must')} tone="must" icon="star" />}
              {place.sunnah && <ToneTag label={t('sunnah')} tone="success" icon="moon" />}
              {place.dayTrip && <ToneTag label={t('dayTrip')} tone="cobalt" icon="car" />}
            </Row>
            <Txt variant="small" dim numberOfLines={1}>
              {meta}
            </Txt>
            {place.area && (
              <Txt variant="small" dim numberOfLines={1}>
                📍 {l(place.area)}
              </Txt>
            )}
          </View>
          <CheckButton placeId={place.id} />
        </Row>
      </Card>
    </Bouncy>
  );
}
