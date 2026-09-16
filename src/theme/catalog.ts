/**
 * The Themes this package ships, by name.
 *
 * What a descriptor announces and what the block behind it says must agree -- the catalog checks title
 * and key when it instantiates a block -- so the words are written here once and read from both sides:
 * `themes.ts` builds the descriptors from this list, and each Theme file builds its blocks from its entry.
 *
 * Four sentences per Theme because the workspace shows four things: the palette on the colour tab,
 * the ground on the ground tab, the typefaces on the fonts tab, and the Set where a look is chosen
 * whole.
 */
export type PhiExampleThemeMeta = {
  key: string;
  title: string;
  palette: string;
  ground: string;
  fonts: string;
  set: string;
};

export const PHI_EXAMPLE_THEME_CATALOG = [
  {
    key: "mountain-forest",
    title: "Mountain Forest",
    palette: "Pine green on a cool white base, with a sky-blue link colour.",
    ground: "A summer valley of spruce and pasture, darkened at night, under a frosted frame.",
    fonts: "Nunito Sans for text, Fraunces for headings.",
    set: "Pine green over a summer valley.",
  },
  {
    key: "summit",
    title: "Summit",
    palette: "Alpine blue on a paper-white base, with a sun-yellow warning.",
    ground: "A snow ridge above a winter panorama, its sky deepened at night, under a frosted frame.",
    fonts: "Inter for text, Montserrat for headings.",
    set: "Alpine blue over a snow ridge.",
  },
  {
    key: "alpenglow",
    title: "Alpenglow",
    palette: "Peach light on a cool base, with a dusk-blue link colour.",
    ground: "A snowed-in spruce wood at dusk, under a frosted frame.",
    fonts: "Source Sans for text, Playfair Display for headings.",
    set: "Peach light over a spruce wood at dusk.",
  },
  {
    key: "powder",
    title: "Powder",
    palette: "Sky blue on the whitest base, with slate accents.",
    ground: "A bright snowfield washed almost to paper, under a nearly solid frame.",
    fonts: "Work Sans for text, Josefin Sans for headings.",
    set: "Sky blue over a snowfield washed to paper.",
  },
  {
    key: "cloud-sea",
    title: "Cloud Sea",
    palette: "Slate blue on a silver-white base, with a sea-green success.",
    ground: "A glider above a sea of clouds, under a nearly solid frame.",
    fonts: "IBM Plex Sans for text, Cormorant Garamond for headings.",
    set: "Slate blue over a sea of clouds.",
  },
  {
    key: "alpenrose",
    title: "Alpenrose",
    palette: "Rose pink on a warm white base, with a fresh green success.",
    ground: "A mountainside in bloom, softened by day and dimmed at night, under a frosted frame.",
    fonts: "Lato for text, Crimson Pro for headings.",
    set: "Rose pink over a mountainside in bloom.",
  },
  {
    key: "salamander",
    title: "Salamander",
    palette: "Moss green on a pale green base, with a lake-blue link colour.",
    ground: "Wet meadow grass with a guest in it, under a frosted frame.",
    fonts: "Nunito for text, Quicksand for headings.",
    set: "Moss green over wet meadow grass.",
  },
  {
    key: "ember",
    title: "Ember",
    palette: "Ember orange on a warm white base, with cool slate accents.",
    ground: "Light trails in amber, washed to a warm glow by day and left burning at night.",
    fonts: "Rubik for text, Oswald for headings, JetBrains Mono for code.",
    set: "Ember orange over light trails.",
  },
  {
    key: "sea-waves",
    title: "Sea Waves",
    palette: "Teal on a sea-foam base, with a sand-yellow warning.",
    ground: "Layered waves drawn in teal, under a frosted frame.",
    fonts: "Karla for text, Raleway for headings.",
    set: "Teal over layered waves.",
  },
  {
    key: "dune",
    title: "Dune",
    palette: "Terracotta on a sand-white base, with an olive success.",
    ground: "Sweeping sand drawn in warm tones, under a frosted frame.",
    fonts: "Mulish for text, Marcellus for headings.",
    set: "Terracotta over sweeping sand.",
  },
  {
    key: "aurora",
    title: "Aurora",
    palette: "Violet on a lavender-white base, with an aurora-green success.",
    ground: "Ribbons of northern light drawn over a night sky, pastel by day, under a frosted frame.",
    fonts: "Manrope for text, Space Grotesk for headings, Space Mono for code.",
    set: "Violet over ribbons of northern light.",
  },
  {
    key: "graphite",
    title: "Graphite",
    palette: "Cobalt on a neutral grey base, with slate accents.",
    ground: "Fine ruled lines on graphite, under a nearly solid frame.",
    fonts: "Public Sans throughout, IBM Plex Mono for code and small print.",
    set: "Cobalt over fine ruled graphite.",
  },
  {
    key: "prism",
    title: "Prism",
    palette: "Indigo on a violet-tinted base, with coral and mint accents.",
    ground: "Soft colour fields behind the Page, under a frosted frame.",
    fonts: "DM Sans for text, DM Serif Display for headings.",
    set: "Indigo over soft colour fields.",
  },
] as const satisfies readonly PhiExampleThemeMeta[];

export type PhiExampleThemeKey = (typeof PHI_EXAMPLE_THEME_CATALOG)[number]["key"];

export function readPhiExampleThemeMeta(key: PhiExampleThemeKey): PhiExampleThemeMeta {
  const meta = PHI_EXAMPLE_THEME_CATALOG.find((entry) => entry.key === key);
  if (!meta) {
    throw new Error(`Theme "${key}" is not in the example catalog.`);
  }
  return meta;
}
