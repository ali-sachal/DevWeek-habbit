import { useState } from 'react';
import type { HabitColor } from '../types';

interface Props {
  habitId: string;
  habitName: string;
  date: string;
  dayLabel: string;
  checked: boolean;
  isToday: boolean;
  isFuture: boolean;
  color: HabitColor;
  onToggle: (habitId: string, date: string) => void;
}

export function CheckCell({
  habitId,
  habitName,
  date,
  dayLabel,
  checked,
  isToday,
  isFuture,
  color,
  onToggle,
}: Props) {
  const [justChecked, setJustChecked] = useState(false);

  function handleClick() {
    if (isFuture) return;
    if (!checked) {
      setJustChecked(true);
      setTimeout(() => setJustChecked(false), 500);
    }
    onToggle(habitId, date);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  }

  const cellClasses = [
    'habit-row__check-cell',
    isToday ? 'habit-row__check-cell--today' : '',
    isFuture ? 'habit-row__check-cell--future' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const btnClasses = [
    'check-btn',
    checked ? 'check-btn--checked' : '',
    justChecked ? 'check-btn--just-checked' : '',
    `check-btn--color-${color}`,
  ]
    .filter(Boolean)
    .join(' ');

  const ariaLabel = isFuture
    ? `${habitName} on ${dayLabel} — future date`
    : `${habitName} on ${dayLabel}${checked ? ', completed — click to uncheck' : ' — click to mark complete'}`;

  return (
    <div className={cellClasses} role="cell">
      <button
        className={btnClasses}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        disabled={isFuture}
        aria-label={ariaLabel}
        aria-pressed={checked}
        tabIndex={isFuture ? -1 : 0}
      >
        {checked && (
          <span aria-hidden="true" style={{ fontSize: '1rem', lineHeight: 1 }}>✓</span>
        )}
      </button>
    </div>
  );
}