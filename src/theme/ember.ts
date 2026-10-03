import { definePhiExampleTheme } from "./define";
import { PHI_EXAMPLE_EMBER_IMAGE } from "./images/ember";

/**
 * The one picture that is dark to begin with, so the modes trade places: by day it goes under a heavy
 * warm wash and survives as a glow in the paper; at night it is left almost as it is.
 */
export const PHI_EXAMPLE_EMBER_THEME = definePhiExampleTheme("ember", {
  palette: {
    seed: {
      colorPrimary: "#D9641B",
      colorInfo: "#7A8FB0",
      colorSuccess: "#5E9A6A",
      colorWarning: "#E39A2E",
      colorError: "#C43C2E",
      colorLink: "#D9641B",
    },
    light: { text: "#2C1A10", bg: "#FCF8F4" },
    dark: { text: "#F3E6DA", bg: "#150A05" },
  },
  ground: {
    picture: { light: PHI_EXAMPLE_EMBER_IMAGE, dark: PHI_EXAMPLE_EMBER_IMAGE },
    wash: {
      light: { color: "#FCF8F4", opacity: 0.84 },
      dark: { color: "#000000", opacity: 0.35 },
    },
    frame: { filter: "glass", opacity: 0.66 },
  },
  fonts: { body: "Rubik", display: "Oswald", mono: "JetBrains Mono" },
});
