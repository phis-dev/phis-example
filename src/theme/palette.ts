import type { PhiThemePresetPlugin } from "@phis/ui/theme";

import { PHI_EXAMPLE_THEME_KEY } from "../ids";

/**
 * The palette: an indigo brand colour on a violet-tinted base.
 *
 * Both modes are stated, so an author who follows this palette never has to build the dark half of a
 * look that was handed to them complete.
 */
export const PHI_EXAMPLE_THEME_PALETTE = {
  key: PHI_EXAMPLE_THEME_KEY,
  version: 1,
  title: "Example",
  description: "Indigo brand colour on a violet-tinted base, with coral and mint accents.",
  palette: {
    seed: {
      colorPrimary: "#5B5BD6",
      colorInfo: "#4F7CAC",
      colorSuccess: "#3E9B6E",
      colorWarning: "#D08A2E",
      colorError: "#C8453D",
      colorLink: "#5B5BD6",
    },
    modes: {
      light: {
        seed: {
          colorTextBase: "#1E1B4B",
          colorBgBase: "#FBFAFF",
        },
      },
      dark: {
        seed: {
          colorTextBase: "#E6E4F7",
          colorBgBase: "#0B0A1A",
        },
      },
    },
  },
} as const satisfies PhiThemePresetPlugin;
