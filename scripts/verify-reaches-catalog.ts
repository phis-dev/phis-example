import assert from "node:assert/strict";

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
import {
  PHI_EXAMPLE_CONTACT_ROUTE_PRESET_KEY,
  PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY,
  PHI_EXAMPLE_RUNTIME_MODULE_ID,
  PHI_EXAMPLE_TERMS_ROUTE_PRESET_KEY,
  PHI_EXAMPLE_THEME_KEY,
} from "../src/ids";

/**
 * The whole chain, from this package to a validated Public catalog, a compiled route table, three
 * instantiated page trees and the site-wide Theme block catalog.
 *
 * Nothing in @phis/ui or in the Skeleton names this package. It reaches Public because its own
 * definition says so, the projection places it accordingly, and the catalog accepts it through the
 * same contract every first-party Module passes.
 */

const projection = collectPhiSiteModuleServerAreaContributions([...phiModuleServerContributions]);
assert.deepEqual(Object.keys(projection), ["public"], "the example Site package declares only Public");

const entries = createPhiPublicRuntimeModuleCatalog(projection);
const entry = entries.get(PHI_EXAMPLE_RUNTIME_MODULE_ID as PhiRuntimeModuleId);
assert.ok(entry, "the example Module must be in the Public catalog");
assert.equal(entry.definition.title, "Example Site");

const catalog = resolvePhiCmsDescriptorCatalog(entries);
const activeModuleIds = new Set<PhiRuntimeModuleId>([...entries.keys()]);
const table = compilePhiCmsActiveRouteTable({ catalog, area: "public", activeModuleIds });

// The landing is the single applicant and is adopted unasked; the other two answer under their names.
assert.equal(resolvePhiCmsRoutePreset(table, "/")?.descriptor.presetKey, PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY);
assert.equal(resolvePhiCmsRoutePreset(table, "/")?.descriptor.landingPage, true);
assert.equal(
  resolvePhiCmsRoutePreset(table, "/terms-and-conditions")?.descriptor.presetKey,
  PHI_EXAMPLE_TERMS_ROUTE_PRESET_KEY,
);
assert.equal(resolvePhiCmsRoutePreset(table, "/contact")?.descriptor.presetKey, PHI_EXAMPLE_CONTACT_ROUTE_PRESET_KEY);

// Navigation: Home, Terms, Contact lead the header in that order; every other surface lists what it should.
const surfaces = resolvePhiCmsActiveNavigationSurfaces({ catalog, area: "public", activeModuleIds });
const labelsOf = (navKey: string) =>
  surfaces.find((surface) => surface.navKey === navKey)?.items.map((item) => item.label.defaultMessage) ?? [];
assert.deepEqual(labelsOf("public:header").slice(0, 3), ["Home", "Terms and Conditions", "Contact"]);
assert.deepEqual(labelsOf("public:sidebar"), ["Home", "Terms and Conditions"]);
assert.deepEqual(labelsOf("public:footer"), ["Terms and Conditions", "Contact"]);
assert.deepEqual(labelsOf("public:quicklinks"), ["Home", "Terms and Conditions"]);

// The three trees build from a synthetic Page the way the server instantiates them.
const runtime = { area: "public" } as unknown as PhiBlockRuntime;
for (const path of ["/", "/terms-and-conditions", "/contact"]) {
  const binding = resolvePhiCmsRoutePreset(table, path);
  assert.ok(binding, `${path} must resolve`);
  const result = await instantiatePhiCmsRoutePreset({ binding, catalog, activeModuleIds, siteId: 1, path, runtime });
  const tree = "tree" in result ? (result as { tree: { contentWidgets: unknown[]; regions: unknown[] } }).tree : result as { contentWidgets: unknown[]; regions: unknown[] };
  assert.ok(tree.regions.length >= 1, `${path} has a Region`);
  assert.ok(tree.contentWidgets.length >= 1, `${path} has Widgets`);
}

// The Theme reaches the site-wide block catalog through the installed union, not through Public alone.
const blocks = await loadPhiThemeBlockCatalog(createPhiBuilderRuntimeModuleCatalog(projection));
assert.ok(blocks.palettes.some((palette) => palette.key === PHI_EXAMPLE_THEME_KEY), "palette is offered");
const ground = blocks.grounds.find((block) => block.key === PHI_EXAMPLE_THEME_KEY);
assert.ok(ground, "ground is offered");
assert.equal(ground.root.background?.light?.base.kind, "image");
assert.equal(ground.root.background?.dark?.base.kind, "image");
const set = blocks.sets.find((block) => block.key === PHI_EXAMPLE_THEME_KEY);
assert.ok(set, "set is offered");
assert.equal(set.palette, PHI_EXAMPLE_THEME_KEY);
assert.equal(set.ground, PHI_EXAMPLE_THEME_KEY);

console.log(
  `Example reaches the Public catalog: ${entries.size - 1} first-party Modules + 1, pages / (landing), `
  + `/terms-and-conditions, /contact; header ${labelsOf("public:header").join(" | ")}; `
  + `theme palette/ground/set "${PHI_EXAMPLE_THEME_KEY}" in the site-wide catalog.`,
);
