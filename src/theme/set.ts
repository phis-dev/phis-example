import type { PhiThemeSetBlock } from "@phis/ui/theme";

import { PHI_EXAMPLE_THEME_KEY } from "../ids";

/**
 * The Set: a name and three keys. It composes, it does not contain -- the style is the core "phi" one,
 * the palette and the ground are this package's.
 */
export const PHI_EXAMPLE_THEME_SET: PhiThemeSetBlock = {
  key: PHI_EXAMPLE_THEME_KEY,
  version: 1,
  title: "Example",
  description: "Indigo colour over soft colour fields, in the house proportions.",
  palette: PHI_EXAMPLE_THEME_KEY,
  style: "phis",
  ground: PHI_EXAMPLE_THEME_KEY,
};
