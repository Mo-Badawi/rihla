import { Redirect } from 'expo-router';
import { useSettings } from '@/store/settings';

export default function Entry() {
  const { onboarded } = useSettings();
  return <Redirect href={onboarded ? '/journey' : '/welcome'} />;
}
