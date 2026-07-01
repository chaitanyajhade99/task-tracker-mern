import { ClipboardList, Clock, CheckCircle2, LayoutDashboard } from 'lucide-react';

const StatsBar = ({ stats }) => {
  const items = [
    {
      key: 'total',
      label: 'Total Tasks',
      value: stats.total,
      icon: <LayoutDashboard size={32} />,
      className: 'stat-card--total',
      color: 'var(--color-primary-light)',
    },
    {
      key: 'todo',
      label: 'To Do',
      value: stats.todo,
      icon: <ClipboardList size={32} />,
      className: 'stat-card--todo',
      color: 'var(--status-todo)',
    },
    {
      key: 'in-progress',
      label: 'In Progress',
      value: stats['in-progress'],
      icon: <Clock size={32} />,
      className: 'stat-card--progress',
      color: 'var(--status-progress)',
    },
    {
      key: 'done',
      label: 'Completed',
      value: stats.done,
      icon: <CheckCircle2 size={32} />,
      className: 'stat-card--done',
      color: 'var(--status-done)',
    },
  ];

  return (
    <section className="stats-bar" aria-label="Task statistics">
      {items.map(({ key, label, value, icon, className, color }) => (
        <div
          key={key}
          className={`stat-card ${className}`}
          role="status"
          aria-label={`${label}: ${value ?? 0}`}
        >
          <div className="stat-card__label">{label}</div>
          <div className="stat-card__value" style={{ color }}>
            {value ?? 0}
          </div>
          <div className="stat-card__icon" aria-hidden="true">{icon}</div>
        </div>
      ))}
    </section>
  );
};

export default StatsBar;
