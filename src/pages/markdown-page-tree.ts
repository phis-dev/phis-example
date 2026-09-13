import {
  PHI_CMS_DEFAULT_SLOT_INDEX,
  PhiCmsPageType,
  PhiCmsRegionType,
  PhiCmsStatus,
} from "@phis/ui/constants";
import { buildPhiCmsLayoutNode, buildPhiCmsWidgetNode } from "@phis/ui/helpers";
import {
  createPhiPresetCmsInstanceIdMap,
  type PhiCmsPageNode,
  type PhiResolvedCmsPageTree,
} from "@phis/ui/types";

import { PHI_EXAMPLE_RUNTIME_MODULE_ID } from "../ids";

/**
 * One Content Region, one Content Layout, one Markdown Widget with inline copy.
 *
 * The landing and the terms share this shape and differ in page type and words. Preset instance ids
 * are derived from the owning Module and the preset key, so the two pages get distinct nodes from the
 * same builder without either naming an id itself.
 */
export function buildPhiExampleMarkdownPageTree({
  page,
  presetKey,
  regionId,
  pageType,
  label,
  markdown,
}: {
  page: PhiCmsPageNode;
  presetKey: string;
  /** Synthetic Region id; negative, unique among this package's presets. */
  regionId: number;
  pageType: (typeof PhiCmsPageType)[keyof typeof PhiCmsPageType];
  label: string;
  markdown: string;
}): PhiResolvedCmsPageTree {
  const layoutIds = createPhiPresetCmsInstanceIdMap({
    domain: "page",
    ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
    presetKey,
  }, ["layoutContent"]);
  const widgetIds = createPhiPresetCmsInstanceIdMap({
    domain: "page",
    ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
    presetKey,
  }, ["widgetMarkdown"]);

  return {
    page: { ...page, pageType, status: PhiCmsStatus.Published },
    overlays: [],
    regions: [{
      id: regionId,
      pageId: page.id,
      areaPresetId: null,
      regionType: PhiCmsRegionType.Content,
      rootLayoutNodeId: layoutIds.layoutContent,
      status: PhiCmsStatus.Published,
      flags: 0,
      visibilityMask: page.visibilityMask,
      sortOrder: 30,
      config: { maxSize: { width: 1120 }, margin: "0 auto" },
    }],
    layoutNodes: [buildPhiCmsLayoutNode({
      typeKey: "content",
      id: layoutIds.layoutContent,
      siteId: page.siteId,
      parentLayoutNodeId: null,
      slotIndex: PHI_CMS_DEFAULT_SLOT_INDEX,
      sortOrder: 0,
      status: PhiCmsStatus.Published,
      flags: 0,
      visibilityMask: page.visibilityMask,
      label: `${label} layout`,
      config: {},
    })],
    contentWidgets: [buildPhiCmsWidgetNode({
      typeKey: "markdown",
      id: widgetIds.widgetMarkdown,
      siteId: page.siteId,
      parentLayoutNodeId: layoutIds.layoutContent,
      slotIndex: PHI_CMS_DEFAULT_SLOT_INDEX,
      sortOrder: 0,
      status: PhiCmsStatus.Published,
      flags: 0,
      visibilityMask: page.visibilityMask,
      label: `${label} markdown`,
      config: { sourceMode: "inline", markdown, translate: true },
      contentId: null,
    })],
  };
}
