import { definePhiExampleTheme, phiExampleSvgDataUrl } from "./define";

/** Three crests of sand rising from the lower right, one more from the upper left, and two wind lines between. */
function drawDune(ink: { base: string; sand: readonly [string, string, string]; line: string }) {
  return phiExampleSvgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
      <rect width="1600" height="1000" fill="${ink.base}"/>
      <ellipse cx="-150" cy="-120" rx="700" ry="360" fill="${ink.sand[0]}" opacity=".7"/>
      <ellipse cx="1350" cy="1080" rx="1100" ry="520" fill="${ink.sand[0]}" opacity=".8"/>
      <ellipse cx="1500" cy="1180" rx="900" ry="420" fill="${ink.sand[1]}" opacity=".8"/>
      <ellipse cx="1650" cy="1260" rx="700" ry="330" fill="${ink.sand[2]}" opacity=".85"/>
      <g fill="none" stroke="${ink.line}" stroke-opacity=".14" stroke-width="2">
        <path d="M0 300C400 260 700 420 1600 340"/>
        <path d="M0 360C420 320 720 480 1600 400"/>
      </g>
    </svg>`);
}

export const PHI_EXAMPLE_DUNE_THEME = definePhiExampleTheme("dune", {
  palette: {
    seed: {
      colorPrimary: "#C2673A",
      colorInfo: "#7B8FA6",
      colorSuccess: "#6E9A4F",
      colorWarning: "#D89A2F",
      colorError: "#B8433A",
      colorLink: "#A8562D",
    },
    light: { text: "#3A2A1E", bg: "#FBF6EF" },
    dark: { text: "#F0E4D6", bg: "#17110C" },
  },
  ground: {
    picture: {
      light: drawDune({ base: "#FBF6EF", sand: ["#EBD9C3", "#E2C2A4", "#D9A98A"], line: "#A8562D" }),
      dark: drawDune({ base: "#17110C", sand: ["#2A1E14", "#3A281A", "#55341F"], line: "#E0A070" }),
    },
    frame: { effect: "glass", opacity: 0.66 },
  },
  fonts: { body: "Mulish", display: "Marcellus", serif: "Marcellus" },
});
