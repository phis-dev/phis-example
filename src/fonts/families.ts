/**
 * The typefaces this package carries, by name -- the half of the declaration that any tool may read.
 *
 * `../fonts.ts` turns each of these into a `next/font/local` call, which only a Next build may evaluate.
 * The names live here so that the verify script and the Theme files can check what they name without
 * touching that call, and so that the list of families and the list of declarations cannot drift: the
 * second is generated from the first.
 */
export const PHI_EXAMPLE_FONT_FAMILIES: ReadonlySet<string> = new Set([
  "Nunito Sans",
  "Fraunces",
  "Inter",
  "Montserrat",
  "Source Sans 3",
  "Playfair Display",
  "Work Sans",
  "Josefin Sans",
  "IBM Plex Sans",
  "Cormorant Garamond",
  "Lato",
  "Crimson Pro",
  "Nunito",
  "Quicksand",
  "Rubik",
  "Oswald",
  "JetBrains Mono",
  "Karla",
  "Raleway",
  "Mulish",
  "Marcellus",
  "Manrope",
  "Space Grotesk",
  "Space Mono",
  "Public Sans",
  "IBM Plex Mono",
  "DM Sans",
  "DM Serif Display",
  "DM Serif Text",
]);
