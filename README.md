# Kinderwelt

A bilingual German and English library of twelve creative and learning activities. One parent-controlled session covers the whole library. The production build caches the app, fonts and activities for offline use after the initial load. There are no accounts, ads, tracking scripts or backend.

## Run and verify

```bash
npm ci
npm run dev
```

Open the URL printed by Vite. Use localhost or HTTPS for the PIN and service worker. A parent can select German or English at first setup.

```bash
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

The browser tests build the production app and use a local preview on port 4273. They exercise all twelve activities, age filters, both languages, retries, parent controls, saved pictures and offline reloads. For a manual production preview run `npm run preview`.

## Production deployment

From the production checkout, update and build with the committed dependency lockfile:

```bash
git pull --ff-only && npm ci --include=dev && npm run build
```

`npm ci` installs the locked dependency versions without rewriting `package-lock.json`. The build includes development dependencies such as TypeScript and Vite. TypeScript build caches are ignored by Git.

When upgrading an older checkout that has local changes to `package-lock.json` and `tsconfig.tsbuildinfo`, save those two files in a stash before running the deployment command:

```bash
git stash push -m "Old production build files" -- package-lock.json tsconfig.tsbuildinfo
```

Keep the stash as a backup. Restoring it after updating would reintroduce the old generated changes.

## Activities

The age ranges are suggestions. Four-year-olds may enjoy either of the first two groups. The home screen opens with all groups visible and remembers the last filter used. Choosing a different group is always available.

| Age | German / English | Activity |
| --- | --- | --- |
| 2–4 together | Malen / Draw | Paint freehand, undo, save and revisit pictures. |
| 2–4 together | Ausmalen / Color | Tap to color three pictures. |
| 2–4 together | Formen finden / Shape match | Match a silhouette to one of two or three pieces. |
| 2–4 together | Muster / Patterns | Extend repeating units of two or three shapes. |
| 4–6 | Buchstaben / Letters | Hear, match and trace A–Z. |
| 4–6 | Zahlen / Numbers | Count, hear and trace 1–10. |
| 4–6 | Wörter bauen / Word builder | Copy a word or build it from a picture using letter tiles. |
| 4–6 | Zahlenpaare / Number pairs | Use counters to complete five- and ten-frames. |
| 7–9 | Lesedetektive / Story detectives | Find details and make inferences from short stories. |
| 7–9 | Zahlensprünge / Number hops | Add and subtract in steps of one and ten up to 20 or 100. |
| 7–9 | Rechengarten / Math garden | Multiply and divide with rows of flowers. |
| 7–9 | Uhrzeit / Tell time | Read and set an analog clock to five-minute precision. |

[Activity research and roadmap](./RESEARCH.md) explains the age choices, curriculum references, evidence, competing approaches and ideas for the next release.

## Parent controls and local data

On first use a parent creates a four-digit PIN and chooses a 5, 10, 20 or 30 minute session. The same countdown applies to every activity. Reloading the page preserves the deadline. When it expires, activities give way to a break screen. The PIN is stored as a salted SHA-256 hash in browser storage. It protects the app settings from casual changes. Use the device’s parental controls to restrict access to the rest of the device.

Preferences, the age filter, PIN hash, deadline and coloring progress use `localStorage`. Saved drawings use IndexedDB. Clearing site data removes them. New practice rounds stay in memory and reset on leaving the tool or starting another mode. There is no child profile, date of birth or score history.

The Listen controls use the browser's speech synthesis. Voice availability, network requirements and pronunciation depend on the device. Activities work with sound off. A parent can also enable full screen where supported.

## Adding an activity

Create a component under `src/tools`, register it in the appropriate group in `src/Home.tsx`, add its art to `src/shared/Art.tsx` and both languages to `src/shared/i18n.ts`. The story bank and word tiles are language-specific content. For question rounds, `src/shared/Practice.tsx` manages progress, hints, retries, completion and replay. Generate the questions and choices once per round so timer ticks cannot change them. Add browser coverage under `tests/`.
