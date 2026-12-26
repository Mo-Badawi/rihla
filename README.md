# Rihla · رحلة

**Your journey around the world, one city at a time.**

Land, drop your bags at the hotel, open Rihla and tap **"Here we go! Let's start"**.
Every place worth seeing is on the list, from famous icons to hidden gems only locals
know. Check them off as you go. When every place is checked, the city is stamped as
**complete** in your travel passport.

First stop: **Istanbul**, with **117 places in 12 districts** (71 of them hidden gems, 21 must-sees), from Silivri in the far west to Ağva in the far east, and **55 things to do**.

## Features

| | |
|---|---|
| 🗺️ **Milestones** | World → Country → City → District → Place. Districts and cities "complete" with a celebration and a passport stamp. |
| 💎 **Hidden gems** | Every place is tagged *Must-see* or *Hidden gem*, with an **insider tip**, time needed and entry info. |
| 🧭 **Closest next stop** | Always suggests the nearest unvisited place: from your GPS, else your last check-in, else the city center. |
| 🔀 **Smart route** | Orders every remaining place so you never cross the city twice (nearest-neighbour + 2-opt). |
| 🪂 **Things to do** | 55 activities in 8 moods: action (skydiving, paragliding, zip lines, shooting range, karting…), water (diving, canoe, sailing, aquariums), nature & hiking, sports (traditional archery, climbing, skiing), family, workshops & food, calm and spiritual. Filters for kids, sunnah sports and in-city vs day trips. Halal-friendly: no bars, nightlife, gambling or mixed bathing. Bonus stamps that don't block finishing the city. |
| 🗺️ **Map** | Interactive map with the whole route drawn on it: numbered stops, next stop highlighted, visited places in green, "you are here" dot, full-screen mode, *Show on map* from any place. Leaflet + OpenStreetMap tiles, no API key needed. Light & dark. Optional CARTO styles with a free key (see below). |
| 🌍 **3 languages** | English, العربية (full right-to-left layout), Türkçe. Switch instantly, no restart. Defaults to the phone's language. |
| 🎨 **Design** | Built on the Sarman design system ("a Turkish mosque"): İznik tile walls with soft glows, a çini tile band on every top bar, content on calm paper panels, glazed cards with a solid edge, tactile 3D buttons, an Istanbul skyline (sunset by day, moonlight by night) and a parchment **treasure map** of the city's districts. Fonts: **Rubik** for English and Turkish, **Cairo** for Arabic. One shared UI kit (`src/components/ui.tsx`). |
| 🖥️ **Responsive** | Phone: bottom tabs, one column. Tablet: cards in two columns. PC (1024px+): a sidebar on the reading-start side (right in Arabic) with the city's progress, content up to 1240px wide, the city page split into a tools column (closest stop, search, treasure map) and the places grid (`src/components/layout.tsx`: `Grid`, `Split`, `useLayout`). |
| 🌓 **Themes** | System / Light / Dark (limestone light theme, GitHub-style dark theme; turquoise, cobalt, coral and gold). Quick toggle in the top bar. |
| 🔊 **Interactive** | Original sound effects (check, uncheck, district done, city fanfare, journey start), haptics, bouncy buttons, confetti. |
| 📘 **Passport** | Stats, city stamps, 10 achievements, recent check-ins, your own notes ("memories") per place. |
| 👤 **Accounts** | Sign up / sign in / forgot password, **skippable**. Works offline today and is backend-ready (see below). |

## Run it

You need Node 20+ and the **Expo Go** app on your phone.

```bash
npm install
npx expo start          # scan the QR code with Expo Go (Android) or the Camera app (iOS)
npx expo start --web    # or run it in a browser
```

Checks:

```bash
npm run typecheck
npx eslint src
```

## Project layout

