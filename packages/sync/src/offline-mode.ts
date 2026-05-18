/**
 * Offline Mode Manager
 *
 * Allows users to explicitly pause all P2P sync and work entirely offline
 * until they toggle it back. State is persisted to localStorage so it
 * survives page refreshes.
 */

const STORAGE_KEY = "zerithdb:offlineMode";

export type OfflineModeListener = (offlineMode: boolean) => void;

export class OfflineModeManager {
  private _offlineMode: boolean;
  private readonly _listeners = new Set<OfflineModeListener>();

  constructor() {
    // Read persisted state on construction (falls back to false in SSR/Node)
    this._offlineMode = this._readFromStorage();
  }

  /** Whether offline mode is currently enabled. */
  get offlineMode(): boolean {
    return this._offlineMode;
  }

  /**
   * Enable offline mode — pauses all P2P sync.
   * Persists the choice to localStorage.
   */
  enable(): void {
    if (this._offlineMode) return;
    this._offlineMode = true;
    this._saveToStorage(true);
    this._notify();
  }

  /**
   * Disable offline mode — resumes P2P sync.
   * Persists the choice to localStorage.
   */
  disable(): void {
    if (!this._offlineMode) return;
    this._offlineMode = false;
    this._saveToStorage(false);
    this._notify();
  }

  /** Toggle offline mode on/off. */
  toggle(): boolean {
    if (this._offlineMode) {
      this.disable();
    } else {
      this.enable();
    }
    return this._offlineMode;
  }

  /** Register a listener that is called whenever offline mode changes. */
  onChange(listener: OfflineModeListener): () => void {
    this._listeners.add(listener);
    return () => this._listeners.delete(listener);
  }

  // ─── Private helpers ────────────────────────────────────────────────────────

  private _readFromStorage(): boolean {
    try {
      if (typeof localStorage === "undefined") return false;
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  }

  private _saveToStorage(value: boolean): void {
    try {
      if (typeof localStorage === "undefined") return;
      localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // Silently ignore (e.g. private browsing quota)
    }
  }

  private _notify(): void {
    for (const listener of this._listeners) {
      listener(this._offlineMode);
    }
  }
}

/** Singleton instance — import this anywhere you need to check offline mode. */
export const offlineModeManager = new OfflineModeManager();
