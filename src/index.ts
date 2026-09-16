import { definePhiModuleDefinitions } from "@phis/ui/module";

import { PHI_EXAMPLE_RUNTIME_MODULE_DEFINITION } from "./definition";

export * from "./ids";
export { PHI_EXAMPLE_THEME_CATALOG, type PhiExampleThemeKey } from "./theme/catalog";
export { PHI_EXAMPLE_RUNTIME_MODULE_DEFINITION } from "./definition";

/**
 * The package's Modules, at the fixed name the projection reads.
 *
 * Shared serializable contract: the Client boundary reads the Areas from here rather than importing the
 * Server boundary to find them.
 */
export const phiModuleDefinitions = definePhiModuleDefinitions([
  PHI_EXAMPLE_RUNTIME_MODULE_DEFINITION,
]);
