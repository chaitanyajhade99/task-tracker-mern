import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { TaskProvider } from './context/TaskContext';
import { useTaskContext } from './context/TaskContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Modal from './components/Modal';
import TaskForm from './components/TaskForm';

// Inner component — needs access to TaskContext
const AppInner = () => {
  const { addTask } = useTaskContext();
  const [createOpen, setCreateOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleCreate = async (data) => {
    setSaving(true);
    try {
      await addTask({
        ...data,
        tags: typeof data.tags === 'string'
          ? data.tags.split(',').map((t) => t.trim()).filter(Boolean)
          : data.tags || [],
        dueDate: data.dueDate || null,
      });
      setCreateOpen(false);
    } catch {
      // toast handled inside context
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="app-layout">
      <Navbar onAddTask={() => setCreateOpen(true)} />
      <Dashboard />

      {/* Global Create Task Modal triggered by Navbar */}
      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create New Task"
        icon="✨"
      >
        <TaskForm
          onSubmit={handleCreate}
          onCancel={() => setCreateOpen(false)}
          isLoading={saving}
        />
      </Modal>
    </div>
  );
};

function App() {
  return (
    <TaskProvider>
      <AppInner />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1a1b27',
            color: '#f1f5f9',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '10px',
            fontSize: '0.875rem',
          },
          success: { iconTheme: { primary: '#10b981', secondary: '#0a0b0f' } },
          error:   { iconTheme: { primary: '#ef4444', secondary: '#0a0b0f' } },
          loading: { iconTheme: { primary: '#7c3aed', secondary: '#0a0b0f' } },
        }}
      />
    </TaskProvider>
  );
}

export default App;
