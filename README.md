# @phis/example

The example Site package: the Public pages a phis installation starts with, and one Theme.

It is an ordinary Module. Nothing in `@phis/ui` names it, nothing gives its routes precedence, and a
vendor package declaring the same addresses is treated exactly the same way. What it ships:

- `/` -- a landing, offered for the Public root slot (`landingPage: true`). It stands at the front door
  when it is the only applicant or the one the Site picked in the Builder's Shells workspace.
- `/contact` -- a description beside the Core `contact` Preset Form. The Form and its handler stay with
  the Public base Module; this page only places the generic Form Widget.
- `/terms-and-conditions` -- placeholder terms, inline Markdown.
- navigation entries for the three pages in the Public header, sidebar, footer and quick links.
- the "Example" Theme: a palette (`themes`), a ground with a picture per mode and a Set (`themeBlocks`).

The Markdown is inline rather than fetched from the Site's `public/` directory: a Module cannot place a
file there, and the Markdown Widget persists inline copy through its content binding the moment a Site
takes a page over.

## Verifying

```sh
pnpm typecheck
pnpm build
```

## Installing it into a Site

```sh
phis module add --site <key> --package @phis/example --spec workspace:*
```

Then enable the Module for the Public Area in the Builder. Installing never enables.
