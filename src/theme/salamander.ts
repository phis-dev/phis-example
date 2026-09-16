import { definePhiExampleTheme } from "./define";
import { PHI_EXAMPLE_SALAMANDER_IMAGE } from "./images/salamander";

/** Grass in the rain, with an alpine salamander crossing it. The lightest of washes; the guest should stay visible. */
export const PHI_EXAMPLE_SALAMANDER_THEME = definePhiExampleTheme("salamander", {
  palette: {
    seed: {
      colorPrimary: "#4E8A2E",
      colorInfo: "#4C7FA8",
      colorSuccess: "#3E9B6E",
      colorWarning: "#D1952C",
      colorError: "#B5433A",
      colorLink: "#3F7A9C",
    },
    light: { text: "#16240F", bg: "#F5FAF3" },
    dark: { text: "#DFEBD8", bg: "#08120A" },
  },
  ground: {
    picture: { light: PHI_EXAMPLE_SALAMANDER_IMAGE, dark: PHI_EXAMPLE_SALAMANDER_IMAGE },
    wash: {
      light: { color: "#F5FAF3", opacity: 0.22 },
      dark: { color: "#08120A", opacity: 0.6 },
    },
    frame: { effect: "glass", opacity: 0.7 },
  },
  fonts: { body: "Nunito", display: "Quicksand" },
});
