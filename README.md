# Mari's Metronome

A lightweight browser metronome with adjustable BPM, presets, and a slider. Built for guitar practice and designed so you can add beat subdivisions (eighth notes, sixteenth notes, triplets, etc.) later.

## Stack

| Choice | Why |
|--------|-----|
| **Vite** | Fast dev server and builds, minimal config. Standard for small-to-medium front-end apps. No need for a heavy framework CLI. |
| **React** | Component-based UI makes it straightforward to add a subdivision selector (e.g. quarter / eighth / sixteenth / triplet) as a new component or set of buttons without rewriting the app. |
| **TypeScript** | Type safety and better editor support as the app grows (e.g. when you introduce subdivision types and time signatures). |
| **Web Audio API** | Accurate, low-latency scheduling of clicks. Clicks are scheduled in advance on the audio timeline instead of `setInterval`, so timing stays stable. |
| **Plain CSS** | No extra runtime or build step for styling. You can switch to Tailwind or CSS modules later if you want. |

The metronome logic lives in a custom hook (`useMetronome.ts`). The click generator is a small pure function, so adding subdivisions later is a matter of scheduling more events per beat (e.g. 2 for eighth, 4 for sixteenth, 3 for triplets) without changing the overall architecture.

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [pnpm](https://pnpm.io/) (or npm/yarn)

## Setup

```bash
cd metronome
pnpm install
```

## Run

```bash
pnpm dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## Build

```bash
pnpm build
pnpm preview   # serve the built app locally
```

## Usage

- **Slider**: Drag to set BPM between 40 and 240.
- **Presets**: Click 60, 80, 100, 120, 140, or 160 to jump to that BPM.
- **Start / Stop**: Start or stop the click. The first start may require a user gesture (e.g. click) for the browser to allow audio.

## Possible future features

- **Beat subdivisions**: Quarter, eighth, sixteenth notes, triplets (e.g. a selector that multiplies events per beat and optionally uses a different sound for the downbeat).
- **Time signature**: Beats per bar and accent on the first beat.
- **Visual pulse**: A simple animation synced to the click for visual feedback.
