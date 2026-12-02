import { PropsWithChildren, useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "@mantine/hooks";

import {
  getActiveEvent,
  readSeasonOverride,
} from "../features/seasonal/events";
import { SeasonalContext } from "../hooks/useSeasonal";

const EFFECTS_KEY = "plt-seasonal-effects";

// localStorage can throw (private windows, blocked storage); the app must
// render the same either way, so every access is wrapped.
const readEffects = (): boolean => {
  try {
    return localStorage.getItem(EFFECTS_KEY) !== "off";
  } catch {
    return true;
  }
};

const writeEffects = (enabled: boolean) => {
  try {
    localStorage.setItem(EFFECTS_KEY, enabled ? "on" : "off");
  } catch {
    // The choice simply won't survive a reload.
  }
};

/**
 * Decides once per load which seasonal event (if any) is on, and remembers the
 * user's "effects off" choice. Kept apart from the theme because it is content
 * for a date, not a visual mode the user picks.
 */
export const SeasonalProvider = ({ children }: PropsWithChildren) => {
  const [event] = useState(() =>
    getActiveEvent(new Date(), readSeasonOverride())
  );
  const [effectsEnabled, setEffectsEnabled] = useState(readEffects);
  const reducedMotion = useReducedMotion();

  const toggleEffects = useCallback(() => {
    setEffectsEnabled((current) => {
      writeEffects(!current);
      return !current;
    });
  }, []);

  useEffect(() => {
    // Turning the effects off in one tab turns them off in the others.
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === EFFECTS_KEY) setEffectsEnabled(readEffects());
    };
    window.addEventListener("storage", handleStorageChange);

    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <SeasonalContext.Provider
      value={{
        event,
        effectsEnabled,
        toggleEffects,
        motionEnabled: effectsEnabled && !reducedMotion,
      }}
    >
      {children}
    </SeasonalContext.Provider>
  );
};
