import { definePhiExampleTheme, phiExampleSvgDataUrl } from "./define";

/** Three waves rolling in from the left, and a patch of light on the water. Redrawn per mode, not dimmed. */
function drawSea(ink: { base: string; glow: string; waves: readonly [string, string, string]; line: string }) {
  return phiExampleSvgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="g" cx="22%" cy="12%" r="60%">
          <stop offset="0" stop-color="${ink.glow}" stop-opacity=".55"/>
          <stop offset="1" stop-color="${ink.glow}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="${ink.base}"/>
      <rect width="1600" height="1000" fill="url(#g)"/>
      <path d="M0 560C260 500 480 640 800 590S1320 500 1600 590V1000H0Z" fill="${ink.waves[0]}" opacity=".45"/>
      <path d="M0 680C240 620 520 760 800 700S1360 620 1600 720V1000H0Z" fill="${ink.waves[1]}" opacity=".5"/>
      <path d="M0 800C300 760 500 880 800 830S1300 760 1600 860V1000H0Z" fill="${ink.waves[2]}" opacity=".6"/>
      <g fill="none" stroke="${ink.line}" stroke-opacity=".18" stroke-width="2">
        <path d="M0 520C260 460 480 600 800 550S1320 460 1600 550"/>
        <path d="M0 640C240 580 520 720 800 660S1360 580 1600 680"/>
      </g>
    </svg>`);
}

export const PHI_EXAMPLE_SEA_WAVES_THEME = definePhiExampleTheme("sea-waves", {
  palette: {
    seed: {
      colorPrimary: "#0F7C8C",
      colorInfo: "#3A7CA5",
      colorSuccess: "#2E9B7A",
      colorWarning: "#D9A23A",
      colorError: "#C2473F",
      colorLink: "#0F7C8C",
    },
    light: { text: "#0F2A33", bg: "#F3FAFB" },
    dark: { text: "#D8EEF2", bg: "#061418" },
  },
  ground: {
    picture: {
      light: drawSea({ base: "#F3FAFB", glow: "#FFFFFF", waves: ["#9FD6DC", "#5FB3BF", "#1F8A99"], line: "#0F5C68" }),
      dark: drawSea({ base: "#061418", glow: "#1C5D68", waves: ["#0E3A44", "#11515C", "#0F7C8C"], line: "#7FD2DC" }),
    },
    frame: { effect: "glass", opacity: 0.66 },
  },
  fonts: { body: "Karla", display: "Raleway" },
});
