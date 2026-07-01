import { useEffect, useState } from 'react';
import { ClipboardList } from 'lucide-react';
import { useTaskContext } from '../context/TaskContext';
import StatsBar from '../components/StatsBar';
import FilterBar from '../components/FilterBar';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import Modal from '../components/Modal';
import ConfirmDelete from '../components/ConfirmDelete';
import SkeletonGrid from '../components/SkeletonGrid';

const Dashboard = () => {
  const {
    tasks,
    stats,
    loading,
    error,
    filters,
    loadTasks,
    updateFilters,
    editTask,
    removeTask,
  } = useTaskContext();

  // Modal states
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  // Initial load
  useEffect(() => {
    loadTasks();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ─── Handlers ──────────────────────────────────────────────────────────────

  const handleEdit = async (data) => {
    setFormLoading(true);
    try {
      await editTask(selectedTask._id, {
        ...data,
        tags: typeof data.tags === 'string'
          ? data.tags.split(',').map((t) => t.trim()).filter(Boolean)
          : data.tags || [],
        dueDate: data.dueDate || null,
      });
      setEditModalOpen(false);
      setSelectedTask(null);
    } catch {
      // handled in context
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async () => {
    setFormLoading(true);
    try {
      await removeTask(selectedTask._id);
      setDeleteModalOpen(false);
      setSelectedTask(null);
    } catch {
      // handled in context
    } finally {
      setFormLoading(false);
    }
  };

  const openEditModal = (task) => {
    setSelectedTask(task);
    setEditModalOpen(true);
  };

  const openDeleteModal = (task) => {
    setSelectedTask(task);
    setDeleteModalOpen(true);
  };

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <main id="main-content" className="main-content">
      {/* Stats */}
      <StatsBar stats={stats} />

      {/* Filters */}
      <FilterBar filters={filters} onFilterChange={updateFilters} />

      {/* Task Grid */}
      {loading ? (
        <SkeletonGrid count={6} />
      ) : error ? (
        <div
          className="empty-state"
          role="alert"
          aria-live="assertive"
          style={{ color: 'var(--color-danger)' }}
        >
          <div className="empty-state__icon" style={{ background: 'rgba(229, 72, 77, 0.08)', color: 'var(--color-danger)' }}>
            ⚠
          </div>
          <h2 className="empty-state__title">Unable to load tasks</h2>
          <p className="empty-state__desc">{error}</p>
          <button className="btn btn--primary" onClick={() => loadTasks()}>
            Retry
          </button>
        </div>
      ) : tasks.length === 0 ? (
        <div className="empty-state" aria-live="polite">
          <div className="empty-state__icon">
            <ClipboardList size={36} />
          </div>
          <h2 className="empty-state__title">
            {filters.search || filters.status || filters.priority
              ? 'No tasks match your filters'
              : 'No tasks yet'}
          </h2>
          <p className="empty-state__desc">
            {filters.search || filters.status || filters.priority
              ? 'Try adjusting your search or filters to find what you\'re looking for.'
              : 'Create your first task using the "New Task" button above to get started.'}
          </p>
          {!(filters.search || filters.status || filters.priority) && (
            <button
              className="btn btn--primary"
              id="empty-add-task-btn"
              onClick={() => document.getElementById('add-task-btn')?.click()}
            >
              + Create First Task
            </button>
          )}
        </div>
      ) : (
        <>
          <p
            style={{ fontSize: '0.8rem', color: 'var(--color-ink-subtle)', marginBottom: '1rem' }}
            aria-live="polite"
            aria-atomic="true"
          >
            Showing {tasks.length} task{tasks.length !== 1 ? 's' : ''}
          </p>
          <div className="task-grid" role="list" aria-label="Task list">
            {tasks.map((task) => (
              <div key={task._id} role="listitem">
                <TaskCard
                  task={task}
                  onEdit={openEditModal}
                  onDelete={openDeleteModal}
                />
              </div>
            ))}
          </div>
        </>
      )}


      {/* ── Edit Modal ── */}
      <Modal
        isOpen={editModalOpen}
        onClose={() => { setEditModalOpen(false); setSelectedTask(null); }}
        title="Edit Task"
        icon="✏️"
      >
        <TaskForm
          key={selectedTask?._id}
          defaultValues={selectedTask}
          onSubmit={handleEdit}
          onCancel={() => { setEditModalOpen(false); setSelectedTask(null); }}
          isLoading={formLoading}
        />
      </Modal>

      {/* ── Delete Confirm Modal ── */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => { setDeleteModalOpen(false); setSelectedTask(null); }}
        title="Confirm Delete"
      >
        <ConfirmDelete
          task={selectedTask}
          onConfirm={handleDelete}
          onCancel={() => { setDeleteModalOpen(false); setSelectedTask(null); }}
          isLoading={formLoading}
        />
      </Modal>
    </main>
  );
};

export default Dashboard;
