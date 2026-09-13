import { PHI_CORE_SERVER_BINDING, type PhiRuntimeModuleDefinition } from "@phis/ui/types";

import { PHI_EXAMPLE_RUNTIME_MODULE_ID } from "./ids";

/**
 * What this Module is, and the only place it names its Areas.
 *
 * Public alone: this package is the Site's own front, and the front is the one address space where a
 * page has to be reachable under the name it reads like. The Theme it ships is site-wide regardless --
 * Theme blocks are read from what is installed, not from what one Area switched on.
 */
export const PHI_EXAMPLE_RUNTIME_MODULE_DEFINITION = {
  moduleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
  kind: "module",
  eligibleAreas: ["public"],
  serverBinding: PHI_CORE_SERVER_BINDING,
  title: "Example Site",
  description: "The Public landing, contact and terms pages a phis installation starts with, plus one Theme.",
  category: "content",
  iconFamily: "dashboard",
} satisfies PhiRuntimeModuleDefinition;
