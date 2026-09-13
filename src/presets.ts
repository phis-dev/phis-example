import type { PhiCmsRoutePresetDescriptor } from "@phis/ui/types";

import {
  PHI_EXAMPLE_HOME_NAV_ITEM_KEY,
  PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY,
  PHI_EXAMPLE_RUNTIME_MODULE_ID,
} from "./ids";

/**
 * One Public page: a landing offered for the Area root slot.
 *
 * `/` is a slot rather than an address, so this competes with nobody -- it stands at the front door
 * when it is the only applicant or the one the Site picked in /shells, and is simply not routed
 * otherwise. The Home entry travels with the route and is placed before the terms, the one anchor the
 * Public header exports; moving it in the Builder later changes presentation only, never the path.
 */
export const PHI_EXAMPLE_RUNTIME_MODULE_ROUTES = [
  {
    ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
    presetKey: PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY,
    presetVersion: 1,
    area: "public",
    title: "Home",
    path: "/",
    landingPage: true,
    navigation: [{
      navKey: "public:header",
      parentItemKey: null,
      before: "@phis/ui/modules/public/nav/terms",
      item: {
        itemKey: PHI_EXAMPLE_HOME_NAV_ITEM_KEY,
        label: { defaultMessage: "Home" },
        icon: "antd:home",
        routePresetKey: PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY,
      },
    }],
    loadTree: ({ page }) => import("./pages/home-page-tree")
      .then((module) => module.buildPhiExampleHomePageTree({ page })),
  },
] satisfies readonly PhiCmsRoutePresetDescriptor[];
