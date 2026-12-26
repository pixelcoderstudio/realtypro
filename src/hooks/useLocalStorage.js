import { useCallback, useEffect, useState } from "react";

/** Small, resilient localStorage-backed state hook (frontend persistence only). */
export default function useLocalStorage(key, initialValue) {
  const readValue = useCallback(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  }, [key, initialValue]);

  const [stored, setStored] = useState(readValue);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(stored));
    } catch {
      /* storage unavailable — state stays in memory */
    }
  }, [key, stored]);

  return [stored, setStored];
}
