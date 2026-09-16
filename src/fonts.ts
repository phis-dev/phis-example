import localFont from "next/font/local";

import { definePhiModuleFontContributions } from "@phis/ui/module";

import { PHI_EXAMPLE_RUNTIME_MODULE_ID } from "./ids";

/**
 * The typefaces this package declares, at the fixed name the root layout reads.
 *
 * A boundary of its own, imported by nothing else in this package: `next/font/local` is evaluated by
 * the Site's build and throws anywhere else, and the Server boundary is read by the verify script,
 * which is not a build. The files sit next to this one and travel with `dist`; every family is under
 * the SIL Open Font License, whose text is in `fonts/licenses/`, and every declaration says
 * `preload: false`, because which of them a page uses is decided per request by the Theme and a
 * preload for all of them would be paid on every page for all but two.
 *
 * Generated from `fonts/families.ts` and the files beside it; the names here are the names the Theme
 * files write in their font slots, and the verify script checks that they agree.
 */

const fontNunitoSans = localFont({
  src: [
    { path: "./fonts/nunito-sans.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-nunito-sans",
  display: "swap",
  preload: false,
});

const fontFraunces = localFont({
  src: [
    { path: "./fonts/fraunces.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-fraunces",
  display: "swap",
  preload: false,
});

const fontInter = localFont({
  src: [
    { path: "./fonts/inter.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-inter",
  display: "swap",
  preload: false,
});

const fontMontserrat = localFont({
  src: [
    { path: "./fonts/montserrat.woff2", weight: "500 700", style: "normal" },
  ],
  variable: "--phi-font-example-montserrat",
  display: "swap",
  preload: false,
});

const fontSourceSans3 = localFont({
  src: [
    { path: "./fonts/source-sans-3.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-source-sans-3",
  display: "swap",
  preload: false,
});

const fontPlayfairDisplay = localFont({
  src: [
    { path: "./fonts/playfair-display.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-playfair-display",
  display: "swap",
  preload: false,
});

const fontWorkSans = localFont({
  src: [
    { path: "./fonts/work-sans.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-work-sans",
  display: "swap",
  preload: false,
});

const fontJosefinSans = localFont({
  src: [
    { path: "./fonts/josefin-sans.woff2", weight: "300 700", style: "normal" },
  ],
  variable: "--phi-font-example-josefin-sans",
  display: "swap",
  preload: false,
});

const fontIbmPlexSans = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-ibm-plex-sans",
  display: "swap",
  preload: false,
});

const fontCormorantGaramond = localFont({
  src: [
    { path: "./fonts/cormorant-garamond.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-cormorant-garamond",
  display: "swap",
  preload: false,
});

const fontLato = localFont({
  src: [
    { path: "./fonts/lato-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/lato-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--phi-font-example-lato",
  display: "swap",
  preload: false,
});

const fontCrimsonPro = localFont({
  src: [
    { path: "./fonts/crimson-pro.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-crimson-pro",
  display: "swap",
  preload: false,
});

const fontNunito = localFont({
  src: [
    { path: "./fonts/nunito.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-nunito",
  display: "swap",
  preload: false,
});

const fontQuicksand = localFont({
  src: [
    { path: "./fonts/quicksand.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-quicksand",
  display: "swap",
  preload: false,
});

const fontRubik = localFont({
  src: [
    { path: "./fonts/rubik.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-rubik",
  display: "swap",
  preload: false,
});

const fontOswald = localFont({
  src: [
    { path: "./fonts/oswald.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-oswald",
  display: "swap",
  preload: false,
});

const fontJetbrainsMono = localFont({
  src: [
    { path: "./fonts/jetbrains-mono.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-jetbrains-mono",
  display: "swap",
  preload: false,
});

const fontKarla = localFont({
  src: [
    { path: "./fonts/karla.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-karla",
  display: "swap",
  preload: false,
});

const fontRaleway = localFont({
  src: [
    { path: "./fonts/raleway.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-raleway",
  display: "swap",
  preload: false,
});

const fontMulish = localFont({
  src: [
    { path: "./fonts/mulish.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-mulish",
  display: "swap",
  preload: false,
});

const fontMarcellus = localFont({
  src: [
    { path: "./fonts/marcellus.woff2", weight: "400", style: "normal" },
  ],
  variable: "--phi-font-example-marcellus",
  display: "swap",
  preload: false,
});

const fontManrope = localFont({
  src: [
    { path: "./fonts/manrope.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-manrope",
  display: "swap",
  preload: false,
});

const fontSpaceGrotesk = localFont({
  src: [
    { path: "./fonts/space-grotesk.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-space-grotesk",
  display: "swap",
  preload: false,
});

const fontSpaceMono = localFont({
  src: [
    { path: "./fonts/space-mono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/space-mono-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--phi-font-example-space-mono",
  display: "swap",
  preload: false,
});

const fontPublicSans = localFont({
  src: [
    { path: "./fonts/public-sans.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-public-sans",
  display: "swap",
  preload: false,
});

const fontIbmPlexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-mono-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--phi-font-example-ibm-plex-mono",
  display: "swap",
  preload: false,
});

const fontDmSans = localFont({
  src: [
    { path: "./fonts/dm-sans.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--phi-font-example-dm-sans",
  display: "swap",
  preload: false,
});

const fontDmSerifDisplay = localFont({
  src: [
    { path: "./fonts/dm-serif-display.woff2", weight: "400", style: "normal" },
  ],
  variable: "--phi-font-example-dm-serif-display",
  display: "swap",
  preload: false,
});

const fontDmSerifText = localFont({
  src: [
    { path: "./fonts/dm-serif-text.woff2", weight: "400", style: "normal" },
  ],
  variable: "--phi-font-example-dm-serif-text",
  display: "swap",
  preload: false,
});

export const phiModuleFontContributions = definePhiModuleFontContributions([{
  moduleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
  families: [
    { family: "Nunito Sans", cssVariable: "var(--phi-font-example-nunito-sans)", className: fontNunitoSans.variable },
    { family: "Fraunces", cssVariable: "var(--phi-font-example-fraunces)", className: fontFraunces.variable },
    { family: "Inter", cssVariable: "var(--phi-font-example-inter)", className: fontInter.variable },
    { family: "Montserrat", cssVariable: "var(--phi-font-example-montserrat)", className: fontMontserrat.variable },
    { family: "Source Sans 3", cssVariable: "var(--phi-font-example-source-sans-3)", className: fontSourceSans3.variable },
    { family: "Playfair Display", cssVariable: "var(--phi-font-example-playfair-display)", className: fontPlayfairDisplay.variable },
    { family: "Work Sans", cssVariable: "var(--phi-font-example-work-sans)", className: fontWorkSans.variable },
    { family: "Josefin Sans", cssVariable: "var(--phi-font-example-josefin-sans)", className: fontJosefinSans.variable },
    { family: "IBM Plex Sans", cssVariable: "var(--phi-font-example-ibm-plex-sans)", className: fontIbmPlexSans.variable },
    { family: "Cormorant Garamond", cssVariable: "var(--phi-font-example-cormorant-garamond)", className: fontCormorantGaramond.variable },
    { family: "Lato", cssVariable: "var(--phi-font-example-lato)", className: fontLato.variable },
    { family: "Crimson Pro", cssVariable: "var(--phi-font-example-crimson-pro)", className: fontCrimsonPro.variable },
    { family: "Nunito", cssVariable: "var(--phi-font-example-nunito)", className: fontNunito.variable },
    { family: "Quicksand", cssVariable: "var(--phi-font-example-quicksand)", className: fontQuicksand.variable },
    { family: "Rubik", cssVariable: "var(--phi-font-example-rubik)", className: fontRubik.variable },
    { family: "Oswald", cssVariable: "var(--phi-font-example-oswald)", className: fontOswald.variable },
    { family: "JetBrains Mono", cssVariable: "var(--phi-font-example-jetbrains-mono)", className: fontJetbrainsMono.variable },
    { family: "Karla", cssVariable: "var(--phi-font-example-karla)", className: fontKarla.variable },
    { family: "Raleway", cssVariable: "var(--phi-font-example-raleway)", className: fontRaleway.variable },
    { family: "Mulish", cssVariable: "var(--phi-font-example-mulish)", className: fontMulish.variable },
    { family: "Marcellus", cssVariable: "var(--phi-font-example-marcellus)", className: fontMarcellus.variable },
    { family: "Manrope", cssVariable: "var(--phi-font-example-manrope)", className: fontManrope.variable },
    { family: "Space Grotesk", cssVariable: "var(--phi-font-example-space-grotesk)", className: fontSpaceGrotesk.variable },
    { family: "Space Mono", cssVariable: "var(--phi-font-example-space-mono)", className: fontSpaceMono.variable },
    { family: "Public Sans", cssVariable: "var(--phi-font-example-public-sans)", className: fontPublicSans.variable },
    { family: "IBM Plex Mono", cssVariable: "var(--phi-font-example-ibm-plex-mono)", className: fontIbmPlexMono.variable },
    { family: "DM Sans", cssVariable: "var(--phi-font-example-dm-sans)", className: fontDmSans.variable },
    { family: "DM Serif Display", cssVariable: "var(--phi-font-example-dm-serif-display)", className: fontDmSerifDisplay.variable },
    { family: "DM Serif Text", cssVariable: "var(--phi-font-example-dm-serif-text)", className: fontDmSerifText.variable },
  ],
}]);
