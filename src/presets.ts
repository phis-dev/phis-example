import type { PhiCmsRoutePresetDescriptor } from "@phis/ui/types";

import {
  PHI_EXAMPLE_CONTACT_ROUTE_PRESET_KEY,
  PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY,
  PHI_EXAMPLE_NAV_ITEM_KEYS,
  PHI_EXAMPLE_RUNTIME_MODULE_ID,
  PHI_EXAMPLE_TERMS_ROUTE_PRESET_KEY,
} from "./ids";

const label = (defaultMessage: string) => ({ defaultMessage });

/**
 * Three Public pages and the navigation entries that lead to them.
 *
 * `/` is a landing offered for the Area root slot: it competes with nobody, stands at the front door
 * when it is the only applicant or the one the Site picked in /shells, and is simply not routed
 * otherwise. `/terms-and-conditions` and `/contact` are applications for Public addresses; the Site
 * settles them when the Module is enabled, so nothing here may depend on the literal path.
 *
 * The navigation travels with the route rather than being registered somewhere: moving an item in the
 * Builder later changes presentation only, never the path. The Public surfaces export no base item, so
 * the entries anchor only on this package's own items or not at all -- unanchored entries land at the
 * end of their surface ordered by Module, preset key and item key, which is why the landing's preset
 * key sorts before the terms'.
 */
const HOME_ITEM = {
  itemKey: PHI_EXAMPLE_NAV_ITEM_KEYS.home,
  label: label("Home"),
  icon: "antd:home",
  routePresetKey: PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY,
} as const;

const TERMS_ITEM = {
  itemKey: PHI_EXAMPLE_NAV_ITEM_KEYS.terms,
  label: label("Terms and Conditions"),
  routePresetKey: PHI_EXAMPLE_TERMS_ROUTE_PRESET_KEY,
} as const;

const CONTACT_ITEM = {
  itemKey: PHI_EXAMPLE_NAV_ITEM_KEYS.contact,
  label: label("Contact"),
  icon: "antd:mail",
  routePresetKey: PHI_EXAMPLE_CONTACT_ROUTE_PRESET_KEY,
} as const;

export const PHI_EXAMPLE_RUNTIME_MODULE_ROUTES = [
  {
    ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
    presetKey: PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY,
    presetVersion: 1,
    area: "public",
    title: "Home",
    path: "/",
    landingPage: true,
    navigation: [
      { navKey: "public:header", parentItemKey: null, item: HOME_ITEM },
      { navKey: "public:sidebar", parentItemKey: null, item: HOME_ITEM },
      { navKey: "public:quicklinks", parentItemKey: null, item: HOME_ITEM },
    ],
    loadTree: ({ page }) => import("./pages/home-page-tree")
      .then((module) => module.buildPhiExampleHomePageTree({ page })),
  },
  {
    ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
    presetKey: PHI_EXAMPLE_TERMS_ROUTE_PRESET_KEY,
    presetVersion: 1,
    area: "public",
    title: "Terms and Conditions",
    path: "/terms-and-conditions",
    navigation: [
      { navKey: "public:header", parentItemKey: null, item: TERMS_ITEM },
      { navKey: "public:sidebar", parentItemKey: null, item: TERMS_ITEM },
      { navKey: "public:footer", parentItemKey: null, item: TERMS_ITEM },
      { navKey: "public:quicklinks", parentItemKey: null, item: TERMS_ITEM },
    ],
    loadTree: ({ page }) => import("./pages/terms-page-tree")
      .then((module) => module.buildPhiExampleTermsPageTree({ page })),
  },
  {
    ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
    presetKey: PHI_EXAMPLE_CONTACT_ROUTE_PRESET_KEY,
    presetVersion: 1,
    area: "public",
    title: "Contact",
    path: "/contact",
    navigation: [
      { navKey: "public:header", parentItemKey: null, after: PHI_EXAMPLE_NAV_ITEM_KEYS.terms, item: CONTACT_ITEM },
      { navKey: "public:footer", parentItemKey: null, after: PHI_EXAMPLE_NAV_ITEM_KEYS.terms, item: CONTACT_ITEM },
    ],
    loadTree: ({ page }) => import("./pages/contact-page-tree")
      .then((module) => module.buildPhiExampleContactPageTree({ page })),
  },
] satisfies readonly PhiCmsRoutePresetDescriptor[];
