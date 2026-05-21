# ANSWERS.md

---

## 1. How to run

**Requirements:** Node.js v18+ and npm v9+

```bash
git clone https://github.com/your-username/habit-tracker.git
cd habit-tracker
npm install
npm run dev
# Open http://localhost:5173
```

Production build:
```bash
npm run build
npm run preview
```

---

## 2. Stack & design choices

### Stack: React + TypeScript + Vite, plain CSS

I picked React because the interaction surface here — toggling individual cells while keeping streak counters reactive, inline editing, delete confirmations, live week navigation — maps cleanly to a component tree with shared state lifted to two custom hooks (`useHabits`, `useWeek`). TypeScript catches the category of bugs that are most painful to debug in a date-heavy app (wrong key format, shape mismatches between storage and runtime). Vite makes iteration instant. No CSS framework: the layout is a single `display: grid` with CSS custom properties; adding Tailwind or a component library would have been dead weight.

---

### Visual decision 1: The grid uses a sticky left column and a colored column for "today"

**What:** The habit name column stays fixed visually (it's the first grid column, always in view because we let the grid scroll horizontally on small screens). Today's column gets a `--today-bg` fill (`#f5f3ff`, a barely-there violet tint) running from the header all the way through every row, plus a 2px violet underline on the day number in the header and a full-height tint on every check cell. Future-day columns are 50% opacity and their cells have `pointer-events: none`.

**Why:** In a 7-column grid, users need to orient themselves without counting. The tint makes "where am I right now" instantaneous — you don't read the day number, you feel it. I chose a soft violet rather than a bold highlight because the checked circles are already the loudest visual element; if the today column were bright, it would compete with the checked state and create noise. The 2px underline on the header number gives a second, crisper signal without adding clutter. Future opacity-reduction tells the user "this area is not for you right now" without requiring a tooltip.

---

### Visual decision 2: Streak tiers change icon and color, not size

**What:** The streak badge goes through four states: `○` gray (0), `●` dark (1–2), `⚡` amber (3–6), `🔥` orange/rose (7+). The number is always the same font size. Color and icon change; no badge inflation.

**Why:** I considered a growing pill or a bold number, but those break horizontal rhythm — if one row has a "35" badge and another has "1", the column width shifts or the layout jumps. Keeping the number the same size with tabular-nums means the streak column is always the same width regardless of value. The icon does the emotional work (a flame reads "hot streak" faster than a large number) while the number gives the precise count. This also scales to 15 habits without the column becoming a distraction — you glance right for context, you don't study it.

---

## 3. Responsive & accessibility

### Responsive behavior

**360px phone:** The habit grid can't fit at full size inside 360px, so I wrap it in a horizontal-scroll container (`overflow-x: auto`) rather than collapsing columns or hiding days — hiding a day column would break the core use case. The sidebar (habit name column) shrinks from 220px to 120px, check cells shrink from 48px to 40px, and the "Add habit" button hides its text label (keeping the icon) to save header space. The summary bar wraps to two lines gracefully. Week-nav buttons shrink to 34px height. The header tagline is hidden. Everything the user needs — all 7 days, all habits, the streak, navigation — is still reachable with a horizontal swipe.

**1440px laptop:** The grid centers inside a `max-width: 1200px` container. With the sidebar at 220px and 7 × 48px cells plus the streak column, the total is well under 1000px, so there's generous white space on both sides. The summary bar spreads out with a flex spacer that pushes the progress bar to the far right, which reads naturally left (today's stats) to right (overall progress).

---

### Accessibility: what I handled

**ARIA roles on the grid:** The outer container is `role="table"`, the header row uses `role="row"` / `role="columnheader"`, each habit row uses `role="row"` / `role="rowheader"` / `role="cell"`. This means a screen reader user can navigate by row and column and know which habit and day each cell belongs to.

**Check buttons are `<button aria-pressed>` with full context labels:** Each check cell is a real `<button>` (not a div or a checkbox) with `aria-pressed={checked}` and an `aria-label` like `"Read 30 min on Wed 2 — click to mark complete"` or `"Read 30 min on Wed 2, completed — click to uncheck"`. This gives VoiceOver/NVDA users complete context on every interaction without visual inspection.

**Focus visible:** I kept the browser's default focus ring and augmented it with a 2px violet outline at 3px offset for all interactive elements. The CSS `prefers-reduced-motion` media query disables all transitions and animations for users who opt out.

