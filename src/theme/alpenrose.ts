import { definePhiExampleTheme } from "./define";
import { PHI_EXAMPLE_ALPENROSE_IMAGE } from "./images/alpenrose";

/** A busy picture: a third of white calms it by day, and a deeper wash at night keeps the blooms as points of colour. */
export const PHI_EXAMPLE_ALPENROSE_THEME = definePhiExampleTheme("alpenrose", {
  palette: {
    seed: {
      colorPrimary: "#D2467A",
      colorInfo: "#5B7FA6",
      colorSuccess: "#5D8A2E",
      colorWarning: "#D89B2F",
      colorError: "#B83B3B",
      colorLink: "#B6386A",
    },
    light: { text: "#1F2A18", bg: "#F8FAF4" },
    dark: { text: "#E4EAD9", bg: "#0E140A" },
  },
  ground: {
    picture: { light: PHI_EXAMPLE_ALPENROSE_IMAGE, dark: PHI_EXAMPLE_ALPENROSE_IMAGE },
    wash: {
      light: { color: "#F8FAF4", opacity: 0.3 },
      dark: { color: "#0E140A", opacity: 0.62 },
    },
    frame: { filter: "glass", opacity: 0.8 },
  },
  fonts: { body: "Lato", display: "Crimson Pro", serif: "Crimson Pro" },
});
