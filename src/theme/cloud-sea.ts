import { definePhiExampleTheme } from "./define";
import { PHI_EXAMPLE_CLOUD_SEA_IMAGE } from "./images/cloud-sea";

/** A quiet picture that needs no wash by day; the frame is nearly solid so the glider stays the one event. */
export const PHI_EXAMPLE_CLOUD_SEA_THEME = definePhiExampleTheme("cloud-sea", {
  palette: {
    seed: {
      colorPrimary: "#4F6AA3",
      colorInfo: "#6E86B8",
      colorSuccess: "#4C8F7A",
      colorWarning: "#C79A3A",
      colorError: "#B7504A",
      colorLink: "#4F6AA3",
    },
    light: { text: "#1D2A45", bg: "#F5F7FB" },
    dark: { text: "#DDE4F3", bg: "#0B1120" },
  },
  ground: {
    picture: { light: PHI_EXAMPLE_CLOUD_SEA_IMAGE, dark: PHI_EXAMPLE_CLOUD_SEA_IMAGE },
    wash: { dark: { color: "#0B1120", opacity: 0.6 } },
    frame: { filter: "haze", opacity: 0.9 },
  },
  fonts: { body: "IBM Plex Sans", display: "Cormorant Garamond", serif: "Cormorant Garamond" },
});
