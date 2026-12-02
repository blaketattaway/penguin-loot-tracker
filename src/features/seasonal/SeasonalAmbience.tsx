import { CSSProperties, ReactNode, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { Portal } from "@mantine/core";

import useSeasonal from "../../hooks/useSeasonal";
import { SeasonalEventId } from "./events";
import HallowsEndBat from "./accessories/HallowsEndBat";
import HallowsEndPumpkin from "./accessories/HallowsEndPumpkin";
import NoblegardenEgg from "./accessories/NoblegardenEgg";

import classes from "./seasonal.module.css";

/**
 * Surfaces where the guild is looking, not working: the welcome page and the
 * party section. The ambience may be noticeable there. Everywhere else
 * (statistics, the loot assigner, characters) it is kept sparse and faint,
 * because an officer reading a table should not have something moving next to
 * it for the whole raid night.
 */
const MOMENT_ROUTES = ["/welcome", "/party"];

// How much weather each surface gets: [moment, work]. Noblegarden is the quiet
// one on purpose: nothing moves, the season shows in the ears and the eggs.
const COUNTS: Record<SeasonalEventId, [number, number]> = {
  winterVeil: [28, 10],
  hallowsEnd: [6, 2],
  noblegarden: [0, 0],
};

// Still decoration for the bottom-right corner of the moment surfaces.
const GROUND: Record<SeasonalEventId, ReactNode> = {
  winterVeil: null,
  hallowsEnd: (
    <>
      <HallowsEndPumpkin width={34} height={31} lit={false} />
      <HallowsEndPumpkin width={56} height={51} />
    </>
  ),
  noblegarden: (
    <>
      <NoblegardenEgg width={22} height={29} color="#f7b6c9" pattern="dots" />
      <NoblegardenEgg width={26} height={35} color="#bfa3ff" pattern="stripes" />
      <NoblegardenEgg width={20} height={27} color="#ffc738" pattern="zigzag" />
    </>
  ),
};

interface Particle {
  key: number;
  style: CSSProperties;
}

// Deterministic so the layer looks the same on every render and never shifts
// under the reader; seeded so particles don't line up in columns.
const seeded = (seed: number) => () => {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
};

const makeFlakes = (count: number, faint: boolean): Particle[] => {
  const rnd = seeded(7);
  const baseOpacity = faint ? 0.18 : 0.3;
  const spread = faint ? 0.25 : 0.5;

  return Array.from({ length: count }, (_, i) => {
    const size = 2.5 + rnd() * 4;
    return {
      key: i,
      style: {
        left: `${(rnd() * 100).toFixed(1)}%`,
        width: `${size.toFixed(1)}px`,
        height: `${size.toFixed(1)}px`,
        opacity: Number((baseOpacity + rnd() * spread).toFixed(2)),
        animationDuration: `${(14 + rnd() * 12).toFixed(1)}s`,
        // Negative delay: the sky is already full on the first frame, instead
        // of flakes appearing one by one from the top edge.
        animationDelay: `-${(rnd() * 26).toFixed(1)}s`,
      },
    };
  });
};

const makeBats = (count: number, faint: boolean): Particle[] => {
  const rnd = seeded(13);

  return Array.from({ length: count }, (_, i) => ({
    key: i,
    style: {
      top: `${(6 + rnd() * 55).toFixed(1)}%`,
      width: `${(30 + rnd() * 34).toFixed(0)}px`,
      opacity: faint ? 0.45 : 0.85,
      animationDuration: `${(22 + rnd() * 18).toFixed(1)}s`,
      animationDelay: `-${(rnd() * 36).toFixed(1)}s`,
    },
  }));
};

/**
 * The season's weather, rendered behind the app. Mounted once in the shell;
 * decides per route how much of itself to show. Two layers: the moving one
 * (snow, bats) only while motion is allowed, and a still one (pumpkins, eggs
 * on the ground) that stays under prefers-reduced-motion.
 */
const SeasonalAmbience = () => {
  const { event, effectsEnabled, motionEnabled } = useSeasonal();
  const { pathname } = useLocation();

  const isMoment = MOMENT_ROUTES.some((route) => pathname.startsWith(route));
  const eventId = event?.id ?? null;

  const particles = useMemo(() => {
    if (!eventId) return [];
    const count = COUNTS[eventId][isMoment ? 0 : 1];
    if (count === 0) return [];
    return eventId === "winterVeil"
      ? makeFlakes(count, !isMoment)
      : makeBats(count, !isMoment);
  }, [eventId, isMoment]);

  if (!eventId || !effectsEnabled) return null;

  const ground = isMoment ? GROUND[eventId] : null;

  return (
    <Portal>
      {motionEnabled && particles.length > 0 && (
        <div className={classes.ambience} aria-hidden="true">
          {eventId === "winterVeil" &&
            particles.map((p) => (
              <span key={p.key} className={classes.flake} style={p.style} />
            ))}
          {eventId === "hallowsEnd" &&
            particles.map((p) => (
              <span key={p.key} className={classes.bat} style={p.style}>
                <HallowsEndBat />
              </span>
            ))}
        </div>
      )}
      {ground && (
        <div className={classes.ground} data-event={eventId} aria-hidden="true">
          {ground}
        </div>
      )}
    </Portal>
  );
};

export default SeasonalAmbience;
