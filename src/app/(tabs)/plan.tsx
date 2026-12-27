import { useState } from 'react';
import { daysLabel } from '@/components/format';
import { PlanForm } from '@/components/plan/PlanForm';
import { PlanView } from '@/components/plan/PlanView';
import { Screen } from '@/components/Screen';
import { PageHeader } from '@/components/ui';
import { CITIES } from '@/data/world';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';

/** Plan my trip: the questions first, then the plan. */
export default function Plan() {
  const { t, l, lang } = useSettings();
  const { plan, currentCityId } = useProgress();
  const [editing, setEditing] = useState(false);
  const planned = plan && CITIES[plan.legs[0]?.cityId];
  const city = planned || CITIES[currentCityId ?? 'istanbul'];

  if (planned && !editing) {
    return (
      <Screen key="plan">
        <PageHeader title={t('planYours')} subtitle={`${l(city.name)} · ${daysLabel(plan.legs[0].days.length, lang)}`} />
        {/* A new plan starts on its own right day. */}
        <PlanView key={`${plan.startDate}|${plan.legs[0].days.length}`} city={city} plan={plan} onEdit={() => setEditing(true)} />
      </Screen>
    );
  }
  return (
    <Screen key="form">
      <PageHeader title={t('planTitle')} subtitle={t('planSub')} />
      <PlanForm city={city} onDone={() => setEditing(false)} onCancel={planned ? () => setEditing(false) : undefined} />
    </Screen>
  );
}
