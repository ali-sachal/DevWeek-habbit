interface Props {
  count: number;
}

function getStreakLevel(count: number): {
  tier: 'zero' | 'low' | 'mid' | 'high' | 'fire';
  icon: string;
} {
  if (count === 0)  return { tier: 'zero', icon: '—'  };
  if (count < 3)   return { tier: 'low',  icon: '●'  };
  if (count < 7)   return { tier: 'mid',  icon: '⚡' };
  if (count < 14)  return { tier: 'high', icon: '🔥' };
  return            { tier: 'fire', icon: '🔥' };
}

export function StreakBadge({ count }: Props) {
  const { tier, icon } = getStreakLevel(count);

  return (
    <div
      className={`streak-badge streak-badge--${tier}`}
      aria-label={count === 0 ? 'No streak' : `${count} day streak`}
      title={count === 0 ? 'No streak yet' : `${count}-day streak`}
    >
      <span className="streak-badge__icon" aria-hidden="true">
        {icon}
      </span>
      <span className="streak-badge__count" aria-hidden="true">
        {count > 0 ? count : ''}
      </span>
    </div>
  );
}