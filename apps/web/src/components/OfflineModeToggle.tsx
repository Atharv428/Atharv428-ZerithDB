"use client";

import { WifiOff, Wifi, CloudOff } from "lucide-react";
import { useOfflineMode } from "@/hooks/useOfflineMode";

interface OfflineModeToggleProps {
  /** Show an explanatory subtitle under the label. Defaults to true. */
  showDescription?: boolean;
  /** Extra CSS classes for the outermost wrapper. */
  className?: string;
}

/**
 * OfflineModeToggle
 *
 * A polished toggle switch that lets users pause P2P sync and work entirely
 * offline. State is persisted to localStorage so it survives page refreshes.
 *
 * @example
 * ```tsx
 * <OfflineModeToggle />
 * ```
 */
export default function OfflineModeToggle({
  showDescription = true,
  className = "",
}: OfflineModeToggleProps) {
  const { offlineMode, toggleOfflineMode } = useOfflineMode();

  return (
    <div
      className={`flex items-start gap-4 p-4 rounded-2xl border transition-all duration-300 ${
        offlineMode
          ? "bg-amber-50 border-amber-200"
          : "bg-green-50 border-green-200"
      } ${className}`}
    >
      {/* Icon */}
      <div
        className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
          offlineMode
            ? "bg-amber-100 text-amber-600"
            : "bg-green-100 text-green-600"
        }`}
      >
        {offlineMode ? (
          <CloudOff className="w-5 h-5" aria-hidden />
        ) : (
          <Wifi className="w-5 h-5" aria-hidden />
        )}
      </div>

      {/* Label + Description */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-4">
          <span
            id="offline-mode-label"
            className={`text-sm font-semibold transition-colors duration-300 ${
              offlineMode ? "text-amber-800" : "text-green-800"
            }`}
          >
            {offlineMode ? "Offline Mode — Sync Paused" : "Online — Sync Active"}
          </span>

          {/* Toggle switch */}
          <button
            id="offline-mode-toggle"
            role="switch"
            aria-checked={offlineMode}
            aria-labelledby="offline-mode-label"
            onClick={toggleOfflineMode}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 ${
              offlineMode
                ? "bg-amber-500 focus:ring-amber-400"
                : "bg-green-500 focus:ring-green-400"
            }`}
          >
            <span className="sr-only">
              {offlineMode ? "Disable offline mode" : "Enable offline mode"}
            </span>
            <span
              aria-hidden
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition-transform duration-200 ease-in-out ${
                offlineMode ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {showDescription && (
          <p
            className={`mt-1 text-xs leading-relaxed transition-colors duration-300 ${
              offlineMode ? "text-amber-700" : "text-green-700"
            }`}
          >
            {offlineMode
              ? "All P2P sync is paused. Local writes are saved to IndexedDB and will sync automatically when you go back online."
              : "Peers are connected. Changes sync automatically in real-time via WebRTC."}
          </p>
        )}
      </div>

      {/* Animated status dot */}
      <div className="flex-shrink-0 flex items-center self-center">
        {offlineMode ? (
          <WifiOff
            className="w-4 h-4 text-amber-400"
            aria-label="Offline indicator"
          />
        ) : (
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
          </span>
        )}
      </div>
    </div>
  );
}
