const SkeletonCard = () => (
  <div className="skeleton-card" aria-hidden="true">
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <div className="skeleton" style={{ width: 60, height: 20 }} />
      <div className="skeleton" style={{ width: 48, height: 20 }} />
    </div>
    <div className="skeleton" style={{ width: '75%', height: 20 }} />
    <div className="skeleton" style={{ width: '100%', height: 14 }} />
    <div className="skeleton" style={{ width: '60%', height: 14 }} />
    <div className="skeleton" style={{ width: '100%', height: 32, borderRadius: 6 }} />
  </div>
);

/**
 * Skeleton loading grid — shown while tasks are fetching.
 */
const SkeletonGrid = ({ count = 6 }) => (
  <div className="task-grid" aria-label="Loading tasks..." aria-busy="true">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default SkeletonGrid;
