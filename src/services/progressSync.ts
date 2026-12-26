import { doc, onSnapshot, runTransaction, type DocumentData } from 'firebase/firestore';
import { EMPTY, fingerprint, mergeProgress, type ProgressState } from '@/store/progressState';
import { firebase } from './firebase/app';

const parse = (d: DocumentData | undefined): ProgressState => ({ ...EMPTY, ...d });

/**
 * Keeps one traveller's progress the same on all their devices, live.
 * Document: `progress/{uid}`. The device copy always works offline; when the
 * server answers, both copies are merged and the result is written back.
 */
export function syncProgress(uid: string, local: () => ProgressState, onRemote: (s: ProgressState) => void) {
  const { db } = firebase();
  const ref = doc(db, 'progress', uid);
  /** What the server has; null until it answered (never write before that). */
  let remote: ProgressState | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let stopped = false;

  const flush = async () => {
    if (stopped || !remote || fingerprint(mergeProgress(remote, local())) === fingerprint(remote)) return;
    try {
      // Read and merge again inside the transaction: another device may have just written.
      await runTransaction(db, async (tx) => {
        const current = parse((await tx.get(ref)).data());
        tx.set(ref, mergeProgress(current, local()));
      });
    } catch {
      schedule(15000);
    }
  };
  const schedule = (ms: number) => {
    clearTimeout(timer);
    if (!stopped) timer = setTimeout(flush, ms);
  };

  const unsubscribe = onSnapshot(
    ref,
    { includeMetadataChanges: true },
    (snap) => {
      if (snap.metadata.fromCache) return;
      remote = parse(snap.data());
      onRemote(remote);
      schedule(500);
    },
    () => {},
  );

  return {
    push: () => schedule(500),
    stop: () => {
      stopped = true;
      clearTimeout(timer);
      unsubscribe();
    },
  };
}
