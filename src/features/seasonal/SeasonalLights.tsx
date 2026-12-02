import { CSSProperties } from "react";

import useSeasonal from "../../hooks/useSeasonal";

import classes from "./seasonal.module.css";

// Muted, not a toy store: one red, the app's gold, one cool, one green.
const BULB_COLORS = ["#e4574f", "#ffc738", "#4fc3d6", "#7ccf6e"];
const BULB_COUNT = 10;

/**
 * Winter Veil's string of lights for the top edge of a fixed container (the
 * navbar, the mobile header). Rendered only while the event is on and the
 * effects are enabled; breathes only when motion is allowed.
 */
const SeasonalLights = () => {
  const { event, effectsEnabled, motionEnabled } = useSeasonal();

  if (!event || !effectsEnabled || event.id !== "winterVeil") return null;

  return (
    <div
      className={
        motionEnabled ? `${classes.lights} ${classes.lightsLive}` : classes.lights
      }
      aria-hidden="true"
    >
      {Array.from({ length: BULB_COUNT }, (_, i) => (
        <span
          key={i}
          className={classes.bulb}
          style={
            {
              "--bulb": BULB_COLORS[i % BULB_COLORS.length],
              // Staggered so the string never pulses as one block.
              animationDelay: `${(i * 0.6).toFixed(1)}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
};

export default SeasonalLights;
