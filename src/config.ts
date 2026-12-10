/**
 * App-wide configuration.
 *
 * When the backend is ready:
 *   1. set AUTH_PROVIDER to 'api'
 *   2. set API_BASE_URL (or EXPO_PUBLIC_API_URL in a .env file)
 *   3. implement the endpoints described in src/services/auth/ApiAuthService.ts
 * Nothing in the screens needs to change.
 */
export const CONFIG = {
  AUTH_PROVIDER: (process.env.EXPO_PUBLIC_AUTH_PROVIDER ?? 'local') as 'local' | 'api',
  API_BASE_URL: process.env.EXPO_PUBLIC_API_URL ?? 'https://api.rihla.app/v1',
  /** Progress sync to the server (no-op until a backend exists). */
  SYNC_ENABLED: process.env.EXPO_PUBLIC_SYNC === 'true',
  /** Optional CARTO basemaps key (free at carto.com/basemaps/apikey). Empty = OpenStreetMap tiles. */
  CARTO_KEY: process.env.EXPO_PUBLIC_CARTO_KEY || undefined,
};
