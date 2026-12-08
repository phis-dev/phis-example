import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { createPhiPublicRuntimeModuleCatalog } from "../../phis-ui/plugins/runtime-modules/area-catalogs/public";
import { createPhiBuilderRuntimeModuleCatalog } from "../../phis-ui/plugins/runtime-modules/catalog";
import {
  compilePhiCmsActiveRouteTable,
  instantiatePhiCmsRoutePreset,
  resolvePhiCmsActiveNavigationSurfaces,
  resolvePhiCmsDescriptorCatalog,
  resolvePhiCmsRoutePreset,
} from "../../phis-ui/plugins/runtime-modules/descriptor-compiler";
import { loadPhiThemeBlockCatalog } from "../../phis-ui/plugins/runtime-modules/theme/block-catalog";
import { collectPhiSiteModuleServerAreaContributions } from "../../phis-ui/module-projection";
import type { PhiBlockRuntime } from "../../phis-ui/types/widget-runtime";
import type { PhiRuntimeModuleId } from "../../phis-ui/types/cms-module-descriptors";
import { phiModuleServerContributions } from "../src/server";
import { PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY, PHI_EXAMPLE_RUNTIME_MODULE_ID } from "../src/ids";
import { PHI_EXAMPLE_THEME_CATALOG } from "../src/theme/catalog";
import { PHI_EXAMPLE_FONT_FAMILIES } from "../src/fonts/families";
import { PHI_CORE_THEME_BLOCK_CATALOG } from "../../phis-ui/theme/phi-theme-composition";

/*
 * A ground's picture is the Module's own: drawn inline as a data URL, or a file beside the module that
 * names it through `new URL(..., import.meta.url)`. Outside a Next build that expression is a `file:`
 * URL, and the file has to be there -- a Site build would fail on the same missing file.
 */
function isShippedPicture(sourceUrl: string | undefined) {
  if (!sourceUrl) return false;
  if (sourceUrl.startsWith("data:image/")) return true;
  return sourceUrl.startsWith("file:") && existsSync(fileURLToPath(sourceUrl));
}

/**
 * The whole chain, from this package to a validated Public catalog, a compiled route table, three
 * instantiated page trees and the site-wide Theme block catalog.
 *
 * Nothing in @phis/ui or in the Skeleton names this package. It reaches Public because its own
 * definition says so, the projection places it accordingly, and the catalog accepts it through the
 * same contract every first-party Module passes.
 */

const projection = collectPhiSiteModuleServerAreaContributions({
  placements: [{ moduleId: PHI_EXAMPLE_RUNTIME_MODULE_ID as PhiRuntimeModuleId, eligibleAreas: ["public"] }],
  contributions: [...phiModuleServerContributions],
});
assert.deepEqual(Object.keys(projection), ["public"], "the example Site package declares only Public");

const entries = createPhiPublicRuntimeModuleCatalog(projection);
const entry = entries.get(PHI_EXAMPLE_RUNTIME_MODULE_ID as PhiRuntimeModuleId);
assert.ok(entry, "the example Module must be in the Public catalog");
assert.equal(entry.definition.title, "Example Site");

const catalog = resolvePhiCmsDescriptorCatalog(entries);
const activeModuleIds = new Set<PhiRuntimeModuleId>([...entries.keys()]);
const table = compilePhiCmsActiveRouteTable({ catalog, area: "public", activeModuleIds });

// The landing is the single applicant and is adopted unasked; terms and contact stay Core's.
assert.equal(resolvePhiCmsRoutePreset(table, "/")?.descriptor.presetKey, PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY);
assert.equal(resolvePhiCmsRoutePreset(table, "/")?.descriptor.landingPage, true);
assert.notEqual(resolvePhiCmsRoutePreset(table, "/terms-and-conditions")?.descriptor.ownerModuleId, PHI_EXAMPLE_RUNTIME_MODULE_ID);
assert.notEqual(resolvePhiCmsRoutePreset(table, "/contact")?.descriptor.ownerModuleId, PHI_EXAMPLE_RUNTIME_MODULE_ID);

