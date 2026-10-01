import "server-only";

import { definePhiModuleServerContributions } from "@phis/ui/module";

import { PHI_EXAMPLE_RUNTIME_MODULE_DEFINITION } from "./definition";
import { PHI_EXAMPLE_RUNTIME_MODULE_ROUTES } from "./presets";
import {
  PHI_EXAMPLE_RUNTIME_MODULE_THEME_BLOCKS,
  PHI_EXAMPLE_RUNTIME_MODULE_THEMES,
} from "./themes";

/**
 * The Server-safe catalog contribution, at the fixed name the projection reads.
 *
 * No Area is named here. Where this lands follows from the Areas the package declares in
 * `package.json#phis`; the Themes are read from the installed union regardless, because a Theme is
 * site-wide.
 */
export const phiModuleServerContributions = definePhiModuleServerContributions([{
  moduleId: PHI_EXAMPLE_RUNTIME_MODULE_DEFINITION.moduleId,
  catalogEntry: {
    definition: PHI_EXAMPLE_RUNTIME_MODULE_DEFINITION,
    widgets: [],
    layouts: [],
    routes: PHI_EXAMPLE_RUNTIME_MODULE_ROUTES,
    themes: PHI_EXAMPLE_RUNTIME_MODULE_THEMES,
    themeBlocks: PHI_EXAMPLE_RUNTIME_MODULE_THEME_BLOCKS,
    load: () => import("./module").then((module) => module.PHI_EXAMPLE_RUNTIME_MODULE),
  },
}]);
