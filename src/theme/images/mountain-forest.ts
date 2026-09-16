/**
 * The picture the "Mountain Forest" ground paints: a green alpine valley, spruce forest and pastures under a summer sky.
 *
 * A 1600x1000 JPEG at quality 80, cropped to 16:10 from the original photograph and otherwise left alone: a
 * ground is looked at through glass, but it is looked at, and compression that shows is the first thing seen.
 * The file beside this module, named through `new URL(..., import.meta.url)`: the Site build serves it as
 * `/_next/static/media/<name>.<hash>.jpg`, so a page fetches the picture only where the ground is shown.
 * Saving a Theme that resolves to this ground uploads it into the Site's own Media library, and from then
 * on the Site owns it.
 */
export const PHI_EXAMPLE_MOUNTAIN_FOREST_IMAGE = new URL("./mountain-forest.jpg", import.meta.url).href;
