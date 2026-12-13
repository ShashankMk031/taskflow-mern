export default function Dashboard({
  tasks,
  counts,
  onNewTask,
  onEditTask,
  onStatusChange,
  onViewAll,
}) {
  const completionRate =
    counts.total > 0 ? Math.round((counts.Completed / counts.total) * 100) : 0;

  const recentTasks = tasks.slice(0, 5);

  return (
    <section className="dashboard">
      <div className="page-header">
        <div>
          <h2 className="page-title">Dashboard</h2>
          <p className="page-subtitle">
            Overview of your personal tasks, progress, and recent activity.
          </p>
        </div>
        <button type="button" className="btn btn-primary" onClick={onNewTask}>
          + New Task
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Total Tasks</span>
          <strong className="stat-value">{counts.total}</strong>
        </div>
        <div className="stat-card stat-pending">
          <span className="stat-label">Pending</span>
          <strong className="stat-value">{counts.Pending}</strong>
        </div>
        <div className="stat-card stat-progress">
          <span className="stat-label">In Progress</span>
          <strong className="stat-value">{counts['In Progress']}</strong>
        </div>
        <div className="stat-card stat-completed">
          <span className="stat-label">Completed</span>
          <strong className="stat-value">{counts.Completed}</strong>
        </div>
      </div>

      <div className="card progress-card">
        <div className="progress-header">
          <div>
            <h3 className="card-title">Task Completion Progress</h3>
            <p className="card-subtitle">
              {counts.Completed} of {counts.total} tasks completed
            </p>
          </div>
          <span className="progress-percent">{completionRate}%</span>
        </div>
        <div className="progress-track" role="progressbar" aria-valuenow={completionRate} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-fill" style={{ width: `${completionRate}%` }} />
        </div>
      </div>

      <div className="card">
        <div className="card-header-row">
          <h3 className="card-title">Recent Tasks</h3>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onViewAll}>
            View all →
          </button>
        </div>

        {recentTasks.length === 0 ? (
          <div className="empty-state compact">
            <p>No tasks yet. Create your first task to get started.</p>
          </div>
        ) : (
          <ul className="recent-list">
            {recentTasks.map((task) => (
              <li key={task._id} className="recent-item">
                <div className="recent-main">
                  <button
                    type="button"
                    className="recent-title-btn"
                    onClick={() => onEditTask(task)}
                  >
                    {task.title}
                  </button>
                  <div className="badge-row">
                    <span className={`badge priority-${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                    <span className={`badge status-${task.status.toLowerCase().replace(/\s+/g, '-')}`}>
                      {task.status}
                    </span>
                  </div>
                </div>
                <select
                  aria-label={`Change status for ${task.title}`}
                  className="status-select"
                  value={task.status}
                  onChange={(e) => onStatusChange(task._id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
