# Streaks — Habit Tracker

A clean, focused habit tracker with weekly streaks. Built with React + TypeScript + Vite.

## Live Demo

> Deploy to Vercel/Netlify with `npm run build` → `dist/` directory

## Requirements

- [Node.js](https://nodejs.org/) v18+ (v20 recommended)
- npm v9+

## Running locally

```bash
# 1. Clone the repo
git clone https://github.com/your-username/habit-tracker.git
cd habit-tracker

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Then open **http://localhost:5173** in your browser.

## Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

## Stack

- **React 18** + **TypeScript** — component model & type safety
- **Vite** — instant HMR, fast builds
- **CSS custom properties** — no CSS-in-JS overhead, fully themeable
- **localStorage** — zero-backend persistence

## Features

- ✅ Add, rename, and delete habits
- ✅ Weekly grid (Mon–Sun) with toggleable checkmarks
- ✅ Today's column highlighted
- ✅ Week navigation (prev/next/this week)
- ✅ Streak counter per habit
- ✅ Today's completion summary bar + progress bar
- ✅ Persists across reloads via localStorage
- ✅ Empty state with onboarding copy
- ✅ Accessible: keyboard nav, ARIA roles, focus states
- ✅ Responsive: 360px phone → 1440px laptop