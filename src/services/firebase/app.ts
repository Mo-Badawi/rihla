import { initializeApp } from 'firebase/app';
import { connectAuthEmulator, type Auth } from 'firebase/auth';
import { connectFirestoreEmulator, initializeFirestore, type Firestore } from 'firebase/firestore';
import { CONFIG } from '@/config';
import { createAuth } from './createAuth';

let cached: { auth: Auth; db: Firestore } | null = null;

/** The Firebase connection, opened the first time it is needed. */
export function firebase() {
  if (!cached) {
    const app = initializeApp(CONFIG.FIREBASE);
    const auth = createAuth(app);
    const db = initializeFirestore(app, { ignoreUndefinedProperties: true });
    if (CONFIG.EMULATOR_HOST) {
      connectAuthEmulator(auth, `http://${CONFIG.EMULATOR_HOST}:9099`, { disableWarnings: true });
      connectFirestoreEmulator(db, CONFIG.EMULATOR_HOST, 8080);
    }
    cached = { auth, db };
  }
  return cached;
}
