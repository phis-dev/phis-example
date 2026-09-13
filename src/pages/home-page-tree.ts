import { PhiCmsPageType } from "@phis/ui/constants";
import type { PhiCmsPageNode, PhiResolvedCmsPageTree } from "@phis/ui/types";

import { PHI_EXAMPLE_WELCOME_MARKDOWN } from "../content/welcome";
import { PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY } from "../ids";
import { buildPhiExampleMarkdownPageTree } from "./markdown-page-tree";

/**
 * The Public front door this package offers.
 *
 * An Area root is drawn without the Shell around it, and that is the whole point of a landing page:
 * the fonts and the root CSS arrive, nothing of the Area chrome does, and the first paint is not
 * waiting on a header the visitor may never use. So this tree is its Content Region and nothing else.
 */
export function buildPhiExampleHomePageTree({ page }: { page: PhiCmsPageNode }): PhiResolvedCmsPageTree {
  return buildPhiExampleMarkdownPageTree({
    page,
    presetKey: PHI_EXAMPLE_HOME_ROUTE_PRESET_KEY,
    regionId: -930,
    pageType: PhiCmsPageType.Landing,
    label: "example home page",
    markdown: PHI_EXAMPLE_WELCOME_MARKDOWN,
  });
}
