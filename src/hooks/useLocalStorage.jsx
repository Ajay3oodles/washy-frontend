import { useState, useEffect } from "react";

/**
 * A drop-in replacement for useState that also persists to localStorage.
 * Falls back gracefully if localStorage is unavailable (e.g., private mode).
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const toStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(toStore);
      window.localStorage.setItem(key, JSON.stringify(toStore));
    } catch {
      setStoredValue(value);
    }
  };

  return [storedValue, setValue];
}
