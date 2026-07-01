import { useState } from 'react';
import { Pencil, Trash2, CalendarDays, AlertTriangle } from 'lucide-react';
import { format, isPast, isToday } from 'date-fns';
import { StatusBadge, PriorityBadge, TagBadge } from './Badge';
import { useTaskContext } from '../context/TaskContext';

/**
 * TaskCard — displays a single task with quick status change, edit, delete.
 * @param {Object} task - The task object from MongoDB
 * @param {Function} onEdit  - Opens edit modal
 * @param {Function} onDelete - Opens confirm dialog
 */
const TaskCard = ({ task, onEdit, onDelete }) => {
  const { changeStatus } = useTaskContext();
  const [statusChanging, setStatusChanging] = useState(false);

  const isOverdue =
    task.dueDate &&
    task.status !== 'done' &&
    isPast(new Date(task.dueDate)) &&
    !isToday(new Date(task.dueDate));

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    if (newStatus === task.status) return;
    setStatusChanging(true);
    try {
      await changeStatus(task._id, newStatus);
    } finally {
      setStatusChanging(false);
    }
  };

  const dueDateDisplay = task.dueDate
    ? format(new Date(task.dueDate), 'MMM dd, yyyy')
    : null;

  return (
    <article
      className={[
        'task-card',
        `task-card--${task.status}`,
        isOverdue ? 'task-card--overdue' : '',
      ].join(' ')}
      aria-label={`Task: ${task.title}`}
    >
      {/* Header: badges + actions */}
      <div className="task-card__header">
        <div className="task-card__badges">
          <StatusBadge status={task.status} />
          <PriorityBadge priority={task.priority} />
        </div>
        <div className="task-card__actions" role="group" aria-label="Task actions">
          <button
            id={`edit-task-${task._id}`}
            className="btn btn--ghost btn--icon"
            onClick={() => onEdit(task)}
            title="Edit task"
            aria-label={`Edit task: ${task.title}`}
          >
            <Pencil size={14} />
          </button>
          <button
            id={`delete-task-${task._id}`}
            className="btn btn--ghost btn--icon"
            onClick={() => onDelete(task)}
            title="Delete task"
            aria-label={`Delete task: ${task.title}`}
            style={{ color: 'var(--color-danger)' }}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Title */}
      <h3 className="task-card__title">{task.title}</h3>

      {/* Description */}
      {task.description && (
        <p className="task-card__description">{task.description}</p>
      )}

      {/* Tags */}
      {task.tags && task.tags.length > 0 && (
        <div className="task-card__tags" aria-label="Tags">
          {task.tags.slice(0, 4).map((tag) => (
            <TagBadge key={tag} tag={tag} />
          ))}
          {task.tags.length > 4 && (
            <span className="badge badge--tag">+{task.tags.length - 4}</span>
          )}
        </div>
      )}

      {/* Meta: due date */}
      <div className="task-card__meta">
        {dueDateDisplay && (
          <span
            className={`task-card__date ${isOverdue ? 'task-card__date--overdue' : ''}`}
            title={isOverdue ? 'This task is overdue!' : undefined}
          >
            {isOverdue ? (
              <AlertTriangle size={12} aria-hidden="true" />
            ) : (
              <CalendarDays size={12} aria-hidden="true" />
            )}
            {isOverdue ? 'Overdue · ' : ''}{dueDateDisplay}
          </span>
        )}
        <span style={{ marginLeft: 'auto', fontSize: '0.7rem', color: 'var(--color-ink-tertiary)' }}>
          {format(new Date(task.createdAt), 'MMM dd')}
        </span>
      </div>

      {/* Footer: quick status change */}
      <div className="task-card__footer">
        <select
          id={`status-${task._id}`}
          className="task-card__status-select"
          value={task.status}
          onChange={handleStatusChange}
          disabled={statusChanging}
          aria-label={`Change status for: ${task.title}`}
        >
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
    </article>
  );
};

export default TaskCard;
