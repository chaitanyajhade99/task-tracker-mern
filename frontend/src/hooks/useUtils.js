import { useState, useEffect, useCallback } from 'react';

/**
 * Debounce a value — only updates after `delay` ms of inactivity.
 */
export const useDebounce = (value, delay = 400) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};

/**
 * Toggle boolean state with a stable callback.
 */
export const useToggle = (initial = false) => {
  const [value, setValue] = useState(initial);
  const toggle = useCallback(() => setValue((v) => !v), []);
  const setTrue = useCallback(() => setValue(true), []);
  const setFalse = useCallback(() => setValue(false), []);
  return [value, toggle, setTrue, setFalse];
};

/**
 * Read/write a value to localStorage with JSON serialization.
 */
export const useLocalStorage = (key, defaultValue) => {
  const [state, setState] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : defaultValue;
    } catch {
      return defaultValue;
    }
  });

  const setValue = useCallback(
    (value) => {
      const resolved = typeof value === 'function' ? value(state) : value;
      setState(resolved);
      try {
        localStorage.setItem(key, JSON.stringify(resolved));
      } catch {
        // quota exceeded — ignore
      }
    },
    [key, state]
  );

  return [state, setValue];
};
