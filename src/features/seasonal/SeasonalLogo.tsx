import { ComponentType, PropsWithChildren, SVGProps } from "react";

import useSeasonal from "../../hooks/useSeasonal";
import { SeasonalEventId } from "./events";
import WinterVeilHat from "./accessories/WinterVeilHat";
import HallowsEndPumpkin from "./accessories/HallowsEndPumpkin";
import NoblegardenEars from "./accessories/NoblegardenEars";

import classes from "./seasonal.module.css";

// One accessory per event; its placement lives in the CSS under [data-event].
const ACCESSORIES: Record<SeasonalEventId, ComponentType<SVGProps<SVGSVGElement>>> = {
  winterVeil: WinterVeilHat,
  hallowsEnd: HallowsEndPumpkin,
  noblegarden: NoblegardenEars,
};

/**
 * Wraps the guild mark wherever it appears and perches the season's accessory
 * on it. Takes the existing <Avatar> or <Image> as children so every call site
 * keeps its own size, radius and alt text; this component only adds the hat.
 *
 * Why a wrapper and not a pseudo-element: an <img> takes no ::after, and the
 * Mantine Avatar clips to its radius, which would cut the hat off.
 */
const SeasonalLogo = ({ children }: PropsWithChildren) => {
  const { event, effectsEnabled } = useSeasonal();

  if (!event || !effectsEnabled) return <>{children}</>;

  const Accessory = ACCESSORIES[event.id];

  return (
    <span className={classes.logoWrap}>
      {children}
      <Accessory className={classes.accessory} data-event={event.id} />
    </span>
  );
};

export default SeasonalLogo;
