/**
 * Generic Badge component for status, priority, and tags.
 */

const STATUS_LABELS = {
  'todo': 'To Do',
  'in-progress': 'In Progress',
  'done': 'Done',
};

const PRIORITY_LABELS = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

export const StatusBadge = ({ status }) => (
  <span
    className={`badge badge--status-${status}`}
    role="status"
    aria-label={`Status: ${STATUS_LABELS[status] || status}`}
  >
    {STATUS_LABELS[status] || status}
  </span>
);

export const PriorityBadge = ({ priority }) => (
  <span
    className={`badge badge--priority-${priority}`}
    aria-label={`Priority: ${PRIORITY_LABELS[priority] || priority}`}
  >
    {priority === 'high' && '↑ '}
    {priority === 'low' && '↓ '}
    {PRIORITY_LABELS[priority] || priority}
  </span>
);

export const TagBadge = ({ tag }) => (
  <span className="badge badge--tag" aria-label={`Tag: ${tag}`}>
    #{tag}
  </span>
);
