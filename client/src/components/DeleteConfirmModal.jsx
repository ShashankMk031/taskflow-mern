export default function DeleteConfirmModal({ task, onCancel, onConfirm, isDeleting }) {
  if (!task) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
      <div className="modal-card modal-card-sm">
        <div className="modal-header">
          <h3 id="delete-modal-title">Delete Task</h3>
          <button type="button" className="icon-btn" onClick={onCancel} aria-label="Close modal">
            ✕
          </button>
        </div>
        <p className="delete-message">
          Are you sure you want to delete <strong>{task.title}</strong>? This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel} disabled={isDeleting}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm} disabled={isDeleting}>
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  );
}
