export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Session {
  user: User;
}

export type AuthErrorCode =
  | 'invalid_credentials'
  | 'email_taken'
  | 'weak_password'
  | 'too_many_requests'
  | 'network'
  | 'unknown';

export class AuthError extends Error {
  constructor(public code: AuthErrorCode, message?: string) {
    super(message ?? code);
  }
}

/**
 * Every auth backend implements this. Screens only talk to this interface,
 * so on-device accounts and Firebase are interchangeable (see config.ts).
 */
export interface AuthService {
  signUp(input: { name: string; email: string; password: string }): Promise<Session>;
  signIn(input: { email: string; password: string }): Promise<Session>;
  signOut(session: Session): Promise<void>;
  /** Restore a saved session (null = no longer signed in). */
  restore(session: Session): Promise<Session | null>;
  /** `lang`: language of the email. */
  requestPasswordReset(email: string, lang?: string): Promise<void>;
}
