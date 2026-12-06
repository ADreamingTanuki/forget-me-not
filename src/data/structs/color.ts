
// -- Exports -------------------------------------------------------

/** A colour role: the name a tag stores instead of a raw hex value. */
export type ColorId =
  | "bg"
  | "surface"
  | "text-main"
  | "text-muted"
  | "border"
  | "accent-1"
  | "accent-2"
  | "accent-3"
  | "accent-4"
  | "accent-5"
  | "accent-6";

export type HexColor = string & { readonly _brand: "HexColor" };

/** One complete theme: a hex value for every colour role. */
export type Palette = Record<ColorId, HexColor>;
