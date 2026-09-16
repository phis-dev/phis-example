import type { PhiThemeFontsBlock, PhiThemeGroundBlock, PhiThemePresetPlugin, PhiThemeSetBlock } from "@phis/ui/theme";

import { readPhiExampleThemeMeta, type PhiExampleThemeKey } from "./catalog";

/**
 * A Theme of this package, stated as the decisions that differ between one and the next.
 *
 * Every Theme here is the same construction: a palette with one brand colour and a text and page base
 * per mode; a picture behind the Page, the same one in both modes, with a wash over it where the
 * picture is too loud or too dark for one of them; a frosted frame tinted in the page colour of the
 * mode; and a pair of typefaces, one for text and one for headings. Writing that out per Theme is a
 * hundred lines of which seven are decisions. This states the seven and derives the rest, and it is
 * also what keeps the metadata a descriptor announces and the block behind it from drifting apart --
 * both are read from the one catalog entry.
 */

/**
 * A wash over the picture: a flat colour, or a fade for a picture whose sky and ground want different
 * amounts of it. `opacity` is what the whole wash is painted at, on top of any alpha the colours carry.
 */
export type PhiExampleWash =
  | { color: string; opacity: number }
  | {
      fade: {
        direction: "to bottom" | "to top" | "to right" | "to left";
        stops: readonly { color: string; percent: number }[];
      };
      opacity?: number;
    };

export type PhiExampleThemeSpec = {
  palette: {
    seed: {
      colorPrimary: string;
      colorInfo: string;
      colorSuccess: string;
      colorWarning: string;
      colorError: string;
      colorLink: string;
    };
    light: { text: string; bg: string };
    dark: { text: string; bg: string };
  };
  ground: {
    /** One data URL per mode. A photograph is the same in both; a drawing is redrawn for the dark one. */
    picture: { light: string; dark: string };
    wash?: { light?: PhiExampleWash; dark?: PhiExampleWash };
    /**
     * The Chrome: frosted (`glass`) or barely clouded (`haze`), tinted in the mode's page colour at this
     * opacity. Two thirds lets the picture through; nine tenths reads as a nearly solid bar.
     */
    frame: { effect: "glass" | "haze"; opacity: number };
  };
  /**
   * Family names, as `fonts.ts` declares them. Body and display are the pair every Theme decides;
   * the serif is the display face where that is one, the code face is Fira Mono unless said otherwise,
   * and accent stays open so that it falls back to body.
   */
  fonts: {
    body: string;
    display: string;
    serif?: string;
    mono?: string;
    accent?: string;
  };
};

export type PhiExampleTheme = {
  palette: PhiThemePresetPlugin;
  ground: PhiThemeGroundBlock;
  fonts: PhiThemeFontsBlock;
  set: PhiThemeSetBlock;
};

/** A drawing as a data URL. Encoded rather than base64 so the source stays readable next to it. */
export function phiExampleSvgDataUrl(svg: string) {
  return `data:image/svg+xml,${encodeURIComponent(svg.replace(/\s*\n\s*/g, ""))}`;
}

function tint(hex: string, opacity: number) {
  const value = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((offset) => Number.parseInt(value.slice(offset, offset + 2), 16));
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

function overlay(wash: PhiExampleWash | undefined) {
  if (!wash) return null;
  if ("color" in wash) {
    return { kind: "color" as const, opacity: wash.opacity, ink: { kind: "color" as const, color: wash.color } };
  }
  return {
    kind: "color" as const,
    opacity: wash.opacity ?? 1,
    ink: { kind: "gradient" as const, direction: wash.fade.direction, stops: wash.fade.stops },
  };
}

function layer(picture: string, wash: PhiExampleWash | undefined) {
  return {
    base: { kind: "image" as const, sourceKind: "url" as const, sourceUrl: picture, size: "cover", repeat: "no-repeat" },
    overlay: overlay(wash),
    effect: null,
    motion: { mode: "fixed" as const },
  };
}

function frame(bg: string, spec: PhiExampleThemeSpec["ground"]["frame"]) {
  return {
    base: { kind: "color" as const, color: tint(bg, spec.opacity) },
    overlay: null,
    effect: spec.effect,
    motion: null,
  };
}

function modeSeed(mode: { text: string; bg: string }) {
  return { seed: { colorTextBase: mode.text, colorBgBase: mode.bg } };
}

export function definePhiExampleTheme(key: PhiExampleThemeKey, spec: PhiExampleThemeSpec): PhiExampleTheme {
  const meta = readPhiExampleThemeMeta(key);
  const identity = (description: string) => ({ key, version: 1, title: meta.title, description });
  const { palette, ground, fonts } = spec;

  return {
    palette: {
      ...identity(meta.palette),
      palette: {
        seed: palette.seed,
        modes: { light: modeSeed(palette.light), dark: modeSeed(palette.dark) },
      },
    },
    ground: {
      ...identity(meta.ground),
      root: {
        background: {
          light: layer(ground.picture.light, ground.wash?.light),
          dark: layer(ground.picture.dark, ground.wash?.dark),
        },
        chrome: {
          light: frame(palette.light.bg, ground.frame),
          dark: frame(palette.dark.bg, ground.frame),
          shadow: { header: "soft", sider: "soft", footer: "soft" },
        },
      },
    },
    fonts: {
      ...identity(meta.fonts),
      fonts: {
        body: fonts.body,
        display: fonts.display,
        serif: fonts.serif ?? "Lora",
        mono: fonts.mono ?? "Fira Mono",
        ...(fonts.accent ? { accent: fonts.accent } : {}),
      },
    },
    set: { ...identity(meta.set), palette: key, style: "phis", ground: key, fonts: key },
  };
}
