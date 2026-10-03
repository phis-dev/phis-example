import { definePhiExampleTheme } from "./define";
import { PHI_EXAMPLE_MOUNTAIN_FOREST_IMAGE } from "./images/mountain-forest";

/** The valley carries a light page by itself; at night it goes under a pine-dark wash. */
export const PHI_EXAMPLE_MOUNTAIN_FOREST_THEME = definePhiExampleTheme("mountain-forest", {
  palette: {
    seed: {
      colorPrimary: "#2F7D4F",
      colorInfo: "#4F88D8",
      colorSuccess: "#3E9B6E",
      colorWarning: "#C98A2B",
      colorError: "#B9463A",
      colorLink: "#2F6FB5",
    },
    light: { text: "#17301F", bg: "#F6FAF6" },
    dark: { text: "#DCEBDF", bg: "#0A1510" },
  },
  ground: {
    picture: { light: PHI_EXAMPLE_MOUNTAIN_FOREST_IMAGE, dark: PHI_EXAMPLE_MOUNTAIN_FOREST_IMAGE },
    wash: { dark: { color: "#071009", opacity: 0.55 } },
    frame: { filter: "glass", opacity: 0.66 },
  },
  fonts: { body: "Nunito Sans", display: "Fraunces", serif: "Fraunces" },
});