// Navigation: Home leads the header, before the terms Core exports; the other surfaces are untouched.
const surfaces = resolvePhiCmsActiveNavigationSurfaces({ catalog, area: "public", activeModuleIds, routeTable: table });
const labelsOf = (navKey: string) =>
  surfaces.find((surface) => surface.navKey === navKey)?.items.map((item) => item.label.defaultMessage) ?? [];
assert.deepEqual(labelsOf("public:header").slice(0, 3), ["Home", "Terms & Conditions", "Contact"]);
assert.equal(surfaces.some((surface) => surface.navKey === "public:sidebar"), false, "Public has no sidebar surface");
assert.deepEqual(labelsOf("public:footer"), ["Terms & Conditions", "Contact"]);
assert.deepEqual(labelsOf("public:quicklinks"), ["Terms & Conditions"]);

// The landing tree builds from a synthetic Page the way the server instantiates it.
const runtime = { area: "public" } as unknown as PhiBlockRuntime;
for (const path of ["/"]) {
  const binding = resolvePhiCmsRoutePreset(table, path);
  assert.ok(binding, `${path} must resolve`);
  const result = await instantiatePhiCmsRoutePreset({ binding, catalog, activeModuleIds, siteId: 1, path, runtime });
  const tree = "tree" in result ? (result as { tree: { contentWidgets: unknown[]; regions: unknown[] } }).tree : result as { contentWidgets: unknown[]; regions: unknown[] };
  assert.ok(tree.regions.length >= 1, `${path} has a Region`);
  assert.ok(tree.contentWidgets.length >= 1, `${path} has Widgets`);
}

// Every Theme reaches the site-wide block catalog through the installed union, not through Public alone,
// as a palette, a ground with a picture in both modes, and a Set pointing at its own two blocks.
const blocks = await loadPhiThemeBlockCatalog(createPhiBuilderRuntimeModuleCatalog(projection));
for (const { key, title } of PHI_EXAMPLE_THEME_CATALOG) {
  const palette = blocks.palettes.find((block) => block.key === key);
  assert.ok(palette, `${key}: palette is offered`);
  assert.equal(palette.title, title);
  const ground = blocks.grounds.find((block) => block.key === key);
  assert.ok(ground, `${key}: ground is offered`);
  for (const mode of ["light", "dark"] as const) {
    const layer = ground.root.background?.[mode];
    assert.equal(layer?.base.kind, "image", `${key}: ${mode} ground is a picture`);
    assert.ok(layer.base.kind === "image" && isShippedPicture(layer.base.sourceUrl), `${key}: ${mode} picture ships with the package`);
  }
  const fonts = blocks.fonts.find((block) => block.key === key);
  assert.ok(fonts, `${key}: fonts block is offered`);
  for (const family of Object.values(fonts.fonts)) {
    assert.ok(
      PHI_EXAMPLE_FONT_FAMILIES.has(family) || PHI_CORE_THEME_BLOCK_CATALOG.fonts.some((block) => Object.values(block.fonts).includes(family)),
      `${key}: names "${family}", which neither this package nor the core declares`,
    );
  }
  const set = blocks.sets.find((block) => block.key === key);
  assert.ok(set, `${key}: set is offered`);
  assert.equal(set.palette, key);
  assert.equal(set.ground, key);
  assert.equal(set.fonts, key);
}

console.log(
  `Example reaches the Public catalog: ${entries.size - 1} first-party Modules + 1, page / (landing); `
  + `header ${labelsOf("public:header").join(" | ")}; `
  + `${PHI_EXAMPLE_THEME_CATALOG.length} Themes (palette/ground/fonts/set) in the site-wide catalog, `
  + `${PHI_EXAMPLE_FONT_FAMILIES.size} typefaces declared.`,
);
