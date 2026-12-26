/**
 * App-wide configuration.
 *
 * Firebase: paste the web config of your project below (Firebase console →
 * Project settings → Your apps). These values are public by design: they only
 * say which project to talk to. The data is protected by `firestore.rules`.
 * While `apiKey` is empty the app runs without a server and keeps everything
 * on the device. See docs/firebase.md.
 */
const FIREBASE = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? '',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? '',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID ?? '',
};

export const CONFIG = {
  FIREBASE,
  /** True once a Firebase project is configured: real accounts and synced progress. */
  CLOUD: !!FIREBASE.apiKey && !!FIREBASE.projectId,
  /** Development only: host of the Firebase emulators, e.g. 127.0.0.1. */
  EMULATOR_HOST: process.env.EXPO_PUBLIC_FIREBASE_EMULATOR || undefined,
  /** Optional CARTO basemaps key (free at carto.com/basemaps/apikey). Empty = OpenStreetMap tiles. */
  CARTO_KEY: process.env.EXPO_PUBLIC_CARTO_KEY || undefined,
};
