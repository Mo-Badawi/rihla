import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { authService, type Session } from '@/services/auth';
import { loadJSON, saveJSON } from './storage';

interface AuthCtx {
  session: Session | null;
  ready: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  requestPasswordReset: (email: string, lang?: string) => Promise<void>;
}

const KEY = 'rihla.session.v1';
const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await loadJSON<{ session: Session | null }>(KEY, { session: null });
      if (saved.session) setSession(await authService.restore(saved.session));
      setReady(true);
    })();
  }, []);

  const persist = useCallback((s: Session | null) => {
    setSession(s);
    saveJSON(KEY, { session: s });
  }, []);

  const value = useMemo<AuthCtx>(
    () => ({
      session,
      ready,
      signIn: async (email, password) => persist(await authService.signIn({ email, password })),
      signUp: async (name, email, password) => persist(await authService.signUp({ name, email, password })),
      signOut: async () => {
        if (session) await authService.signOut(session);
        persist(null);
      },
      requestPasswordReset: (email, lang) => authService.requestPasswordReset(email, lang),
    }),
    [session, ready, persist],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth(): AuthCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error('useAuth outside AuthProvider');
  return c;
}
