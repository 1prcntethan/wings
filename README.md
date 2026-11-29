# Wings

Wings (branded **WINGS**) is a progressive web app for learning calisthenics and keeping a record of your own training. Skill trees, tutorials, and written guides cover the progressions. A dashboard, workout log, and live session tracker record what you actually did.

Live at [wingssw.com](https://wingssw.com).

It grew out of one person's training notes and is used by a real audience: **1,200+ monthly active users**, a **peak of 1,400 daily active users**, an Instagram community of **33k+ followers** ([@wings.sw](https://www.instagram.com/wings.sw/)), and **3.5M+ views**. Most people open it on a phone. The guides teach how a progression is built so you can write your own sessions.

<p align="center">
  <img src="./wings/public/ex1.png" width="30%" alt="Wings screenshot" />
  <img src="./wings/public/ex2.png" width="30%" alt="Wings screenshot" />
  <img src="./wings/public/ex3.png" width="30%" alt="Wings screenshot" />
</p>

<p align="center">
  <img src="./wings/public/ex6.png" width="30%" alt="Wings screenshot" />
  <img src="./wings/public/ex4.png" width="30%" alt="Wings screenshot" />
  <img src="./wings/public/ex5.png" width="30%" alt="Wings screenshot" />
</p>

Routes use `HashRouter`, so in the browser they look like `https://wingssw.com/#/dashboard`.

## Features

### Dashboard

Signed-in home at `/dashboard`.

- Greeting uses the unique username, or the email when no username is set.
- Day streak, longest streak, and a week of dots. A rest day can be logged once the training day is still open. The training day rolls at 4:00 in the browser's local time: before that, logs and streaks still count as the previous day.
- Rank and a progress bar. Rank points come from skill progress plus streak length. Tiers are unranked, bronze, silver, gold, platinum, diamond, ascendant, and ethereal.
- Furthest reached skill in each group (horizontal and vertical push, horizontal and vertical pull, legs, core), with its status and rank points.
- Last workout, with repeat (or resume, if a live draft is open) and a link to the log.
- This month's workout count, tracked time, and total sets.
- Start or resume a live session.
- Shortcuts into training, tutorials, terminology, and the how-to guide. On a wide screen, the four newest guides are listed on the dashboard.
- A squad card sits on the page, labeled coming soon.

### Workout log

Signed-in page at `/workoutlog`.

- Log a workout by hand, or start an empty live session.
- History for the current month, plus older months loaded a page at a time.
- Category filters: all, push, pull, legs, full-body, conditioning.
- Search over workouts that are already loaded.
- Time ranges for the header stats: last 7 days, 2 weeks, 30 days, 3 months, 6 months, 1 year, and all time. The stats are workout count, tracked time, and total sets. Tracked time only includes logs that stored a duration.
- Each card can be copied into the form, edited in place, shared as an image, or deleted.
- The play button copies that log into a new live session and opens it. If a draft is already open, Wings asks before replacing it.
- A manual duration is optional and capped at 240 minutes. It is stored as seconds.

Sharing builds a PNG and uses the Web Share API when the browser can share files. Otherwise it downloads the image.

### Live sessions

`/workoutlog/session`. Planning is separate from the live set.

- Sections are warmup (up to 2), primary skill (up to 2), secondary (up to 3), and volume / accessory (up to 3). Categories are push, pull, legs, full-body, and conditioning.
- Each exercise has a name (picked from the skill list or typed), 1–4 sets, reps or a hold, notes, and rest. Isometric skills start as a hold. Rest runs from 1:00 to 6:00 in 30 second steps, and a new exercise defaults to 1:30.
- Starting locks the plan. The live screen shows the current set, then that exercise's rest timer. Rest can be skipped. There is no rest after the last set. The screen wake lock is requested during the set and the rest.
- A past log copied into a session keeps a "last time" hint. Those old numbers are not written onto the new efforts.
- The draft lives in `localStorage` under `wings-live-session`. The log and the dashboard offer resume or discard. Leaving the planner keeps the draft.
- A session that reaches four hours ends itself, caps the saved duration at 4 hours (14,400 seconds), and says so. A draft left open past four hours is finalized the same way the next time the app opens, including after the tab was closed.
- Saving writes a normal workout log (date, category, sections, duration) and can credit the streak. Rest timers and last-time hints stay on the device.

### Skills

`/skilltree` has two views, remembered on the device:

- **List.** Skills grouped into horizontal push, vertical push, horizontal pull, vertical pull, legs, and core, with search and those filters. Signed-in users set a status: locked, unlocked, in progress, or mastered.
- **Map.** The same graph in `@xyflow/react`. The map chunk loads only when that view is open. A node opens the same detail window as the list: muscles, dynamic or isometric, status, rank points, a link to the tutorial, and a share image once the skill is mastered.

Progress is stored on the user document and syncs across devices through Firestore.

### Tutorials

`/tutorials` is the skill catalog, with a name search and a muscle finder. A published skill page includes the write-up, a progression chart (base, regression, the skill, the next step, and the target), and embedded creator videos when a video exists for that skill. Skills still waiting on a page open `/tutorials/incomplete`.

### Learn hub and guides

`/learn` searches the featured guides and links to tutorials, terminology, and the how-to. `/training` is the full guide index.

These guides have their own pages:

- Beginner Guide
- Progressive Overload in Calisthenics
- Gym vs Calisthenics
- Full Body vs Split Training
- Rest & Recovery
- Push Roadmap
- Pull Roadmap
- Structuring a Calisthenics Workout (Beginner)
- Structuring a Calisthenics Workout (Intermediate)
- Handstand Guide
- Front Lever Guide
- General Nutrition Guide

The training index also links a Google Doc copy of the written guides. A few titles on that index (legs roadmap, planche guide, core, conditioning, bulking vs cutting, plateaus, goal setting) still open the incomplete page.

Other public pages: terminology, how to use Wings, install instructions, about, disclaimer, and a 404 for unknown routes.

### Account

Email and password, or Google. Password reset is on `/resetpassword`. Creating an email account sends a verification message. An unverified address can keep using the app, and a banner says to check the inbox.

Settings (`/settings`):

- Unique username, shown on the dashboard. 2–24 characters, starting with a letter or number, using letters, numbers, spaces, `_`, and `-`. The reservation is case-insensitive (`usernames/{handle}`), so `Alex` and `alex` cannot belong to two accounts. Clearing the name falls back to the email.
- Sign out.
- Link Google onto a password account.
- Delete the account. The confirmation word is `DELETE`, and Wings asks for the password or a fresh Google sign-in. Deletion removes the workout logs, the username reservation, the profile, and the Auth user, and leaves a deletion tombstone so the profile is not recreated.

### Install, offline, and layout

- Installable PWA (`vite-plugin-pwa`), standalone display, with any and maskable icons. The first phone visit can show an add-to-home-screen sheet. `/install` has the manual steps.
- The service worker precaches the app shell, uses stale-while-revalidate for lazy JS and CSS, and cache-first for images. A new version shows a toast: "WINGS updated, tap to reload."
- Phone layout (640px and under) uses a fixed bottom tab bar: Home, Log, Skills, Learn, Account. Wider screens use the top navigation. Page content stays out of the mobile safe areas.
- A top-level error boundary offers a reload. A failed dynamic import reloads once.

## Recent changes

This is what `update1` adds on top of `main`. wingssw.com deploys from `main`, so this list describes the branch until it is merged.

**Logging and the home screen**

- Live sessions: a plan, one set at a time, rest, last-time hints, a local draft with resume or discard, a screen wake lock, and a four-hour auto-end. Manual duration is capped at 240 minutes. ([#12](https://github.com/1prcntethan/wings/pull/12) restored editing and saved the live duration.)
- Workout log filters, time-range stats, search, copy, in-place edit, image share, delete, and the play button that copies a past log into a session. Older history loads on demand.
- Mobile-first dashboard (streak week, rank, in-progress skills, last workout, month stats) and a desktop layout packed into columns. ([#6](https://github.com/1prcntethan/wings/pull/6), [#11](https://github.com/1prcntethan/wings/pull/11))

**Skills and guides**

- Skills list next to the map, and a Learn hub, matched to the mobile screens. ([#8](https://github.com/1prcntethan/wings/pull/8))
- Four guides: Gym vs Calisthenics, Full-body vs Split, Rest & Recovery, and General Nutrition. ([#5](https://github.com/1prcntethan/wings/pull/5))
- Muscle search on the tutorials page, and updated skill-tree icons.
- Share images for a mastered skill and for a logged workout.

**Accounts and rules**

- Case-insensitive unique usernames. ([#4](https://github.com/1prcntethan/wings/pull/4))
- Account deletion that finishes the data wipe before the Auth user is removed, plus a Cloud Function source that can clean up if the client stops after Auth deletion. ([#13](https://github.com/1prcntethan/wings/pull/13))
- Clearer auth errors, email verification that does not block the app, and linking Google onto a password account.
- Skill-status writes check only the changed field, so they stay under the Firestore rules expression cap. ([#7](https://github.com/1prcntethan/wings/pull/7))
- Streak, rank math, and tutorial-link fixes. ([#2](https://github.com/1prcntethan/wings/pull/2))

**Shell and quality**

- The public pages still render if Firebase or Analytics fails to start. ([#3](https://github.com/1prcntethan/wings/pull/3))
- First phone visit leads with add-to-home-screen. ([#9](https://github.com/1prcntethan/wings/pull/9)) Safe areas, and the landing hero stays visible. ([#10](https://github.com/1prcntethan/wings/pull/10))
- Smaller initial download: shared drawings, the skill map, and Firebase load when needed. Update toast instead of a silent service-worker swap.
- Beta label removed. Footer and feedback link updated.
- QA pass so skills, auth, and the workout log stay reachable at every width, with the desktop log actions in a full-width bar above the filters. ([#14](https://github.com/1prcntethan/wings/pull/14))
- GitHub Actions on `update1` and `main`: lint, unit tests, Firestore rules emulator, and production build.

## Tech stack

| Layer | What it is |
|---|---|
| UI | React 19, React Router 7 (`HashRouter`), plain CSS |
| Build | Vite 7, `@vitejs/plugin-react` |
| PWA | `vite-plugin-pwa` (Workbox) |
| Data | Firebase Auth and Cloud Firestore. Optional Analytics, App Check, and Sentry |
| Graphs and inputs | `@xyflow/react` for the skill map, `react-select` for skill and muscle pickers |
| Hosting | Cloudflare Pages for the site. Firestore rules, indexes, and Functions are deployed with the Firebase CLI |
| Tests | Node's built-in test runner, plus `@firebase/rules-unit-testing` against the Firestore emulator |

There is no Tailwind setup and no CSS modules. Global styles live in `wings/src/index.css` and `wings/src/App.css`. Pages and components import their own CSS files.

## Project structure

The Vite app is the `wings/` directory inside this repo. `src/utilites/` is spelled that way on purpose. Do not rename it.

```
firestore.rules            security rules
firestore.indexes.json     composite indexes for workout history
firebase.json              rules, indexes, Functions, emulator ports
functions/                 Auth onUserDeleted cleanup
docs/                      product brief and the live-session notes
.github/workflows/ci.yml
wings/                     the app
  index.html
  vite.config.js
  public/
  src/
    main.jsx               error boundary, Sentry, chunk-reload
    App.jsx                routes
    pages/                 screens, tutorials, guides
    components/
    config/                firebase, auth, firestore
    utilites/              session math, stats, usernames, skill data, drawings
```

Firestore access from the UI goes through `wings/src/config/firestore.js`.

## Local setup

Requirements match CI: Node.js 22, and a JDK (CI uses Temurin 21) for the Firestore emulator.

```bash
git clone https://github.com/1prcntethan/wings.git
cd wings/wings
npm install
npm run dev
```

Create `wings/.env.local` with your own Firebase web config. Names only:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Optional:

- `VITE_MEASUREMENT_ID` turns on Firebase Analytics. Without it, Analytics is skipped.
- `VITE_SENTRY_DSN` loads Sentry. Unset means Sentry never loads.
- `VITE_APPCHECK_SITE_KEY` turns on App Check. `VITE_APPCHECK_PROVIDER` is `enterprise` unless you set it to `v3`.
- `VITE_USE_EMULATORS=true` points Auth at `127.0.0.1:9099` and Firestore at `127.0.0.1:8080`.

Scripts, from `wings/`:

| Command | What it does |
|---|---|
| `npm run dev` | Vite dev server |
| `npm run build` | Production build into `wings/dist` |
| `npm run preview` | Serve that build locally |
| `npm run lint` | ESLint |
| `npm test` | Unit tests, then the Firestore rules tests in the emulator (`demo-wings`) |

`npm test` needs Java because `npm run test:rules` starts the Firestore emulator. The rules tests live in `wings/src/config/firestore.rules.test.js`. Unit tests cover the live session, usernames, workout stats, streaks, skill groups, auth bootstrap, and the install-sheet platform checks.

`wings/scripts/emulator-e2e.mjs` is a separate Auth and Firestore emulator script. Run it on its own, from the repo root, with the Firebase CLI from the app's `node_modules`:

```bash
./wings/node_modules/.bin/firebase emulators:exec --project demo-wings --only auth,firestore "node wings/scripts/emulator-e2e.mjs"
```

## Deployment

[wingssw.com](https://wingssw.com) is Cloudflare Pages, deployed from `main`. The project to build is `wings/` (`npm run build`, output `dist`). `update1` is the working branch and is not the live site until it is merged to `main`.

Ship `firestore.rules` with the Firebase CLI whenever the app that depends on them ships. Deploy `firestore.indexes.json` in the same step when the workout-history queries change:

```bash
firebase deploy --only firestore:rules,firestore:indexes
```

`functions/index.js` (`cleanupDeletedUser`) deletes a removed user's workout logs, username reservation, and profile document if the client stops after the Auth user is gone. Deploy that function on its own with `firebase deploy --only functions`. The Pages build leaves it untouched.

Set the `VITE_*` variables in the Pages project. Leave App Check enforcement off in Firebase until `VITE_APPCHECK_SITE_KEY` is actually set on the deployed site. With the variable empty, the client does not initialize App Check.

## License

All rights reserved. This code is publicly viewable for portfolio purposes, but is not licensed for reuse, modification, or redistribution without permission.

## Author

Built by [Ethan Tay](https://github.com/1prcntethan) ([1prcntethan](https://github.com/1prcntethan)).

[ethantay1prcnt@gmail.com](mailto:ethantay1prcnt@gmail.com) · [LinkedIn](https://linkedin.com/in/ethanjtay)

Product contact, from the site footer: [wings.sw.official@gmail.com](mailto:wings.sw.official@gmail.com).
