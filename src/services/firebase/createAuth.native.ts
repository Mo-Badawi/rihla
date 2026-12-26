import AsyncStorage from '@react-native-async-storage/async-storage';
import type { FirebaseApp } from 'firebase/app';
import * as FirebaseAuth from 'firebase/auth';

// Only the React Native build of firebase/auth has this; its public types don't list it.
const { getReactNativePersistence } = FirebaseAuth as unknown as {
  getReactNativePersistence: (storage: typeof AsyncStorage) => FirebaseAuth.Persistence;
};

/** Phones: keep the sign-in in AsyncStorage, or it is lost when the app closes. */
export const createAuth = (app: FirebaseApp): FirebaseAuth.Auth =>
  FirebaseAuth.initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
