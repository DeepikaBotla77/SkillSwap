import { useState, useEffect, useCallback } from 'react';

/**
 * Safely persists state in window.localStorage with graceful fallback
 * if storage is unavailable or contains invalid JSON.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    if (typeof window === 'undefined') return initialValue;
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Ignore quota / privacy-mode errors gracefully
    }
  }, [key, storedValue]);

  const clearValue = useCallback(() => {
    setStoredValue(initialValue);
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage errors gracefully
    }
  }, [key, initialValue]);

  return [storedValue, setStoredValue, clearValue];
}
