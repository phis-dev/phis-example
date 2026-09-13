/**
 * The example Site package's identity.
 *
 * A runtime module id is `<npm package>/modules/<module key>`, so the package name is part of the id
 * and two packages cannot collide by accident. What this package holds is the Public surface a phis
 * installation starts with -- a landing, a contact page, terms, and one Theme -- and it is an
 * ordinary Module, replaceable like any other.
 */
export const PHI_EXAMPLE_RUNTIME_MODULE_ID = "@phis/example/modules/site" as const;

export const PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY = "example-home-page";
export const PHI_EXAMPLE_TERMS_ROUTE_PRESET_KEY = "example-terms-page";
export const PHI_EXAMPLE_CONTACT_ROUTE_PRESET_KEY = "example-contact-page";

/**
 * The navigation entries this package injects, one key per destination.
 *
 * A key is reused across the surfaces it appears in -- header, sidebar, footer, quick links -- because
 * injected item keys are unique per surface, not per package.
 */
export const PHI_EXAMPLE_NAV_ITEM_KEYS = {
  home: "@phis/example/nav/public/home",
  terms: "@phis/example/nav/public/terms",
  contact: "@phis/example/nav/public/contact",
} as const;

export const PHI_EXAMPLE_THEME_KEY = "example";
export const PHI_EXAMPLE_THEME_PRESET_KEY = "example-theme-preset";
export const PHI_EXAMPLE_THEME_GROUND_PRESET_KEY = "example-theme-ground";
export const PHI_EXAMPLE_THEME_SET_PRESET_KEY = "example-theme-set";
