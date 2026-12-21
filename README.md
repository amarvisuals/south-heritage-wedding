# The South Indian Royal Wedding Experience (`south-theme-wedding`)

A bespoke, mobile-first South Indian digital wedding invitation template built with **React 19, TypeScript, Tailwind CSS v4, Framer Motion**, and **HTML5 Canvas**.

---

## Key Experience Features

1. **Cultural Flatlay Editorial Cover (`SouthCoverVeil`)**
   - Fullscreen `#ecdfc2` cover veil with blurred ambient halo on desktop and crisp 9:16 cultural puja flatlay (brass lotus *urli*, lit *nilavilakku* lamp with jasmine *gajra*, mouli-tied sugarcane stems, and turmeric/kumkum brass *thali*) framing dynamic cream parchment typography bound directly to `src/data/southWeddingData.ts`.
   - Clicking **"Tap to enter →"** plays a warm tanpura/temple chime synthesis and unlocks optional ambient classical music (`public/audio/raag-yaman.mp3`) while releasing page scroll.

2. **Multi-Layer 2.5D Temple Entrance Hero (`SouthHeroSection`)**
   - Differential parallax layers uniting dawn clouds, misty Western Ghats mountains, a cursor-reactive **14-bird flocking silhouette canvas**, slow-drifting rose petal SVGs, golden multi-tiered South Indian Dravidian *gopuram* cutout, and foreground marble colonnade couple walking hand-in-hand.
   - As guests scroll, **`Drashti WEDS Akash`** tilts and tucks seamlessly behind the 7 golden kalash spires of the temple crest while `"Keep scrolling ↓"` floats cleanly above.

3. **Family Blessings Arch Card & Peacock Bridge (`FamilyBlessingsSection`)**
   - Double-gold cusped scalloped parchment arch crowned with an olive-green Ganesha emblem, flanked by emerald tropical banana leaves that gently fan outward on scroll, transitioning via twin peacocks overlooking a chhatri terrace bridge.

4. **Interactive 3D Carved Gaja-Lakshmi Doors (`CelebrationDoorsSection`)**
   - Warm ochre sandstone wall featuring **5 carved teakwood Gaja-Lakshmi frames** (`Sangeet Night`, `Haldi & Mehendi`, `Ring Ceremony`, `Wedding`, `Reception`).
   - Scroll-triggered & click-interactive (`rotateY ±104deg` with 3D perspective) lotus-carved double wooden door leaves with antique brass ring knockers hinge open to reveal scenic watercolor/gouache venue panels and crisp `Crimson Pro` schedule details.

5. **Ceremonial Gathbandhan Knot, Spring Countdown & Nalukettu Finale (`GathbandhanCountdownSection`)**
   - Crimson & turmeric zari silk **Gathbandhan** knot bridging smoothly into a golden royal elephant line-art medallion, real-time `Asia/Kolkata` timezone countdown rendered in `Space Mono` with spring blur-rolling digit transitions, and a serene South Indian *Nalukettu* veranda courtyard finale.

---

## Reusing This Template for Any Client

Edit **only one file** to customize an entire wedding:

```ts
src/data/southWeddingData.ts
```

Fields available for instant client editing:
- `cover`: Couple cover names, connector (`&`), celebration dates, venue name, poster background image.
- `hero`: Display bride & groom names, connector word, scroll cue label.
- `blessings`: Parents & maternal/paternal lineage lines for both bride (`Chi. Sou.`) and groom (`Chi.`).
- `celebrations.events`: Ceremony array (`title`, `dateDisplay`, `timeDisplay`, `venueDisplay`, `sceneImage`).
- `countdown`: `targetIsoString` (e.g. `'2027-08-29T18:00:00+05:30'`), `timezone`, headline & message.
- `audio`: Path to MP3/audio file in `public/audio/`.

---

## Local Development & Build

```bash
npm install
npm run dev
```

Verify TypeScript & build production bundle:

```bash
npm run typecheck
npm run build
```
