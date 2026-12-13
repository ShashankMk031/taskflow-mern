export default function TaskList({
  title,
  tasks,
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  onClearFilters,
  hasActiveFilters,
  onNewTask,
  onEditTask,
  onDeleteTask,
  onStatusChange,
}) {
  const formatDate = (dateStr) => {
    if (!dateStr) return 'No due date';
    const date = new Date(dateStr);
    if (Number.isNaN(date.getTime())) return 'No due date';
    return date.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <section className="task-section">
      <div className="page-header">
        <div>
          <h2 className="page-title">{title}</h2>
          <p className="page-subtitle">
            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'} shown
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onNewTask}>
          + New Task
        </button>
      </div>

      <div className="filters-bar card">
        <input
          type="search"
          className="input search-input"
          placeholder="Search tasks by title..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search tasks by title"
        />

        <select
          className="input filter-select"
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          className="input filter-select"
          value={priorityFilter}
          onChange={(e) => onPriorityFilterChange(e.target.value)}
          aria-label="Filter by priority"
        >
          <option value="">All Priorities</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        {hasActiveFilters && (
          <button type="button" className="btn btn-ghost" onClick={onClearFilters}>
            Clear filters
          </button>
        )}
      </div>

      {tasks.length === 0 ? (
        <div className="card empty-state">
          <h3>No tasks found</h3>
          <p>
            {hasActiveFilters
              ? 'Try adjusting your search or filter criteria.'
              : 'Create a new task to start organizing your work.'}
          </p>
          {hasActiveFilters ? (
            <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
              Clear filters
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={onNewTask}>
              + Create Task
            </button>
          )}
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <article key={task._id} className="card task-card">
              <div className="task-card-top">
                <div className="badge-row">
                  <span className={`badge priority-${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                  <span
                    className={`badge status-${task.status.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {task.status}
                  </span>
                </div>
                <span className="task-due">{formatDate(task.dueDate)}</span>
              </div>

              <h3 className="task-title">{task.title}</h3>
              {task.description ? (
                <p className="task-desc">{task.description}</p>
              ) : (
                <p className="task-desc muted">No description provided.</p>
              )}

              <div className="task-card-footer">
                <select
                  aria-label={`Status for ${task.title}`}
                  className="status-select"
                  value={task.status}
                  onChange={(e) => onStatusChange(task._id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                <div className="task-actions">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onEditTask(task)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger-ghost btn-sm"
                    onClick={() => onDeleteTask(task)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
