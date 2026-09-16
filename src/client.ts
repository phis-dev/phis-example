"use client";

import { definePhiModuleClientContributions } from "@phis/ui/module/client";

import { PHI_EXAMPLE_RUNTIME_MODULE_ID } from "./ids";

/**
 * The live Client contribution, at the fixed name the projection reads.
 *
 * The pages are drawn from first-party Widgets and the Theme is data, so there is no Render loader of
 * this package's own -- the entry exists because a Module has to be listed on both boundaries.
 */
export const phiModuleClientContributions = definePhiModuleClientContributions({
  modules: [{
    moduleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
    renderClients: [],
  }],
});
