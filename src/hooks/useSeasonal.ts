import { createContext, useContext } from "react";

import { SeasonalEvent } from "../features/seasonal/events";

interface SeasonalContextType {
  /** The event dressing the app right now, or null for the plain app. */
  event: SeasonalEvent | null;
  /** The user's switch. Off hides every seasonal touch, the logo's included. */
  effectsEnabled: boolean;
  toggleEffects: () => void;
  /**
   * Whether anything may move. False when the switch is off OR the OS asks for
   * reduced motion. In the second case the logo keeps its accessory (it is
   * still) and only the ambience layer stays out.
   */
  motionEnabled: boolean;
}

const initialContext: SeasonalContextType = {
  event: null,
  effectsEnabled: true,
  toggleEffects: () => {},
  motionEnabled: false,
};

export const SeasonalContext =
  createContext<SeasonalContextType>(initialContext);

const useSeasonal = () => {
  const context = useContext(SeasonalContext);
  if (!context)
    throw new Error("useSeasonal should use within <SeasonalProvider>");
  return context;
};

export default useSeasonal;
