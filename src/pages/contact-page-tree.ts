import {
  PHI_CMS_DEFAULT_SLOT_INDEX,
  PHI_CMS_SPLIT_LAYOUT_SLOT_INDEX,
  PhiCmsPageType,
  PhiCmsRegionType,
  PhiCmsStatus,
} from "@phis/ui/constants";
import { buildPhiCmsLayoutNode, buildPhiCmsWidgetNode } from "@phis/ui/helpers";
import { PHI_PADDING } from "@phis/ui/theme";
import {
  createPhiFormId,
  createPhiPresetCmsInstanceIdMap,
  createPhiSignalAddress,
  PHI_SHARED_PACKAGE_NAME,
  type PhiCmsPageNode,
  type PhiResolvedCmsPageTree,
} from "@phis/ui/types";

import { PHI_EXAMPLE_CONTACT_ROUTE_PRESET_KEY, PHI_EXAMPLE_RUNTIME_MODULE_ID } from "../ids";

const CONTACT_REGION_IDS = { regionContent: -932 } as const;

/**
 * The Core `contact` Preset Form, named through the Form-id contract rather than imported from
 * `@phis/ui/forms`: that entrypoint carries the Form Controls and their stylesheets, which a preset
 * tree has no use for and a server graph should not pay for.
 */
const CONTACT_FORM_ID = createPhiFormId(PHI_SHARED_PACKAGE_NAME, "contact");

const CONTACT_LAYOUT_IDS = createPhiPresetCmsInstanceIdMap({
  domain: "page",
  ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
  presetKey: PHI_EXAMPLE_CONTACT_ROUTE_PRESET_KEY,
}, ["layoutContent", "layoutForm"]);

const CONTACT_WIDGET_IDS = createPhiPresetCmsInstanceIdMap({
  domain: "page",
  ownerModuleId: PHI_EXAMPLE_RUNTIME_MODULE_ID,
  presetKey: PHI_EXAMPLE_CONTACT_ROUTE_PRESET_KEY,
}, ["widgetDescription", "widgetContact", "widgetContactSubmit"]);

/**
 * A description beside the shared contact Form.
 *
 * The Form itself is the Core `contact` Preset Form, owned by the Public base Module together with its
 * handler Provider; this page only places the generic Form Widget with that `formId` and wires the
 * submit Button to it through declared signal routes. Nothing here spells out a transport, an address
 * or a handler.
 */
export function buildPhiExampleContactPageTree({ page }: { page: PhiCmsPageNode }): PhiResolvedCmsPageTree {
  const formAddress = createPhiSignalAddress("cms", CONTACT_WIDGET_IDS.widgetContact);

  return {
    page: { ...page, pageType: PhiCmsPageType.Standard, status: PhiCmsStatus.Published },
    overlays: [],
    regions: [{
      id: CONTACT_REGION_IDS.regionContent,
      pageId: page.id,
      areaPresetId: null,
      regionType: PhiCmsRegionType.Content,
      rootLayoutNodeId: CONTACT_LAYOUT_IDS.layoutContent,
      status: PhiCmsStatus.Published,
      flags: 0,
      visibilityMask: page.visibilityMask,
      sortOrder: 30,
      config: {},
    }],
    layoutNodes: [
      buildPhiCmsLayoutNode({
        creationPreset: { layoutKind: "split", preset: "panel" },
        typeKey: "split-card",
        id: CONTACT_LAYOUT_IDS.layoutContent,
        siteId: page.siteId,
        parentLayoutNodeId: null,
        slotIndex: PHI_CMS_DEFAULT_SLOT_INDEX,
        sortOrder: 0,
        status: PhiCmsStatus.Published,
        flags: 0,
        visibilityMask: page.visibilityMask,
        label: "example contact page",
        config: { maxWidth: 1120, gap: PHI_PADDING.lg },
      }),
      buildPhiCmsLayoutNode({
        creationPreset: { layoutKind: "form", preset: "panel" },
        typeKey: "form",
        id: CONTACT_LAYOUT_IDS.layoutForm,
        siteId: page.siteId,
        parentLayoutNodeId: CONTACT_LAYOUT_IDS.layoutContent,
        slotIndex: PHI_CMS_SPLIT_LAYOUT_SLOT_INDEX.Right,
        sortOrder: 0,
        status: PhiCmsStatus.Published,
        flags: 0,
        visibilityMask: page.visibilityMask,
        label: "example contact form layout",
        config: {},
      }),
    ],
    contentWidgets: [
      buildPhiCmsWidgetNode({
        typeKey: "description",
        id: CONTACT_WIDGET_IDS.widgetDescription,
        siteId: page.siteId,
        parentLayoutNodeId: CONTACT_LAYOUT_IDS.layoutContent,
        slotIndex: PHI_CMS_SPLIT_LAYOUT_SLOT_INDEX.Left,
        sortOrder: 0,
        status: PhiCmsStatus.Published,
        flags: 0,
        visibilityMask: page.visibilityMask,
        label: "example contact description",
        config: {
          eyebrow: "Contact",
          title: "Get in touch",
          description: "Send us your question, project request, or product inquiry and we will get back to you.",
          asideTitle: "How we can help",
          asideItems: [
            "General questions about products and services.",
            "Project requests and technical clarifications.",
            "Follow-up on existing customer inquiries.",
          ],
          footer: "Use the contact form to send your message directly to our team.",
        },
        contentId: null,
      }),
      buildPhiCmsWidgetNode({
        typeKey: "form",
        id: CONTACT_WIDGET_IDS.widgetContact,
        siteId: page.siteId,
        parentLayoutNodeId: CONTACT_LAYOUT_IDS.layoutForm,
        slotIndex: PHI_CMS_DEFAULT_SLOT_INDEX,
        sortOrder: 0,
        status: PhiCmsStatus.Published,
        flags: 0,
        visibilityMask: page.visibilityMask,
        label: "example contact form",
        config: {
          formId: CONTACT_FORM_ID,
          signalRoutes: {
            listens: [{
              routeKey: "example-contact-submit",
              capabilityId: "submit",
              scope: "page",
              channel: "submit",
              action: "activate",
              valueType: "none",
              receiver: formAddress,
            }],
          },
        },
        contentId: null,
      }),
      buildPhiCmsWidgetNode({
        typeKey: "button",
        id: CONTACT_WIDGET_IDS.widgetContactSubmit,
        siteId: page.siteId,
        parentLayoutNodeId: CONTACT_LAYOUT_IDS.layoutForm,
        slotIndex: PHI_CMS_DEFAULT_SLOT_INDEX,
        sortOrder: 1,
        status: PhiCmsStatus.Published,
        flags: 0,
        visibilityMask: page.visibilityMask,
        label: "example contact submit",
        config: {
          key: "submit",
          label: "Send message",
          buttonType: "primary",
          signalRoutes: {
            emits: [{
              routeKey: "example-contact-submit-button",
              capabilityId: "activate",
              scope: "page",
              channel: "submit",
              action: "activate",
              valueType: "none",
              receiver: formAddress,
            }],
          },
        },
        contentId: null,
      }),
    ],
  };
}
