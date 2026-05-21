import type { Habit, CheckRecord, WeekDay } from '../types';
import { HabitRow } from './HabitRow';

interface Props {
  habits: Habit[];
  checks: CheckRecord;
  weekDays: WeekDay[];
  onToggle: (habitId: string, date: string) => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

export function HabitGrid({
  habits,
  checks,
  weekDays,
  onToggle,
  onRename,
  onDelete,
}: Props) {
  return (
    <div
      className="habit-grid-wrap"
      role="table"
      aria-label="Weekly habit tracker"
      aria-rowcount={habits.length + 1}
    >
      <div className="habit-grid">
        {/* ── Header row ── */}
        <div className="grid-header" role="row">
          <div className="grid-header__spacer" role="columnheader">
            <span className="grid-header__habit-count" aria-label={`${habits.length} habit${habits.length !== 1 ? 's' : ''}`}>
              {habits.length} habit{habits.length !== 1 ? 's' : ''}
            </span>
          </div>

          {weekDays.map((day) => (
            <div
              key={day.date}
              className={[
                'grid-header__day',
                day.isToday ? 'grid-header__day--today' : '',
                day.isFuture ? 'grid-header__day--future' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              role="columnheader"
              aria-label={`${day.label} ${day.dayNum}${day.isToday ? ', today' : ''}${day.isFuture ? ', future' : ''}`}
            >
              <span className="grid-header__day-label" aria-hidden="true">
                {day.label}
              </span>
              <span className="grid-header__day-num" aria-hidden="true">
                {day.dayNum}
              </span>
            </div>
          ))}

          <div className="grid-header__streak-col" role="columnheader" aria-label="Streak">
            <span className="grid-header__streak-label">Streak</span>
          </div>
        </div>

        {/* ── Habit rows ── */}
        {habits.map((habit) => (
          <HabitRow
            key={habit.id}
            habit={habit}
            checks={checks}
            weekDays={weekDays}
            onToggle={onToggle}
            onRename={onRename}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}