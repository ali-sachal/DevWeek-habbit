export function EmptyState() {
  return (
    <div
      className="empty-state"
      role="region"
      aria-label="No habits yet"
      aria-live="polite"
    >
      <div className="empty-state__illustration" aria-hidden="true">
        🌱
      </div>
      <h2 className="empty-state__title">Nothing to track yet</h2>
      <p className="empty-state__desc">
        Add your first habit above — something small and concrete like{' '}
        <em>"Drink 8 glasses of water"</em> or{' '}
        <em>"Read 15 minutes"</em>. Tiny wins build big streaks.
      </p>
      <div className="empty-state__hint" aria-hidden="true">
        <span>💡</span>
        <span>Tip: start with habits you can do every day, no excuses</span>
      </div>
    </div>
  );
}