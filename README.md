# Daily Rituals — Habit Tracker

Single-page habit tracker built with React, TypeScript, and Vite. Create habits, set weekly targets, and log completions across the last seven days. All data is saved in `localStorage`, so everything stays on the device.

## Features

- Add habits with a custom name, weekly goal (1–7), and accent color.
- Toggle completions for the past week with one tap per day.
- Automatically calculated weekly progress, daily completions, and longest streak.
- Responsive layout that works on both desktop and mobile.
- Unit tests for the core date/streak utilities via Vitest.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173 to start tracking habits. The project also includes:

- `npm run test` – run Vitest unit tests.
- `npm run build` – type-check and create a production build.
- `npm run preview` – serve the production build locally.

## Tech stack

- React 19 + TypeScript
- Vite for bundling and dev tooling
- Vitest for unit testing core utilities

## Notes

- The app persists state per browser via `localStorage`. Clearing browser storage resets your habits.
- Interfaces are small and self-contained, so additional tasks (e.g., syncing to a backend) can hook into the `Habit` and `HabitInput` types in `src/types.ts`.

