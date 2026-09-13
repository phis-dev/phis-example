import type { PhiCmsThemeBlockDescriptor, PhiCmsThemePresetDescriptor } from "@phis/ui/types";

import {
  PHI_EXAMPLE_RUNTIME_MODULE_ID,
  PHI_EXAMPLE_THEME_GROUND_PRESET_KEY,
  PHI_EXAMPLE_THEME_KEY,
  PHI_EXAMPLE_THEME_PRESET_KEY,
  PHI_EXAMPLE_THEME_SET_PRESET_KEY,
} from "./ids";

/**
 * The Theme this package ships, announced as descriptors and loaded on demand.
 *
 * The palette travels through the Theme preset descriptor, the ground and the Set through Theme block
 * descriptors; the metadata here and the block behind each loader must agree, and the catalog checks
 * it on instantiation. Loading on demand is what keeps the ground's pictures out of every bundle that
 * merely knows the Module exists.
 */
export const PHI_EXAMPLE_RUNTIME_MODULE_THEMES = [{
  ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
  presetKey: PHI_EXAMPLE_THEME_PRESET_KEY,
  presetVersion: 1,
  themeKey: PHI_EXAMPLE_THEME_KEY,
  title: "Example",
  description: "Indigo brand colour on a violet-tinted base, with coral and mint accents.",
  loadPreset: () => import("./theme/palette").then((module) => module.PHI_EXAMPLE_THEME_PALETTE),
}] satisfies readonly PhiCmsThemePresetDescriptor[];

export const PHI_EXAMPLE_RUNTIME_MODULE_THEME_BLOCKS = [
  {
    ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
    presetKey: PHI_EXAMPLE_THEME_GROUND_PRESET_KEY,
    presetVersion: 1,
    blockKind: "ground",
    blockKey: PHI_EXAMPLE_THEME_KEY,
    title: "Example",
    description: "Soft colour fields behind the Page, under a frosted frame.",
    loadBlock: () => import("./theme/ground").then((module) => module.PHI_EXAMPLE_THEME_GROUND),
  },
  {
    ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
    presetKey: PHI_EXAMPLE_THEME_SET_PRESET_KEY,
    presetVersion: 1,
    blockKind: "set",
    blockKey: PHI_EXAMPLE_THEME_KEY,
    title: "Example",
    description: "Indigo colour over soft colour fields, in the house proportions.",
    loadBlock: () => import("./theme/set").then((module) => module.PHI_EXAMPLE_THEME_SET),
  },
] satisfies readonly PhiCmsThemeBlockDescriptor[];