**Week range is `aria-live="polite"`:** When you navigate weeks, the date range label announces itself to screen readers without interrupting whatever the user was doing.

---

### Accessibility: what I knowingly skipped

**Full keyboard grid navigation (arrow keys to move between cells).** A WCAG 2.1 data grid pattern calls for arrow-key navigation inside the grid so users can move between cells without tabbing through every button. I didn't implement this. The tab order still works — every check button is reachable — but it's slow for a 7-day × 15-habit grid (105 tab stops). The fix would be a roving `tabIndex` pattern: only one cell in the grid has `tabIndex=0` at a time, and arrow keys move focus between cells while setting `tabIndex=-1` on the others. I skipped it because the time cost was high and the tab-order fallback is still functional; the spec requirement is "operable," and it is — just slowly. Given another day, this would be the first accessibility fix I'd ship.

---

## 4. AI usage

### Claude (Anthropic) — date utility edge cases

**What I asked:** "What's the correct way to get the Monday of a week from an arbitrary date in JavaScript without UTC timezone offset bugs?"

**What it gave:** A version using `new Date(dateString)` (which parses YYYY-MM-DD as UTC midnight, causing off-by-one errors in timezones west of UTC).

**What I changed:** I replaced the approach with a manual parser — `const [y, m, d] = dateStr.split('-').map(Number); return new Date(y, m - 1, d)` — which constructs a date in local time. The AI's version would have shown the wrong week for anyone in US timezones (e.g., a date stored as "2025-07-07" would parse to July 6 at 8pm EDT, landing in the previous week). I also added a comment in `fromDateString` explaining the pitfall so the next person reading the code doesn't revert it.

### Claude — streak algorithm logic

**What I asked:** "Write a function to compute the current habit streak given a map of date keys."

**What it gave:** A function that walked backwards and stopped at the first unchecked day — meaning if today was unchecked, the streak immediately showed 0 even if the user had checked every day for two weeks.

**What I changed:** I added a "grace day" for today: if the current date is unchecked, the walker skips it and continues backwards. The streak is counted as "consecutive days ending at the most recent checked day on or before today." This matches user intuition — if I've checked every day for 14 days and haven't done today's habit yet at 9am, I still see "14" not "0." The only thing that breaks the streak is having yesterday (or earlier) unchecked while today is also unchecked.

### Claude — CSS grid layout scaffolding

**What I asked:** "Give me a CSS grid template for a table with a fixed label column, N equal data columns, and a summary column on the right."

**What it gave:** `grid-template-columns: 200px repeat(7, 50px) 100px` — fixed pixel widths throughout.

**What I changed:** I made the sidebar width and cell size CSS custom properties (`--sidebar-width`, `--cell-size`) so I could change them at breakpoints in a single place (`@media (max-width: 640px)` overrides `--sidebar-width: 140px; --cell-size: 40px;`) without rewriting the grid definition. I also made the streak column `auto` instead of a fixed width so it expands to fit content (a 3-digit streak number) without clipping. The AI's fixed-px approach would have required duplicating the grid definition at every breakpoint.

---

## 5. Honest gap

**The streak counter is per-habit but there's no way to see your historical data or longest streak.**

Right now the streak badge shows the current consecutive streak. If you had a 30-day streak, broke it, and restarted with 5 days, you see "5" with no record of the 30-day run. This is a real motivation loss — streaks are psychologically powerful partly because of the history behind them.

**What I'd do with another day:**

1. Add `computeLongestStreak` (already implemented in `streaks.ts` but unused in the UI) to each row as a secondary label — something like "5 🔥 · best: 30".
2. Add a habit detail drawer/popover triggered by clicking the habit name, showing a mini calendar heatmap of the past 90 days (GitHub-contribution-style), current streak, longest streak, and total completions. The heatmap gives users the dopamine hit of seeing a full history even after a gap — it's the reason GitHub's contribution graph works so well for developer motivation.
3. A "completion rate" (checked days ÷ days since habit was created) would round out the stats.

The reason it's missing: the per-habit popover + heatmap is a full component with its own positioning, keyboard trap, and date math, and I prioritized getting the core grid interaction and accessibility right first. The data structure already supports it — `checks` has every historical entry, and `computeLongestStreak` is ready to call.