export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Session {
  user: User;
  /** JWT / opaque token from the backend. Local mode uses a fake token. */
  token: string;
}

export type AuthErrorCode =
  | 'invalid_credentials'
  | 'email_taken'
  | 'network'
  | 'unknown';

export class AuthError extends Error {
  constructor(public code: AuthErrorCode, message?: string) {
    super(message ?? code);
  }
}

/**
 * Every auth backend implements this. Screens only talk to this interface,
 * so swapping local → real server is a one-line config change.
 */
export interface AuthService {
  signUp(input: { name: string; email: string; password: string }): Promise<Session>;
  signIn(input: { email: string; password: string }): Promise<Session>;
  signOut(session: Session): Promise<void>;
  /** Restore a saved session (e.g. validate/refresh the token). */
  restore(session: Session): Promise<Session | null>;
  requestPasswordReset(email: string): Promise<void>;
}
