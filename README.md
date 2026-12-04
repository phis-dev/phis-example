# @phis/example

The example Site package: the front door a phis installation starts with, and one Theme.

It is an ordinary Module. Nothing in `@phis/ui` names it, nothing gives its route precedence, and a
vendor package declaring a landing is treated exactly the same way. What it ships:

- `/` -- a landing, offered for the Public root slot (`landingPage: true`). It stands at the front door
  when it is the only applicant or the one the Site picked in the Builder's Shells workspace. Its Home
  entry is placed in the Public header before the terms, the anchor Core exports there.
- the "Example" Theme: a palette (`themes`), a ground with a picture per mode and a Set (`themeBlocks`).

The contact page and the terms are Core's and need no package. The landing copy is inline Markdown: a
Module cannot place files into the Site's `public/` directory, and the Markdown Widget persists inline
copy through its content binding the moment a Site takes the page over.

## Verifying

```sh
pnpm typecheck
pnpm verify
pnpm build
```

## Installing it into a Site

```sh
phis module add --site <key> --package @phis/example --spec workspace:*
```

Then enable the Module for the Public Area in the Builder. Installing never enables.

## License

Apache-2.0. See [LICENSE](./LICENSE) and [NOTICE](./NOTICE). The fonts keep their own licenses, in
[src/fonts/licenses](./src/fonts/licenses).
