import { ActionIcon, Tooltip } from "@mantine/core";
import { IconSnowflake, IconSnowflakeOff } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";

import useSeasonal from "../../hooks/useSeasonal";

/**
 * The off switch for the season. Lives in the navbar footer beside the GitHub
 * link, and only exists while an event is on, so the rest of the year the
 * navbar is unchanged.
 * It stays visible after turning the effects off; that is how you turn them
 * back on.
 */
const SeasonalToggle = () => {
  const { t } = useTranslation();
  const { event, effectsEnabled, toggleEffects } = useSeasonal();

  if (!event) return null;

  const label = effectsEnabled
    ? t("seasonal.effectsOn")
    : t("seasonal.effectsOff");

  return (
    <Tooltip label={label} position="top" openDelay={300}>
      <ActionIcon
        variant="subtle"
        color={effectsEnabled ? "gold" : "gray"}
        size="md"
        radius="md"
        aria-label={label}
        aria-pressed={effectsEnabled}
        onClick={toggleEffects}
      >
        {effectsEnabled ? (
          <IconSnowflake size={18} stroke={1.5} />
        ) : (
          <IconSnowflakeOff size={18} stroke={1.5} />
        )}
      </ActionIcon>
    </Tooltip>
  );
};

export default SeasonalToggle;
