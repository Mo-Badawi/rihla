import { CONFIG } from '@/config';
import type { Session } from './auth';
import type { ProgressState } from '@/store/progress';

/**
 * Progress sync with the future backend.
 *   PUT /me/progress  (Bearer token)  body: ProgressState
 *   GET /me/progress  (Bearer token)  → ProgressState
 * The app is offline-first: progress is always saved on the device and
 * pushed when possible. Until SYNC_ENABLED is true this does nothing.
 */
export async function pushProgress(session: Session | null, state: ProgressState): Promise<void> {
  if (!CONFIG.SYNC_ENABLED || !session) return;
  try {
    await fetch(`${CONFIG.API_BASE_URL}/me/progress`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.token}` },
      body: JSON.stringify(state),
    });
  } catch {
    // offline: will be retried on the next change
  }
}

export async function pullProgress(session: Session | null): Promise<ProgressState | null> {
  if (!CONFIG.SYNC_ENABLED || !session) return null;
  try {
    const res = await fetch(`${CONFIG.API_BASE_URL}/me/progress`, {
      headers: { Authorization: `Bearer ${session.token}` },
    });
    return res.ok ? ((await res.json()) as ProgressState) : null;
  } catch {
    return null;
  }
}
