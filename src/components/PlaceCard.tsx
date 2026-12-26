import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, View } from 'react-native';
import type { Place } from '@/data/types';
import { formatDistance } from '@/services/geo';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';
import { CATEGORY_ICON, CATEGORY_TONE, formatMinutes, priceLabel } from './format';
import { tone as toneOf } from '@/theme/colors';
import { Bouncy, BRAND, Icon, Pill, Row, Ticket, Txt } from './ui';

/** The ticket punch: an empty ring, stamped green when you've been there. */
export function CheckButton({ placeId, size = 42, ink }: { placeId: string; size?: number; ink?: boolean }) {
  const { isVisited, toggleVisit } = useProgress();
  const { colors } = useSettings();
  const done = isVisited(placeId);
  // `ink`: drawn in dark ink, for tickets printed on a bright colour.
  const ring = ink ? BRAND.ink : colors.border;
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
      <Bouncy
        sound={false}
        onPress={() => toggleVisit(placeId)}
        accessibilityLabel="toggle visited"
        accessibilityState={{ checked: done }}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
          borderWidth: 2.5,
          borderColor: done ? colors.success : ring,
          backgroundColor: done ? colors.success : 'transparent',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name="checkmark" size={size * 0.56} color={done ? toneOf(colors, 'success').on : ring} />
      </Bouncy>
    </Animated.View>
  );
}

export function PlaceCard({ place, index, legKm, replace }: { place: Place; index?: number; legKm?: number; replace?: boolean }) {
  const { l, t, colors } = useSettings();
  const { isVisited } = useProgress();
  const done = isVisited(place.id);
  const tn = toneOf(colors, done ? 'success' : CATEGORY_TONE[place.category]);

  const meta = [
    place.kind === 'activity' ? null : t(`cat_${place.category}`),
    formatMinutes(place.minutes, t),
    place.price !== undefined ? priceLabel(place.price, t('free')) : null,
    legKm !== undefined ? formatDistance(legKm, { m: t('m'), km: t('km') }) : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <Bouncy
      sound={false}
      onPress={() => (replace ? router.replace(`/place/${place.id}`) : router.push(`/place/${place.id}`))}
      accessibilityLabel={l(place.name)}
      style={{ flexGrow: 1 }}
    >
      <Ticket
        row
        stubFirst
        r={8}
        style={{ flexGrow: 1 }}
        dot={colors.bg}
        stubColor={tn.main}
        stubStyle={{ width: 62, alignItems: 'center', justifyContent: 'center' }}
        stub={
          index !== undefined ? (
            <Txt variant="title" color={tn.on} center>
              {index + 1}
            </Txt>
          ) : (
            <Icon name={CATEGORY_ICON[place.category]} size={25} color={tn.on} />
          )
        }
        main={
          <Row gap={10} style={{ flexGrow: 1, minHeight: 92, paddingVertical: 13, paddingHorizontal: 16 }}>
            <View style={{ flex: 1, gap: 5, opacity: done ? 0.6 : 1 }}>
              <Txt variant="h3" numberOfLines={2}>
                {l(place.name)}
              </Txt>
              <Txt variant="small" dim numberOfLines={1}>
                {meta}
              </Txt>
              {place.area && (
                <Txt variant="small" dim numberOfLines={1}>
                  {l(place.area)}
                </Txt>
              )}
              {(place.gem || place.must || place.sunnah || place.dayTrip) && (
                <Row gap={5} style={{ flexWrap: 'wrap' }}>
                  {place.gem && <Pill label={t('gem')} tone="gem" icon="diamond" />}
                  {place.must && <Pill label={t('must')} tone="must" icon="star" />}
                  {place.sunnah && <Pill label={t('sunnah')} tone="success" icon="moon" />}
                  {place.dayTrip && <Pill label={t('dayTrip')} tone="cobalt" icon="car" />}
                </Row>
              )}
            </View>
            <CheckButton placeId={place.id} />
          </Row>
        }
      />
    </Bouncy>
  );
}
