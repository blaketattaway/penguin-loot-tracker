import { PropsWithChildren } from "react";

import useSeasonal from "../../hooks/useSeasonal";
import NoblegardenEgg from "./accessories/NoblegardenEgg";

import classes from "./seasonal.module.css";

/**
 * During Noblegarden, tucks a painted egg behind whatever it wraps (today: the
 * "for the guild" badge in the navbar). Outside the event it renders its
 * children untouched, so the host element keeps its exact layout all year.
 */
const SeasonalHiddenEgg = ({ children }: PropsWithChildren) => {
  const { event, effectsEnabled } = useSeasonal();

  if (!event || !effectsEnabled || event.id !== "noblegarden") {
    return <>{children}</>;
  }

  return (
    <span className={classes.eggHost}>
      {children}
      <NoblegardenEgg
        className={classes.hiddenEgg}
        color="#bfa3ff"
        pattern="stripes"
      />
    </span>
  );
};

export default SeasonalHiddenEgg;
