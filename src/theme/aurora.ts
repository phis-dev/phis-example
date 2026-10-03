import { definePhiExampleTheme, phiExampleSvgDataUrl } from "./define";

/**
 * Three ribbons of light, blurred wide, in one gradient from green through violet to cyan. The night
 * version gets a few stars; the day version is the same sky in pastel and does without them.
 */
function drawAurora(ink: { base: string; ribbon: readonly [string, string, string]; opacity: number; stars: string | null }) {
  const stars = ink.stars
    ? `<g fill="${ink.stars}" opacity=".6">
        <circle cx="180" cy="110" r="2"/><circle cx="420" cy="60" r="1.5"/><circle cx="760" cy="140" r="2"/>
        <circle cx="1080" cy="80" r="1.5"/><circle cx="1380" cy="150" r="2"/><circle cx="1520" cy="60" r="1.5"/>
        <circle cx="300" cy="900" r="1.5"/><circle cx="1240" cy="930" r="2"/>
      </g>`
    : "";
  return phiExampleSvgDataUrl(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="r" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="${ink.ribbon[0]}"/>
          <stop offset=".5" stop-color="${ink.ribbon[1]}"/>
          <stop offset="1" stop-color="${ink.ribbon[2]}"/>
        </linearGradient>
        <filter id="s" x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation="38"/>
        </filter>
      </defs>
      <rect width="1600" height="1000" fill="${ink.base}"/>
      <g fill="none" stroke="url(#r)" stroke-linecap="round" filter="url(#s)" opacity="${ink.opacity}">
        <path d="M-100 300C300 120 600 420 900 260S1400 80 1700 220" stroke-width="130"/>
        <path d="M-100 500C350 320 650 620 950 460S1450 280 1700 420" stroke-width="90"/>
        <path d="M-100 720C300 580 700 840 1000 680S1450 540 1700 660" stroke-width="60"/>
      </g>
      ${stars}
    </svg>`);
}

export const PHI_EXAMPLE_AURORA_THEME = definePhiExampleTheme("aurora", {
  palette: {
    seed: {
      colorPrimary: "#6D4FD6",
      colorInfo: "#3EA6C4",
      colorSuccess: "#35B37D",
      colorWarning: "#E0A030",
      colorError: "#D0483F",
      colorLink: "#6D4FD6",
    },
    light: { text: "#1C1840", bg: "#F7F6FD" },
    dark: { text: "#E3E6F7", bg: "#070B18" },
  },
  ground: {
    picture: {
      light: drawAurora({ base: "#F7F6FD", ribbon: ["#BFEBD7", "#D6CCF5", "#C6E6F0"], opacity: 0.9, stars: null }),
      dark: drawAurora({ base: "#070B18", ribbon: ["#35B37D", "#6D4FD6", "#3EA6C4"], opacity: 0.7, stars: "#E3E6F7" }),
    },
    frame: { filter: "glass", opacity: 0.66 },
  },
  fonts: { body: "Manrope", display: "Space Grotesk", mono: "Space Mono" },
});
