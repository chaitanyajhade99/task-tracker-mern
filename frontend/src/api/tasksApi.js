import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// Response interceptor — unwrap data or throw enriched error
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'Something went wrong';
    const enriched = new Error(message);
    enriched.status = error.response?.status;
    enriched.errors = error.response?.data?.errors;
    return Promise.reject(enriched);
  }
);

// ─── Task API ─────────────────────────────────────────────────────────────────

/**
 * Fetch all tasks with optional filters/sorting/search
 * @param {Object} params - { status, priority, search, sort, order, page, limit }
 */
export const fetchTasks = (params = {}) =>
  api.get('/tasks', { params });

/**
 * Fetch single task by ID
 */
export const fetchTaskById = (id) => api.get(`/tasks/${id}`);

/**
 * Create a new task
 * @param {Object} taskData - { title, description, status, priority, dueDate, tags }
 */
export const createTask = (taskData) => api.post('/tasks', taskData);

/**
 * Full update of a task
 * @param {string} id
 * @param {Object} taskData
 */
export const updateTask = (id, taskData) => api.put(`/tasks/${id}`, taskData);

/**
 * Quick status update
 * @param {string} id
 * @param {string} status - 'todo' | 'in-progress' | 'done'
 */
export const updateTaskStatus = (id, status) =>
  api.patch(`/tasks/${id}/status`, { status });

/**
 * Delete a task
 */
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

/**
 * Health check
 */
export const healthCheck = () => api.get('/health');

export default api;
