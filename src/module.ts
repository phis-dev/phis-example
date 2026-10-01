import type { PhiModuleRuntime } from "@phis/ui/module";

import { PHI_EXAMPLE_RUNTIME_MODULE_DEFINITION } from "./definition";

/** Controllerless: the executable Module is the unchanged serializable definition. */
export const PHI_EXAMPLE_RUNTIME_MODULE = {
  ...PHI_EXAMPLE_RUNTIME_MODULE_DEFINITION,
} satisfies PhiModuleRuntime;
