import { Sun, Moon, CheckSquare, Wifi, WifiOff } from 'lucide-react';
import { useLocalStorage } from '../hooks/useUtils';
import { useEffect, useState } from 'react';

const Navbar = ({ onAddTask }) => {
  const [theme, setTheme] = useLocalStorage('tt-theme', 'dark');
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const on = () => setIsOnline(true);
    const off = () => setIsOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar__brand">
        <div className="navbar__logo" aria-hidden="true">
          <CheckSquare size={18} />
        </div>
        <span>
          Task<span className="navbar__title-gradient">Tracker</span>
        </span>
      </div>

      <div className="navbar__actions">
        <div className="navbar__connection" aria-live="polite">
          <div className={`connection-dot ${isOnline ? '' : 'offline'}`} aria-hidden="true" />
          {isOnline
            ? <span>{isOnline ? 'Connected' : 'Offline'}</span>
            : <span>Offline</span>
          }
        </div>

        <button
          id="theme-toggle-btn"
          className="theme-toggle"
          onClick={toggleTheme}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <button
          id="add-task-btn"
          className="btn btn--primary"
          onClick={onAddTask}
          aria-label="Create new task"
        >
          <span aria-hidden="true">+</span>
          New Task
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
