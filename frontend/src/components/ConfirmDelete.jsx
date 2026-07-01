import { Trash2 } from 'lucide-react';

/**
 * Confirm delete dialog content — rendered inside a Modal.
 */
const ConfirmDelete = ({ task, onConfirm, onCancel, isLoading }) => (
  <div className="confirm-dialog__content">
    <div className="confirm-dialog__icon" aria-hidden="true">
      <Trash2 size={22} />
    </div>
    <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '1.1rem', letterSpacing: '-0.3px', color: 'var(--color-ink)' }}>Delete Task?</h3>
    <p className="confirm-dialog__text">
      Are you sure you want to delete{' '}
      <strong style={{ color: 'var(--color-ink)' }}>"{task?.title}"</strong>?
      <br />
      This action cannot be undone.
    </p>
    <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', paddingTop: '0.5rem' }}>
      <button
        id="confirm-cancel-btn"
        className="btn btn--secondary"
        onClick={onCancel}
        disabled={isLoading}
      >
        Cancel
      </button>
      <button
        id="confirm-delete-btn"
        className="btn btn--danger"
        onClick={onConfirm}
        disabled={isLoading}
        autoFocus
      >
        {isLoading ? 'Deleting...' : 'Delete Task'}
      </button>
    </div>
  </div>
);

export default ConfirmDelete;

