# Connecting Rihla to Firebase

Firebase gives Rihla real accounts (Authentication) and progress that follows
the traveller to every device (Cloud Firestore). The free Spark plan is enough
to start, with no card needed.

## 1. Create the project (once, in the browser)

1. Open <https://console.firebase.google.com> and create a project, e.g. `rihla`.
   Google Analytics is not needed.
2. **Authentication** → Get started → Sign-in method → turn on **Email/Password**.
3. **Authentication** → Settings → Authorized domains → add `mo-badawi.github.io`.
4. **Firestore Database** → Create database → **production mode** → pick a
   location near your users. The location can't be changed later.
5. **Firestore Database** → Rules → replace everything with the content of
   [`firestore.rules`](../firestore.rules) → **Publish**.
6. **Project settings** → Your apps → Web (`</>`) → register the app → copy the
   `firebaseConfig` values.

## 2. Give the values to the app

Put `apiKey`, `authDomain`, `projectId` and `appId` in `src/config.ts` as the
defaults, commit and push. These four values are public by design: they are in
every Firebase web app, and the rules protect the data. A **service account
key** (a JSON file with `private_key`) is a real secret and never belongs here.

While `apiKey` is empty, the app keeps accounts and progress on the device.

## How it works

- `src/services/auth/FirebaseAuthService.ts`: sign-up, sign-in, reset email.
- `src/services/progressSync.ts`: one document per traveller, `progress/{uid}`,
  updated live on all their devices.
- `src/store/progressState.ts`: merges two copies place by place, latest change
  wins, so check-ins made offline on two devices are both kept.
- The app stays offline-first and optional: guests can skip sign-up, and what
  they did moves into their account when they sign in.

## Testing without a real project

With Java 25+ (or Java 21 and `firebase-tools@14`): `npx firebase-tools emulators:start --project demo-rihla`, then
start the app with `EXPO_PUBLIC_FIREBASE_API_KEY=demo`,
`EXPO_PUBLIC_FIREBASE_PROJECT_ID=demo-rihla` and
`EXPO_PUBLIC_FIREBASE_EMULATOR=127.0.0.1`.
