# Repository Guidelines (@phis/example)

- The reference Module package (`phis-ui/THIRD_PARTY_MODULES.md`): it follows every rule there, so a
  change here is a change to what every Module copies.
- Depend only on public `@phis/ui` exports; never import package internals.
- Use `pnpm`, as the `phis` user.

## Before the first Widget or Page

Read `phis-ui/THIRD_PARTY_MODULES.md` from the top -- above all "Before you start: a staff page is
composed, not drawn" -- and `phis-ui/TABLES.md`, `phis-ui/FORMS.md` and `phis-ui/SIGNALS.md` before you
build a Widget or a Page preset. In short:

- A page in a staff Area (Admin, Accounting, Internal, Editor, Builder) and every list in the App Area is a preset
  tree of Core Widgets: a `table` Widget on this package's data provider per list, create as a toolbar
  action and edit/delete as row actions answered by this package's Controller, forms as Form Widgets in a
  dialog. No Widget of this package draws tables, button rows or dialogs itself, and no `page-title`
  Widget stands on a staff page. Reference: the Admin Users page in phis-ui
  (`plugins/runtime-modules/user-management/trees/phi-default-admin-users-page-tree.ts`).
- An icon is a name from `PHI_ANTD_ICON_NAMES` (`plus`, `edit`, `delete`), with or without `antd:`, or a
  `module:` icon this package registers. No aliases; an unknown name draws nothing.
- What a Core Widget cannot do yet is a finding for `@phis/ui`, put to the operator -- not a reason to
  build it here.
