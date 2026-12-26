import { FirebaseError } from 'firebase/app';
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth';
import { firebase } from '@/services/firebase/app';
import { AuthError, type AuthErrorCode, type AuthService, type Session } from './types';

const CODES: Record<string, AuthErrorCode> = {
  'auth/invalid-credential': 'invalid_credentials',
  'auth/wrong-password': 'invalid_credentials',
  'auth/user-not-found': 'invalid_credentials',
  'auth/user-disabled': 'invalid_credentials',
  'auth/invalid-email': 'invalid_credentials',
  'auth/email-already-in-use': 'email_taken',
  'auth/weak-password': 'weak_password',
  'auth/password-does-not-meet-requirements': 'weak_password',
  'auth/too-many-requests': 'too_many_requests',
  'auth/network-request-failed': 'network',
};

async function run<T>(job: () => Promise<T>): Promise<T> {
  try {
    return await job();
  } catch (e) {
    throw new AuthError((e instanceof FirebaseError && CODES[e.code]) || 'unknown', e instanceof Error ? e.message : undefined);
  }
}

const toSession = (u: FirebaseUser, name = u.displayName): Session => ({
  user: {
    id: u.uid,
    name: name || u.email?.split('@')[0] || '',
    email: u.email ?? '',
    createdAt: u.metadata.creationTime ? new Date(u.metadata.creationTime).toISOString() : '',
  },
});

/** Real accounts. Firebase stores the passwords and keeps the user signed in. */
export class FirebaseAuthService implements AuthService {
  signUp({ name, email, password }: { name: string; email: string; password: string }) {
    return run(async () => {
      const { user } = await createUserWithEmailAndPassword(firebase().auth, email.trim(), password);
      // The account exists now; a failure to save the name must not look like a failed sign-up.
      await updateProfile(user, { displayName: name.trim() }).catch(() => {});
      return toSession(user, name.trim());
    });
  }

  signIn({ email, password }: { email: string; password: string }) {
    return run(async () => toSession((await signInWithEmailAndPassword(firebase().auth, email.trim(), password)).user));
  }

  signOut() {
    return run(() => signOut(firebase().auth));
  }

  async restore() {
    const { auth } = firebase();
    await auth.authStateReady();
    return auth.currentUser ? toSession(auth.currentUser) : null;
  }

  requestPasswordReset(email: string, lang?: string) {
    return run(async () => {
      const { auth } = firebase();
      auth.languageCode = lang ?? null;
      await sendPasswordResetEmail(auth, email.trim());
    });
  }
}
