import type { PhiCmsThemeBlockDescriptor, PhiCmsThemePresetDescriptor } from "@phis/ui/types";

import { PHI_EXAMPLE_RUNTIME_MODULE_ID } from "./ids";
import { PHI_EXAMPLE_THEME_CATALOG, type PhiExampleThemeKey } from "./theme/catalog";
import type { PhiExampleTheme } from "./theme/define";

/**
 * The Themes this package ships, announced as descriptors and loaded on demand.
 *
 * Each Theme is a palette, a ground, a fonts block and a Set under one key, so a Site can take the look
 * whole or follow one part of it. The palette travels through a Theme preset descriptor, the other
 * three through Theme block descriptors; all three read their words from the catalog entry, which is what the check
 * on instantiation then finds agreeing with the block behind the loader. Loading on demand is what
 * keeps eight photographs out of every bundle that merely knows the Module exists.
 */
const loaders: Record<PhiExampleThemeKey, () => Promise<PhiExampleTheme>> = {
  "mountain-forest": () => import("./theme/mountain-forest").then((module) => module.PHI_EXAMPLE_MOUNTAIN_FOREST_THEME),
  summit: () => import("./theme/summit").then((module) => module.PHI_EXAMPLE_SUMMIT_THEME),
  alpenglow: () => import("./theme/alpenglow").then((module) => module.PHI_EXAMPLE_ALPENGLOW_THEME),
  powder: () => import("./theme/powder").then((module) => module.PHI_EXAMPLE_POWDER_THEME),
  "cloud-sea": () => import("./theme/cloud-sea").then((module) => module.PHI_EXAMPLE_CLOUD_SEA_THEME),
  alpenrose: () => import("./theme/alpenrose").then((module) => module.PHI_EXAMPLE_ALPENROSE_THEME),
  salamander: () => import("./theme/salamander").then((module) => module.PHI_EXAMPLE_SALAMANDER_THEME),
  ember: () => import("./theme/ember").then((module) => module.PHI_EXAMPLE_EMBER_THEME),
  "sea-waves": () => import("./theme/sea-waves").then((module) => module.PHI_EXAMPLE_SEA_WAVES_THEME),
  dune: () => import("./theme/dune").then((module) => module.PHI_EXAMPLE_DUNE_THEME),
  aurora: () => import("./theme/aurora").then((module) => module.PHI_EXAMPLE_AURORA_THEME),
  graphite: () => import("./theme/graphite").then((module) => module.PHI_EXAMPLE_GRAPHITE_THEME),
  prism: () => import("./theme/prism").then((module) => module.PHI_EXAMPLE_PRISM_THEME),
};

export const PHI_EXAMPLE_RUNTIME_MODULE_THEMES: readonly PhiCmsThemePresetDescriptor[] =
  PHI_EXAMPLE_THEME_CATALOG.map((meta) => ({
    ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
    presetKey: `example-theme-${meta.key}-palette`,
    presetVersion: 1,
    themeKey: meta.key,
    title: meta.title,
    description: meta.palette,
    loadPreset: () => loaders[meta.key]().then((theme) => theme.palette),
  }));

export const PHI_EXAMPLE_RUNTIME_MODULE_THEME_BLOCKS: readonly PhiCmsThemeBlockDescriptor[] =
  PHI_EXAMPLE_THEME_CATALOG.flatMap((meta) => [
    {
      ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
      presetKey: `example-theme-${meta.key}-ground`,
      presetVersion: 1,
      blockKind: "ground" as const,
      blockKey: meta.key,
      title: meta.title,
      description: meta.ground,
      loadBlock: () => loaders[meta.key]().then((theme) => theme.ground),
    },
    {
      ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
      presetKey: `example-theme-${meta.key}-fonts`,
      presetVersion: 1,
      blockKind: "fonts" as const,
      blockKey: meta.key,
      title: meta.title,
      description: meta.fonts,
      loadBlock: () => loaders[meta.key]().then((theme) => theme.fonts),
    },
    {
      ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
      presetKey: `example-theme-${meta.key}-set`,
      presetVersion: 1,
      blockKind: "set" as const,
      blockKey: meta.key,
      title: meta.title,
      description: meta.set,
      loadBlock: () => loaders[meta.key]().then((theme) => theme.set),
    },
  ]);
