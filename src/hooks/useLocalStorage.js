import { useState, useEffect } from "react";

/**
 * useState that is mirrored to localStorage.
 * - Lazy initialiser reads storage once (no re-read on every render).
 * - The effect only runs when `key` or `value` changes, so it can't loop.
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue; // storage blocked or corrupt JSON
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full or unavailable: keep working in memory */
    }
  }, [key, value]);

  return [value, setValue];
}
