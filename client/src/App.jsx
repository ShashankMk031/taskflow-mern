import { useCallback, useEffect, useMemo, useState } from 'react';
import { createTask, deleteTask, fetchTasks, updateTask } from './api/taskApi';
import Dashboard from './components/Dashboard';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import Sidebar from './components/Sidebar';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import './App.css';

const VIEW_TITLES = {
  all: 'All Tasks',
  Pending: 'Pending Tasks',
  'In Progress': 'In Progress Tasks',
  Completed: 'Completed Tasks',
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [activeView, setActiveView] = useState('dashboard');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [taskToDelete, setTaskToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message || 'Unable to load tasks. Please check your connection.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const counts = useMemo(() => {
    const summary = {
      total: tasks.length,
      Pending: 0,
      'In Progress': 0,
      Completed: 0,
    };
    for (const task of tasks) {
      if (summary[task.status] !== undefined) {
        summary[task.status] += 1;
      }
    }
    return summary;
  }, [tasks]);

  const handleSelectView = (view) => {
    setActiveView(view);
    if (view === 'Pending' || view === 'In Progress' || view === 'Completed') {
      setStatusFilter(view);
    } else if (view === 'all') {
      setStatusFilter('');
    }
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (statusFilter && task.status !== statusFilter) return false;
      if (priorityFilter && task.priority !== priorityFilter) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        if (!task.title.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [tasks, statusFilter, priorityFilter, search]);

  const hasActiveFilters = Boolean(search.trim() || statusFilter || priorityFilter);

  const handleClearFilters = () => {
    setSearch('');
    setStatusFilter('');
    setPriorityFilter('');
    if (activeView !== 'dashboard') {
      setActiveView('all');
    }
  };

  const openCreateModal = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleSaveTask = async (payload) => {
    setIsSubmitting(true);
    try {
      if (editingTask) {
        await updateTask(editingTask._id, payload);
      } else {
        await createTask(payload);
      }
      setIsTaskModalOpen(false);
      setEditingTask(null);
      await loadTasks();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    setError('');
    try {
      await updateTask(id, { status: newStatus });
      await loadTasks();
    } catch (err) {
      setError(err.message || 'Failed to update task status.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    setIsDeleting(true);
    setError('');
    try {
      await deleteTask(taskToDelete._id);
      setTaskToDelete(null);
      await loadTasks();
    } catch (err) {
      setError(err.message || 'Failed to delete task.');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        onSelectView={handleSelectView}
        counts={counts}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="main-area">
        <header className="mobile-topbar">
          <button
            type="button"
            className="menu-btn"
            onClick={() => setIsSidebarOpen(true)}
            aria-label="Open navigation"
          >
            ☰
          </button>
          <span className="mobile-brand">TaskFlow</span>
          <button type="button" className="btn btn-primary btn-sm" onClick={openCreateModal}>
            + New
          </button>
        </header>

        <main className="content-container">
          {error && (
            <div className="alert alert-error banner" role="alert">
              <span>{error}</span>
              <button type="button" className="btn btn-ghost btn-sm" onClick={loadTasks}>
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <div className="loading-state card">
              <div className="spinner" aria-hidden="true" />
              <p>Loading your tasks...</p>
            </div>
          ) : activeView === 'dashboard' ? (
            <Dashboard
              tasks={tasks}
              counts={counts}
              onNewTask={openCreateModal}
              onEditTask={openEditModal}
              onStatusChange={handleStatusChange}
              onViewAll={() => handleSelectView('all')}
            />
          ) : (
            <TaskList
              title={VIEW_TITLES[activeView] || 'Tasks'}
              tasks={filteredTasks}
              search={search}
              onSearchChange={setSearch}
              statusFilter={statusFilter}
              onStatusFilterChange={(val) => {
                setStatusFilter(val);
                setActiveView(val || 'all');
              }}
              priorityFilter={priorityFilter}
              onPriorityFilterChange={setPriorityFilter}
              onClearFilters={handleClearFilters}
              hasActiveFilters={hasActiveFilters}
              onNewTask={openCreateModal}
              onEditTask={openEditModal}
              onDeleteTask={setTaskToDelete}
              onStatusChange={handleStatusChange}
            />
          )}
        </main>
      </div>

      <TaskModal
        isOpen={isTaskModalOpen}
        task={editingTask}
        onClose={() => {
          setIsTaskModalOpen(false);
          setEditingTask(null);
        }}
        onSave={handleSaveTask}
        isSubmitting={isSubmitting}
      />

      <DeleteConfirmModal
        task={taskToDelete}
        onCancel={() => setTaskToDelete(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
}
