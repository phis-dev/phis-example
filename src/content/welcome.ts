/**
 * The landing copy, carried in the package.
 *
 * Inline rather than fetched: a Module cannot place a file into the Site's `public/` directory, and a
 * landing that depends on one being there answers "fetch failed" on a Site that never got it. The
 * Markdown Widget persists inline copy through its content binding the moment a Site takes the Page
 * over, so from then on the Site owns the words and this text is only the starting point.
 */
export const PHI_EXAMPLE_WELCOME_MARKDOWN = `# Welcome to your phis Site

This landing page is shipped by the \`@phis/example\` Module. It stands at the Area root until the
Site authors a landing of its own or chooses another applicant in the Builder.

## What this package brings

- this landing page, offered for the Public root slot, with its Home entry in the header;
- a collection of Themes -- each a palette, a ground and a Set -- selectable in the Builder Theme workspace.

The contact page and the terms are part of every phis Site and need no package.

## Next steps

- Open the Builder and take this page over to make it yours.
- Switch the Module off once your own Site package is in place; the landing goes with it.
`;
