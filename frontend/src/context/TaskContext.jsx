import { createContext, useContext, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import * as api from '../api/tasksApi';

const TaskContext = createContext(null);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ todo: 0, 'in-progress': 0, done: 0, total: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filters & sorting state
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: '',
    sort: 'createdAt',
    order: 'desc',
  });

  // ─── Load Tasks ─────────────────────────────────────────────────────────────
  const loadTasks = useCallback(async (overrideFilters) => {
    setLoading(true);
    setError(null);
    try {
      const params = overrideFilters || filters;
      const response = await api.fetchTasks(params);
      setTasks(response.data || []);
      setStats(response.stats || { todo: 0, 'in-progress': 0, done: 0, total: 0 });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // ─── Update Filters ─────────────────────────────────────────────────────────
  const updateFilters = useCallback((newFilters) => {
    const merged = { ...filters, ...newFilters };
    setFilters(merged);
    loadTasks(merged);
  }, [filters, loadTasks]);

  // ─── Create ─────────────────────────────────────────────────────────────────
  const addTask = useCallback(async (taskData) => {
    const toastId = toast.loading('Creating task...');
    try {
      const response = await api.createTask(taskData);
      setTasks((prev) => [response.data, ...prev]);
      setStats((prev) => ({
        ...prev,
        [response.data.status]: (prev[response.data.status] || 0) + 1,
        total: prev.total + 1,
      }));
      toast.success('Task created!', { id: toastId });
      return response.data;
    } catch (err) {
      toast.error(err.message || 'Failed to create task', { id: toastId });
      throw err;
    }
  }, []);

  // ─── Update ─────────────────────────────────────────────────────────────────
  const editTask = useCallback(async (id, taskData) => {
    const oldTask = tasks.find((t) => t._id === id);
    const toastId = toast.loading('Updating task...');
    try {
      const response = await api.updateTask(id, taskData);
      setTasks((prev) =>
        prev.map((t) => (t._id === id ? response.data : t))
      );
      if (oldTask && oldTask.status !== response.data.status) {
        setStats((prev) => ({
          ...prev,
          [oldTask.status]: Math.max(0, (prev[oldTask.status] || 1) - 1),
          [response.data.status]: (prev[response.data.status] || 0) + 1,
        }));
      }
      toast.success('Task updated!', { id: toastId });
      return response.data;
    } catch (err) {
      toast.error(err.message || 'Failed to update task', { id: toastId });
      throw err;
    }
  }, [tasks]);

  // ─── Quick Status Toggle ─────────────────────────────────────────────────────
  const changeStatus = useCallback(async (id, status) => {
    const oldTask = tasks.find((t) => t._id === id);
    if (!oldTask) return;
    const oldStatus = oldTask.status;
    if (oldStatus === status) return;

    // Optimistic update
    setTasks((prev) => prev.map((t) => (t._id === id ? { ...t, status } : t)));
    setStats((prev) => ({
      ...prev,
      [oldStatus]: Math.max(0, (prev[oldStatus] || 1) - 1),
      [status]: (prev[status] || 0) + 1,
    }));

    try {
      await api.updateTaskStatus(id, status);
      toast.success(`Status → ${status}`);
    } catch {
      // Rollback
      setTasks((prev) => prev.map((t) => (t._id === id ? oldTask : t)));
      setStats((prev) => ({
        ...prev,
        [oldStatus]: (prev[oldStatus] || 0) + 1,
        [status]: Math.max(0, (prev[status] || 1) - 1),
      }));
      toast.error('Failed to update status');
    }
  }, [tasks]);

  // ─── Delete ─────────────────────────────────────────────────────────────────
  const removeTask = useCallback(async (id) => {
    const taskToDelete = tasks.find((t) => t._id === id);
    const toastId = toast.loading('Deleting task...');
    try {
      await api.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      if (taskToDelete) {
        setStats((prev) => ({
          ...prev,
          [taskToDelete.status]: Math.max(0, (prev[taskToDelete.status] || 1) - 1),
          total: Math.max(0, prev.total - 1),
        }));
      }
      toast.success('Task deleted', { id: toastId });
    } catch (err) {
      toast.error(err.message || 'Failed to delete task', { id: toastId });
      throw err;
    }
  }, [tasks]);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        stats,
        loading,
        error,
        filters,
        loadTasks,
        updateFilters,
        addTask,
        editTask,
        changeStatus,
        removeTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components, react/only-export-components
export const useTaskContext = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be used inside <TaskProvider>');
  return ctx;
};
