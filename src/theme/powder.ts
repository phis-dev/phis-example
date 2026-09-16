import { definePhiExampleTheme } from "./define";
import { PHI_EXAMPLE_POWDER_IMAGE } from "./images/powder";

/**
 * The picture as texture rather than as picture: a wash of nearly nine tenths leaves the snowfield as
 * a faint relief under the Page, and the frame is almost solid to match.
 */
export const PHI_EXAMPLE_POWDER_THEME = definePhiExampleTheme("powder", {
  palette: {
    seed: {
      colorPrimary: "#3B6FB6",
      colorInfo: "#6C8FBF",
      colorSuccess: "#4A9077",
      colorWarning: "#D8A33A",
      colorError: "#C4463C",
      colorLink: "#3B6FB6",
    },
    light: { text: "#1F2B3F", bg: "#FAFBFD" },
    dark: { text: "#E1E7F1", bg: "#0C1322" },
  },
  ground: {
    picture: { light: PHI_EXAMPLE_POWDER_IMAGE, dark: PHI_EXAMPLE_POWDER_IMAGE },
    wash: {
      light: { color: "#FFFFFF", opacity: 0.86 },
      dark: { color: "#0C1322", opacity: 0.88 },
    },
    frame: { effect: "haze", opacity: 0.9 },
  },
  fonts: { body: "Work Sans", display: "Josefin Sans" },
});
