import { definePhiExampleTheme } from "./define";
import { PHI_EXAMPLE_SUMMIT_IMAGE } from "./images/summit";

/**
 * At night the sky takes more of the wash than the snow: a fade that deepens the top and leaves the
 * ridge its glow, so the picture reads as the same place after dark rather than as a dimmed copy.
 */
export const PHI_EXAMPLE_SUMMIT_THEME = definePhiExampleTheme("summit", {
  palette: {
    seed: {
      colorPrimary: "#2F5C9E",
      colorInfo: "#4B77A7",
      colorSuccess: "#3F8F6E",
      colorWarning: "#D9A441",
      colorError: "#C0453B",
      colorLink: "#2F5C9E",
    },
    light: { text: "#1B2A44", bg: "#F7F9FC" },
    dark: { text: "#DCE6F5", bg: "#0A1424" },
  },
  ground: {
    picture: { light: PHI_EXAMPLE_SUMMIT_IMAGE, dark: PHI_EXAMPLE_SUMMIT_IMAGE },
    wash: {
      dark: {
        fade: {
          direction: "to bottom",
          stops: [
            { color: "rgba(10, 20, 36, 0.78)", percent: 0 },
            { color: "rgba(10, 20, 36, 0.42)", percent: 100 },
          ],
        },
      },
    },
    frame: { filter: "glass", opacity: 0.7 },
  },
  fonts: { body: "Inter", display: "Montserrat" },
});
