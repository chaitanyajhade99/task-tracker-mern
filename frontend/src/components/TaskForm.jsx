import { useForm } from 'react-hook-form';
import { AlertCircle } from 'lucide-react';
import { format } from 'date-fns';

/**
 * Task create/edit form using react-hook-form for validation.
 * @param {Object} defaultValues - Pre-fill values when editing
 * @param {Function} onSubmit - Called with validated form data
 * @param {Function} onCancel
 * @param {boolean} isLoading
 */
const TaskForm = ({ defaultValues, onSubmit, onCancel, isLoading }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      title: '',
      description: '',
      status: 'todo',
      priority: 'medium',
      dueDate: '',
      tags: '',
      ...defaultValues,
      // Format date for input[type=date]
      dueDate: defaultValues?.dueDate
        ? format(new Date(defaultValues.dueDate), 'yyyy-MM-dd')
        : '',
      // Tags array → comma string
      tags: Array.isArray(defaultValues?.tags)
        ? defaultValues.tags.join(', ')
        : defaultValues?.tags || '',
    },
  });

  const isEdit = Boolean(defaultValues?._id);

  return (
    <form
      id="task-form"
      className="form"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      {/* Title */}
      <div className="form__field">
        <label htmlFor="task-title" className="form__label form__label--required">
          Title
        </label>
        <input
          id="task-title"
          type="text"
          className={`form__input ${errors.title ? 'form__input--error' : ''}`}
          placeholder="e.g. Design the landing page"
          aria-describedby={errors.title ? 'title-error' : undefined}
          aria-required="true"
          {...register('title', {
            required: 'Title is required',
            minLength: { value: 3, message: 'Title must be at least 3 characters' },
            maxLength: { value: 100, message: 'Title cannot exceed 100 characters' },
          })}
        />
        {errors.title && (
          <p id="title-error" className="form__error" role="alert">
            <AlertCircle size={12} aria-hidden="true" />
            {errors.title.message}
          </p>
        )}
      </div>

      {/* Description */}
      <div className="form__field">
        <label htmlFor="task-description" className="form__label">
          Description
        </label>
        <textarea
          id="task-description"
          className={`form__textarea ${errors.description ? 'form__textarea--error' : ''}`}
          placeholder="Add details about this task..."
          aria-describedby={errors.description ? 'desc-error' : 'desc-hint'}
          {...register('description', {
            maxLength: { value: 500, message: 'Description cannot exceed 500 characters' },
          })}
        />
        <span id="desc-hint" className="form__hint">Optional — max 500 characters</span>
        {errors.description && (
          <p id="desc-error" className="form__error" role="alert">
            <AlertCircle size={12} aria-hidden="true" />
            {errors.description.message}
          </p>
        )}
      </div>

      {/* Status + Priority */}
      <div className="form__row">
        <div className="form__field">
          <label htmlFor="task-status" className="form__label">
            Status
          </label>
          <select
            id="task-status"
            className="form__select"
            {...register('status')}
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="form__field">
          <label htmlFor="task-priority" className="form__label">
            Priority
          </label>
          <select
            id="task-priority"
            className="form__select"
            {...register('priority')}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {/* Due Date */}
      <div className="form__field">
        <label htmlFor="task-due-date" className="form__label">
          Due Date
        </label>
        <input
          id="task-due-date"
          type="date"
          className={`form__input ${errors.dueDate ? 'form__input--error' : ''}`}
          aria-describedby={errors.dueDate ? 'due-error' : undefined}
          {...register('dueDate', {
            validate: (val) => {
              if (!val) return true;
              return !isNaN(new Date(val).getTime()) || 'Invalid date';
            },
          })}
        />
        {errors.dueDate && (
          <p id="due-error" className="form__error" role="alert">
            <AlertCircle size={12} aria-hidden="true" />
            {errors.dueDate.message}
          </p>
        )}
      </div>

      {/* Tags */}
      <div className="form__field">
        <label htmlFor="task-tags" className="form__label">
          Tags
        </label>
        <input
          id="task-tags"
          type="text"
          className="form__input"
          placeholder="frontend, bug, urgent (comma-separated)"
          aria-describedby="tags-hint"
          {...register('tags', {
            validate: (val) => {
              if (!val) return true;
              const arr = val.split(',').map((t) => t.trim()).filter(Boolean);
              return arr.length <= 10 || 'Maximum 10 tags allowed';
            },
          })}
        />
        <span id="tags-hint" className="form__hint">
          Separate tags with commas — max 10 tags
        </span>
        {errors.tags && (
          <p className="form__error" role="alert">
            <AlertCircle size={12} aria-hidden="true" />
            {errors.tags.message}
          </p>
        )}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '0.5rem' }}>
        <button
          type="button"
          id="form-cancel-btn"
          className="btn btn--secondary"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </button>
        <button
          type="submit"
          id="form-submit-btn"
          className="btn btn--primary"
          disabled={isLoading}
        >
          {isLoading ? 'Saving...' : isEdit ? 'Update Task' : 'Create Task'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
