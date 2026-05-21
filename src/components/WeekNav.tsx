import { formatWeekRange } from '../utils/dates';

interface Props {
  monday: Date;
  isCurrentWeek: boolean;
  canGoNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToday: () => void;
}

export function WeekNav({
  monday,
  isCurrentWeek,
  canGoNext,
  onPrev,
  onNext,
  onToday,
}: Props) {
  const range = formatWeekRange(monday);

  return (
    <nav className="week-nav" aria-label="Week navigation">
      <button
        className="week-nav__btn"
        onClick={onPrev}
        aria-label="Previous week"
        title="Previous week"
      >
        ← <span aria-hidden="true">Prev</span>
      </button>

      <div
        className="week-nav__range"
        aria-live="polite"
        aria-atomic="true"
        aria-label={`Showing week of ${range}`}
      >
        {range}
      </div>

      <button
        className="week-nav__btn"
        onClick={onNext}
        disabled={!canGoNext}
        aria-label="Next week"
        title={canGoNext ? 'Next week' : 'Cannot navigate to future weeks'}
      >
        <span aria-hidden="true">Next</span> →
      </button>

      {!isCurrentWeek && (
        <button
          className="week-nav__btn week-nav__btn--today"
          onClick={onToday}
          aria-label="Go back to current week"
        >
          ↩ This week
        </button>
      )}
    </nav>
  );
}