```
src/
  app/                    ← screens (Expo Router: every file is a route)
    welcome.tsx             language picker, sign up / sign in / skip
    auth/sign-in.tsx        auth/sign-up.tsx
    (tabs)/journey.tsx      home: "Here we go!", your world
    (tabs)/passport.tsx     stats, stamps, achievements
    (tabs)/settings.tsx     account, language, theme, sound
    city/[id].tsx           the checklist: filters, districts, closest next, smart route
    place/[id].tsx          details, insider tip, check-in, directions, your note
    map/[id].tsx            full-screen map with the route
  data/
    types.ts                the data model
    world.ts                countries & cities registry
    cities/istanbul/        Istanbul: 12 districts, 117 places + 55 activities in EN/AR/TR
  services/
    auth/                   AuthService interface, LocalAuthService, ApiAuthService
    sync.ts                 progress sync (offline-first; no-op until the backend exists)
    geo.ts                  distances, nearest place, route planner
  components/map/           RouteMap (Leaflet, Expo DOM component) + CityMap wrapper
    feedback.ts             sound effects + haptics
  store/                    settings, auth and progress state (persisted with AsyncStorage)
  i18n/strings.ts           all UI text in 3 languages
  components/               UI kit (Txt, Button, Card, Chip, Segmented, Toggle, TilePattern…), place card, celebration
  theme/                    colors.ts (palette + tones), fonts.ts (Rubik + Cairo)
scripts/generate-sounds.js  synthesises the sound effects (no licensing issues)
```

## Add a new city

1. Create `src/data/cities/<city>/index.ts` exporting a `City` (see `istanbul/` as the template).
   Every text field is `{ en, ar, tr }`, and every place needs `lat`/`lng`.
2. Register it in `src/data/world.ts`: add it to `CITIES` and to its country's `cityIds`,
   and remove it from `upcoming`.

That's it. Progress, routes, celebrations and the passport pick it up automatically.
A new country is just one more entry in `COUNTRIES`.

## Connecting the backend (later)

The app is **offline-first** and already talks to an `AuthService` interface.
When the server is ready, create a `.env` file:

```
EXPO_PUBLIC_AUTH_PROVIDER=api
EXPO_PUBLIC_API_URL=https://your-server.com/v1
EXPO_PUBLIC_SYNC=true
```

and implement these endpoints (JSON):

| Method | Path | Body | Returns |
|---|---|---|---|
| POST | `/auth/signup` | `{ name, email, password }` | `{ user, token }` (409 if email taken) |
| POST | `/auth/signin` | `{ email, password }` | `{ user, token }` (401 if wrong) |
| POST | `/auth/signout` | (Bearer token) | 204 |
| GET | `/auth/me` | (Bearer token) | `{ user, token }` |
| POST | `/auth/forgot` | `{ email }` | 204 |
| GET | `/me/progress` | (Bearer token) | `ProgressState` |
| PUT | `/me/progress` | `ProgressState` | 204 |

`user` = `{ id, name, email, createdAt }`. `ProgressState` is defined in `src/store/progress.tsx`.
Until then, `LocalAuthService` keeps accounts on the device only, so the whole flow can be
used and tested today. It is not secure storage, so don't ship it as the real auth.

## Roadmap

- [x] Istanbul: 117 places across all of the city, hidden gems, insider tips, 3 languages
- [x] 55 halal-friendly things to do (action, water, nature, sports, family, workshops, calm, spiritual)
- [x] Closest-next-stop + smart route ordering
- [x] Interactive map with the tour drawn on it
- [ ] Walking/transit times from a routing API
- [ ] More Turkish cities: Cappadocia, Bursa, Trabzon, Antalya, İzmir
- [ ] Then the world 🌍
- [ ] Backend: accounts + cloud sync, photos per check-in

## Map tiles

By default the map uses OpenStreetMap tiles, which need no key.
For the CARTO "Voyager" and dark styles, get a free key at https://carto.com/basemaps/apikey and:

- **Locally:** put `EXPO_PUBLIC_CARTO_KEY=your-key` in a `.env` file.
- **GitHub Pages:** add a repository secret named `CARTO_KEY` (Settings → Secrets and variables → Actions), then re-run the deploy.

## Web version (GitHub Pages)

Every push to `main` builds the web app and deploys it with GitHub Actions
(`.github/workflows/pages.yml`) to **https://mo-badawi.github.io/rihla/**.
The base path is set in `app.json` → `experiments.baseUrl`.
