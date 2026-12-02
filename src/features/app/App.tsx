import {
  Anchor,
  AppShell,
  Avatar,
  Badge,
  Box,
  Burger,
  Group,
  Text,
  Title,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { IconBrandGithubFilled } from "@tabler/icons-react";
import { useTranslation } from "react-i18next";

import Logo from "../../assets/penguin-logo.webp";

import Router from "./router/Router";
import Navigation from "./navigation/Navigation";
import LanguageSwitcher from "./LanguageSwitcher/LanguageSwitcher";
import SeasonalLogo from "../seasonal/SeasonalLogo";
import SeasonalAmbience from "../seasonal/SeasonalAmbience";
import SeasonalToggle from "../seasonal/SeasonalToggle";
import SeasonalLights from "../seasonal/SeasonalLights";
import SeasonalHiddenEgg from "../seasonal/SeasonalHiddenEgg";

const APP_NAME: string = "Penguin Loot Tracker";

const Brand = () => {
  const { t } = useTranslation();
  return (
    <Group gap="sm" wrap="nowrap">
      <SeasonalLogo>
        <Avatar src={Logo} alt="Penguin Loot Tracker logo" radius="md" size={40} />
      </SeasonalLogo>
      <Box>
        <Title order={4} lh={1.1} fw={800}>
          {APP_NAME}
        </Title>
        <Text size="xs" c="dimmed" lh={1.1}>
          {t("app.tagline")}
        </Text>
      </Box>
    </Group>
  );
};

const App = () => {
  const { t } = useTranslation();
  const [mobileOpened, { toggle: toggleMobile, close: closeMobile }] =
    useDisclosure(false);
  const isDesktop = useMediaQuery("(min-width: 48em)", false, {
    getInitialValueInEffect: false,
  });

  return (
    <AppShell
      header={{ height: 60, collapsed: isDesktop }}
      navbar={{
        width: 288,
        breakpoint: "sm",
        collapsed: { mobile: !mobileOpened },
      }}
      padding="md"
    >
      {/* Season weather, when there is one. Renders behind every surface. */}
      <SeasonalAmbience />

      <AppShell.Header hiddenFrom="sm" px="md">
        <SeasonalLights />
        <Group h="100%" justify="space-between">
          <Brand />
          <Burger
            opened={mobileOpened}
            onClick={toggleMobile}
            size="sm"
            aria-label={
              mobileOpened ? t("app.closeNavigation") : t("app.openNavigation")
            }
          />
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <SeasonalLights />
        <AppShell.Section>
          <Brand />
        </AppShell.Section>
        <AppShell.Section grow py="lg">
          <Navigation onNavigate={closeMobile} />
        </AppShell.Section>
        <AppShell.Section>
          <Group justify="space-between" align="center" mb="sm">
            <LanguageSwitcher />
            <SeasonalHiddenEgg>
              <Badge variant="light" color="gold" size="sm" radius="sm">
                {t("app.forTheGuild")}
              </Badge>
            </SeasonalHiddenEgg>
          </Group>
          <Group justify="space-between" align="center" wrap="nowrap">
            <Anchor
              display="flex"
              c="dimmed"
              target="_blank"
              style={{ alignItems: "center", gap: 8 }}
              href="https://github.com/blaketattaway/penguin-loot-tracker"
            >
              <IconBrandGithubFilled size={20} stroke={1.5} />
              <Text span size="sm">
                {t("app.github")}
              </Text>
            </Anchor>
            {/* Only rendered while a seasonal event is on. */}
            <SeasonalToggle />
          </Group>
        </AppShell.Section>
      </AppShell.Navbar>

      <AppShell.Main>
        <Router />
      </AppShell.Main>
    </AppShell>
  );
};

export default App;
