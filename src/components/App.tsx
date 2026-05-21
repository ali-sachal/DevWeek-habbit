import { useMemo } from 'react';
import { useHabits } from '../hooks/useHabits';
import { useWeek } from '../hooks/useWeek';
import { AddHabitForm } from './AddHabitForm';
import { WeekNav } from './WeekNav';
import { HabitGrid } from './HabitGrid';
import { EmptyState } from './EmptyState';
import { computeStreak, isDoneToday } from '../utils/streaks';
import { today, fromDateString } from '../utils/dates';

function getTodayLabel(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export default function App() {
  const { habits, checks, addHabit, renameHabit, deleteHabit, toggleCheck } =
    useHabits();

  const { monday, weekDays, goToPrevWeek, goToNextWeek, goToThisWeek, isCurrentWeek, canGoNext } =
    useWeek();

  // Summary stats for today
  const todayStats = useMemo(() => {
    if (habits.length === 0) return null;
    const todayStr = today();
    const eligible = habits.filter(
      (h) => fromDateString(h.createdAt) <= fromDateString(todayStr)
    );
    const done = eligible.filter((h) => isDoneToday(h.id, checks));
    return {
      done: done.length,
      total: eligible.length,
      pct: eligible.length > 0 ? Math.round((done.length / eligible.length) * 100) : 0,
      totalStreak: habits.reduce(
        (sum, h) => sum + computeStreak(h.id, checks, h.createdAt),
        0
      ),
    };
  }, [habits, checks]);

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="header" role="banner">
        <div className="header__logo">
          <div className="header__logo-icon" aria-hidden="true">✦</div>
          <span>Streaks</span>
          <span className="header__tagline" aria-hidden="true">habit tracker</span>
        </div>
        <div className="header__spacer" />
        <div className="header__today-badge" aria-label={`Today is ${getTodayLabel()}`}>
          {getTodayLabel()}
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="main" id="main-content">
        {/* Add habit */}
        <AddHabitForm onAdd={addHabit} />

        {habits.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {/* Summary bar */}
            {isCurrentWeek && todayStats && (
              <div className="summary-bar" role="status" aria-live="polite" aria-label="Today's progress summary">
                <div className="summary-stat">
                  <span className="summary-stat__value">{todayStats.done}</span>
                  <span className="summary-stat__label">
                    of {todayStats.total} done today
                  </span>
                </div>

                {todayStats.totalStreak > 0 && (
                  <>
                    <div className="summary-divider" aria-hidden="true" />
                    <div className="summary-stat">
                      <span className="summary-stat__value">{todayStats.totalStreak}</span>
                      <span className="summary-stat__label">total streak days</span>
                    </div>
                  </>
                )}

                <div className="summary-bar__spacer" />

                <div className="completion-bar-wrap" aria-hidden="true">
                  <div
                    className="completion-bar"
                    role="progressbar"
                    aria-valuenow={todayStats.pct}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${todayStats.pct}% complete today`}
                  >
                    <div
                      className="completion-bar__fill"
                      style={{ width: `${todayStats.pct}%` }}
                    />
                  </div>
                  <span className="completion-pct">{todayStats.pct}%</span>
                </div>
              </div>
            )}

            {/* Week navigation */}
            <WeekNav
              monday={monday}
              isCurrentWeek={isCurrentWeek}
              canGoNext={canGoNext}
              onPrev={goToPrevWeek}
              onNext={goToNextWeek}
              onToday={goToThisWeek}
            />

            {/* Grid */}
            <div className="habit-grid-scroll" role="region" aria-label="Habit tracking grid">
              <HabitGrid
                habits={habits}
                checks={checks}
                weekDays={weekDays}
                onToggle={toggleCheck}
                onRename={renameHabit}
                onDelete={deleteHabit}
              />
            </div>
          </>
        )}
      </main>
    </div>
  );
}