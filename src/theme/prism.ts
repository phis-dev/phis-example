import { definePhiExampleTheme, phiExampleSvgDataUrl } from "./define";

/** Three soft colour fields -- violet, coral, mint -- and two pairs of outlined circles. The look this package began with. */
function drawPrism(ink: { base: string; fields: readonly [string, string, string]; ring: string }) {
  return phiExampleSvgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="a" cx="18%" cy="22%" r="55%">
          <stop offset="0" stop-color="${ink.fields[0]}" stop-opacity=".9"/><stop offset="1" stop-color="${ink.fields[0]}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="b" cx="84%" cy="30%" r="50%">
          <stop offset="0" stop-color="${ink.fields[1]}" stop-opacity=".8"/><stop offset="1" stop-color="${ink.fields[1]}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="c" cx="55%" cy="95%" r="60%">
          <stop offset="0" stop-color="${ink.fields[2]}" stop-opacity=".75"/><stop offset="1" stop-color="${ink.fields[2]}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="${ink.base}"/>
      <rect width="1600" height="1000" fill="url(#a)"/>
      <rect width="1600" height="1000" fill="url(#b)"/>
      <rect width="1600" height="1000" fill="url(#c)"/>
      <g fill="none" stroke="${ink.ring}" stroke-opacity=".08" stroke-width="2">
        <circle cx="1240" cy="220" r="260"/><circle cx="1240" cy="220" r="340"/>
        <circle cx="300" cy="820" r="220"/><circle cx="300" cy="820" r="300"/>
      </g>
    </svg>`);
}

export const PHI_EXAMPLE_PRISM_THEME = definePhiExampleTheme("prism", {
  palette: {
    seed: {
      colorPrimary: "#5B5BD6",
      colorInfo: "#4F7CAC",
      colorSuccess: "#3E9B6E",
      colorWarning: "#D08A2E",
      colorError: "#C8453D",
      colorLink: "#5B5BD6",
    },
    light: { text: "#1E1B4B", bg: "#FBFAFF" },
    dark: { text: "#E6E4F7", bg: "#0B0A1A" },
  },
  ground: {
    picture: {
      light: drawPrism({ base: "#FBFAFF", fields: ["#DCD6FF", "#FFE1D1", "#D3F1E8"], ring: "#3B3486" }),
      dark: drawPrism({ base: "#0B0A1A", fields: ["#2A2470", "#5A2B3A", "#123C3A"], ring: "#C9C4FF" }),
    },
    frame: { filter: "glass", opacity: 0.66 },
  },
  fonts: { body: "DM Sans", display: "DM Serif Display", serif: "DM Serif Text" },
});
