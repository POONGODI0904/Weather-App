export default function Loading() {
  return (
    <div className="loading" aria-live="polite" aria-busy="true">
      <div className="loading__skeleton">
        <div className="loading__skeleton-current">
          <div className="skeleton skeleton--text skeleton--lg" />
          <div className="skeleton skeleton--text skeleton--md" />
          <div className="skeleton skeleton--circle" />
          <div className="skeleton skeleton--text skeleton--xl" />
          <div className="skeleton skeleton--text skeleton--sm" />
        </div>
        <div className="loading__skeleton-details">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="skeleton skeleton--card" />
          ))}
        </div>
        <div className="loading__skeleton-forecast">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="skeleton skeleton--forecast-card" />
          ))}
        </div>
      </div>
    </div>
  );
}
