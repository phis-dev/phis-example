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

- a landing page, offered for the Public root slot;
- a contact page with the shared contact form;
- the terms and conditions;
- one Theme -- palette, ground and set -- selectable in the Builder Theme workspace.

## Next steps

- Open the Builder and take this page over to make it yours.
- Replace the terms with the ones that apply to your Site.
- Switch the Module off once your own Site package is in place; every route it holds goes with it.
`;
