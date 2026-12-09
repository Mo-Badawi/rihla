import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthError, type AuthService, type Session, type User } from './types';

/**
 * On-device auth used until the backend exists. Accounts live only on this
 * device. It is NOT secure storage of passwords: it exists so the full
 * sign-up/sign-in flow can be designed and tested today.
 */
const KEY = 'rihla.local-accounts.v1';

type Stored = User & { passwordHash: string };

/** Tiny non-cryptographic hash, just to avoid keeping plain text around. */
function hash(s: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

async function load(): Promise<Stored[]> {
  const raw = await AsyncStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as Stored[]) : [];
}

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));
const toSession = ({ passwordHash: _p, ...user }: Stored): Session => ({
  user,
  token: `local.${user.id}`,
});

export class LocalAuthService implements AuthService {
  async signUp({ name, email, password }: { name: string; email: string; password: string }) {
    await delay(500);
    const all = await load();
    const e = email.trim().toLowerCase();
    if (all.some((u) => u.email === e)) throw new AuthError('email_taken');
    const user: Stored = {
      id: `u_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`,
      name: name.trim(),
      email: e,
      createdAt: new Date().toISOString(),
      passwordHash: hash(e + ':' + password),
    };
    await AsyncStorage.setItem(KEY, JSON.stringify([...all, user]));
    return toSession(user);
  }

  async signIn({ email, password }: { email: string; password: string }) {
    await delay(500);
    const e = email.trim().toLowerCase();
    const u = (await load()).find((x) => x.email === e);
    if (!u || u.passwordHash !== hash(e + ':' + password)) {
      throw new AuthError('invalid_credentials');
    }
    return toSession(u);
  }

  async signOut() {}

  async restore(session: Session) {
    const u = (await load()).find((x) => x.id === session.user.id);
    return u ? toSession(u) : null;
  }

  async requestPasswordReset() {
    await delay(400);
  }
}
