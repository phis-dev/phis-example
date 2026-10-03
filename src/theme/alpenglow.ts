import { definePhiExampleTheme } from "./define";
import { PHI_EXAMPLE_ALPENGLOW_IMAGE } from "./images/alpenglow";

/** A dusk picture: lifted a little for the light page, let sink a little further for the dark one. */
export const PHI_EXAMPLE_ALPENGLOW_THEME = definePhiExampleTheme("alpenglow", {
  palette: {
    seed: {
      colorPrimary: "#D97A4B",
      colorInfo: "#5276AE",
      colorSuccess: "#4C8F6E",
      colorWarning: "#E0A24A",
      colorError: "#C1463B",
      colorLink: "#5276AE",
    },
    light: { text: "#1A2538", bg: "#F5F7FB" },
    dark: { text: "#DCE5F4", bg: "#0E1626" },
  },
  ground: {
    picture: { light: PHI_EXAMPLE_ALPENGLOW_IMAGE, dark: PHI_EXAMPLE_ALPENGLOW_IMAGE },
    wash: {
      light: { color: "#F5F7FB", opacity: 0.18 },
      dark: { color: "#0A1220", opacity: 0.45 },
    },
    frame: { filter: "glass", opacity: 0.66 },
  },
  fonts: { body: "Source Sans 3", display: "Playfair Display", serif: "Playfair Display" },
});
