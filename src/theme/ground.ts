import type { PhiThemeGroundBlock } from "@phis/ui/theme";

import { PHI_EXAMPLE_THEME_KEY } from "../ids";
import { PHI_EXAMPLE_GROUND_IMAGE_DARK, PHI_EXAMPLE_GROUND_IMAGE_LIGHT } from "./ground-image";

/**
 * The ground: a picture behind the Page, with a frosted frame over it.
 *
 * Like the core ground, this one carries its pictures inline, one per mode, so that neither half of
 * the look is left for the author to invent; unlike the core ground it is taken over into the Site's
 * record the moment a Theme that resolves to it is saved.
 *
 * The Chrome is frosted and tinted rather than clear: over a picture, plain glass leaves the Header
 * legible only where the picture happens to be quiet.
 */
export const PHI_EXAMPLE_THEME_GROUND: PhiThemeGroundBlock = {
  key: PHI_EXAMPLE_THEME_KEY,
  version: 1,
  title: "Example",
  description: "Soft colour fields behind the Page, under a frosted frame.",
  root: {
    background: {
      light: {
        base: {
          kind: "image",
          sourceKind: "url",
          sourceUrl: PHI_EXAMPLE_GROUND_IMAGE_LIGHT,
          size: "cover",
          repeat: "no-repeat",
        },
        overlay: null,
        effect: null,
        motion: { mode: "fixed" },
      },
      dark: {
        base: {
          kind: "image",
          sourceKind: "url",
          sourceUrl: PHI_EXAMPLE_GROUND_IMAGE_DARK,
          size: "cover",
          repeat: "no-repeat",
        },
        overlay: null,
        effect: null,
        motion: { mode: "fixed" },
      },
    },
    chrome: {
      light: {
        base: { kind: "color", color: "rgba(251, 250, 255, 0.66)" },
        overlay: null,
        effect: "glass",
        motion: null,
      },
      dark: {
        base: { kind: "color", color: "rgba(11, 10, 26, 0.66)" },
        overlay: null,
        effect: "glass",
        motion: null,
      },
      shadow: { header: "soft", sider: "soft", footer: "soft" },
    },
  },
};
