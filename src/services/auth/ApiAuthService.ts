import { AuthError, type AuthService, type Session } from './types';

/**
 * REST implementation, ready for the future backend.
 *
 * Expected endpoints (JSON):
 *   POST /auth/signup   { name, email, password }  → { user, token }
 *   POST /auth/signin   { email, password }        → { user, token }
 *   POST /auth/signout  (Bearer token)             → 204
 *   GET  /auth/me       (Bearer token)             → { user, token }
 *   POST /auth/forgot   { email }                  → 204
 * Errors: 401 → invalid_credentials, 409 → email_taken.
 */
export class ApiAuthService implements AuthService {
  constructor(private baseUrl: string) {}

  private async req<T>(path: string, init: RequestInit & { token?: string } = {}): Promise<T> {
    let res: Response;
    try {
      res = await fetch(this.baseUrl + path, {
        ...init,
        headers: {
          'Content-Type': 'application/json',
          ...(init.token ? { Authorization: `Bearer ${init.token}` } : {}),
        },
      });
    } catch {
      throw new AuthError('network');
    }
    if (res.status === 401) throw new AuthError('invalid_credentials');
    if (res.status === 409) throw new AuthError('email_taken');
    if (!res.ok) throw new AuthError('unknown', `HTTP ${res.status}`);
    return (res.status === 204 ? undefined : await res.json()) as T;
  }

  signUp(input: { name: string; email: string; password: string }) {
    return this.req<Session>('/auth/signup', { method: 'POST', body: JSON.stringify(input) });
  }
  signIn(input: { email: string; password: string }) {
    return this.req<Session>('/auth/signin', { method: 'POST', body: JSON.stringify(input) });
  }
  async signOut(session: Session) {
    await this.req<void>('/auth/signout', { method: 'POST', token: session.token }).catch(() => {});
  }
  async restore(session: Session) {
    try {
      return await this.req<Session>('/auth/me', { token: session.token });
    } catch (e) {
      // Offline: keep the user signed in with the cached session.
      if (e instanceof AuthError && e.code === 'network') return session;
      return null;
    }
  }
  async requestPasswordReset(email: string) {
    await this.req<void>('/auth/forgot', { method: 'POST', body: JSON.stringify({ email }) });
  }
}
