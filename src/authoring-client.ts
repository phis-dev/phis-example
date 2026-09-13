"use client";

import { definePhiModuleAuthoringContributions } from "@phis/ui/module/authoring-client";
import {
  createPhiAuthoringWidgetModule,
  createPhiRuntimeModuleAuthoringClient,
} from "@phis/ui/runtime/authoring-client";

import { PHI_EXAMPLE_RUNTIME_MODULE_ID } from "./ids";

/**
 * The Authoring contribution, at the fixed name the projection reads.
 *
 * Every active Module needs one, even when it owns no Widget to author: the Builder wraps each active
 * Module's Authoring Client around the canvas, so a missing loader is a hard failure rather than an
 * absence. This package draws its pages from first-party Widgets, so the Widget module is empty.
 */
const PhiExampleAuthoringWidgetModule = createPhiAuthoringWidgetModule([]);

export const PhiExampleRuntimeModuleAuthoringClient = createPhiRuntimeModuleAuthoringClient({
  moduleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
  WidgetModule: PhiExampleAuthoringWidgetModule,
});

export const phiModuleAuthoringContributions = definePhiModuleAuthoringContributions([{
  moduleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
  loadAuthoring: () => Promise.resolve(PhiExampleRuntimeModuleAuthoringClient),
}]);
