import { definePhiExampleTheme, phiExampleSvgDataUrl } from "./define";

/** Fine diagonal ruling over a neutral base, with one soft light from the upper right. The quiet one. */
function drawGraphite(ink: { base: string; line: string; lineOpacity: number; glow: string }) {
  return phiExampleSvgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="p" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="28" stroke="${ink.line}" stroke-width="1" stroke-opacity="${ink.lineOpacity}"/>
        </pattern>
        <radialGradient id="g" cx="72%" cy="18%" r="60%">
          <stop offset="0" stop-color="${ink.glow}" stop-opacity=".9"/>
          <stop offset="1" stop-color="${ink.glow}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1600" height="1000" fill="${ink.base}"/>
      <rect width="1600" height="1000" fill="url(#p)"/>
      <rect width="1600" height="1000" fill="url(#g)"/>
    </svg>`);
}

export const PHI_EXAMPLE_GRAPHITE_THEME = definePhiExampleTheme("graphite", {
  palette: {
    seed: {
      colorPrimary: "#2563EB",
      colorInfo: "#64748B",
      colorSuccess: "#3F9A6E",
      colorWarning: "#D49A2A",
      colorError: "#C2413B",
      colorLink: "#2563EB",
    },
    light: { text: "#1C1F26", bg: "#F7F7F8" },
    dark: { text: "#E5E7EB", bg: "#0F1114" },
  },
  ground: {
    picture: {
      light: drawGraphite({ base: "#F7F7F8", line: "#1C1F26", lineOpacity: 0.07, glow: "#FFFFFF" }),
      dark: drawGraphite({ base: "#0F1114", line: "#E5E7EB", lineOpacity: 0.06, glow: "#1E2430" }),
    },
    frame: { filter: "haze", opacity: 0.9 },
  },
  fonts: { body: "Public Sans", display: "Public Sans", mono: "IBM Plex Mono", accent: "IBM Plex Mono" },
});
