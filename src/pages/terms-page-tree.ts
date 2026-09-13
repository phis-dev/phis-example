import { PhiCmsPageType } from "@phis/ui/constants";
import type { PhiCmsPageNode, PhiResolvedCmsPageTree } from "@phis/ui/types";

import { PHI_EXAMPLE_TERMS_MARKDOWN } from "../content/terms";
import { PHI_EXAMPLE_TERMS_ROUTE_PRESET_KEY } from "../ids";
import { buildPhiExampleMarkdownPageTree } from "./markdown-page-tree";

export function buildPhiExampleTermsPageTree({ page }: { page: PhiCmsPageNode }): PhiResolvedCmsPageTree {
  return buildPhiExampleMarkdownPageTree({
    page,
    presetKey: PHI_EXAMPLE_TERMS_ROUTE_PRESET_KEY,
    regionId: -931,
    pageType: PhiCmsPageType.Standard,
    label: "example terms and conditions page",
    markdown: PHI_EXAMPLE_TERMS_MARKDOWN,
  });
}
