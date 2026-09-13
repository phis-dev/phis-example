/**
 * The example Site package's identity.
 *
 * A runtime module id is `<npm package>/modules/<module key>`, so the package name is part of the id
 * and two packages cannot collide by accident. What this package holds is the front door a phis
 * installation starts with -- a landing offered for the Public root slot -- and one Theme; it is an
 * ordinary Module, replaceable like any other.
 */
export const PHI_EXAMPLE_RUNTIME_MODULE_ID = "@phis/example/modules/site" as const;

export const PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY = "example-home-page";

/** The one navigation entry this package injects: Home, in the Public header. */
export const PHI_EXAMPLE_HOME_NAV_ITEM_KEY = "@phis/example/nav/public/home";

export const PHI_EXAMPLE_THEME_KEY = "example";
export const PHI_EXAMPLE_THEME_PRESET_KEY = "example-theme-preset";
export const PHI_EXAMPLE_THEME_GROUND_PRESET_KEY = "example-theme-ground";
export const PHI_EXAMPLE_THEME_SET_PRESET_KEY = "example-theme-set";
