import type { FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';

/** Web: the browser keeps the sign-in (IndexedDB). */
export const createAuth = (app: FirebaseApp): Auth => getAuth(app);
