"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "zerithdb:offlineMode";

/**
 * useOfflineMode — React hook that syncs with localStorage so the offline
 * toggle state survives page refreshes.
 *
 * Returns:
 *  - `offlineMode`   current boolean state
 *  - `toggleOfflineMode`  function to flip the value
 *  - `setOfflineMode`    function to set explicitly
 */
export function useOfflineMode() {
  const [offlineMode, setOfflineModeState] = useState<boolean>(() => {
    // Safe SSR-compatible read
    if (typeof window === "undefined") return false;
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });

  // Keep localStorage in sync whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(offlineMode));
    } catch {
      // Ignore write failures (e.g. private browsing quota)
    }
  }, [offlineMode]);

  // Also react to changes made in other tabs / windows
  useEffect(() => {
    const handler = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        setOfflineModeState(e.newValue === "true");
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const setOfflineMode = useCallback((value: boolean) => {
    setOfflineModeState(value);
  }, []);

  const toggleOfflineMode = useCallback(() => {
    setOfflineModeState((prev) => !prev);
  }, []);

  return { offlineMode, setOfflineMode, toggleOfflineMode };
}
