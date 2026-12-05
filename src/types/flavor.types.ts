export type FlavorId = "black" | "oat" | "vanilla" | "cacao" | "half" | "double";

export type TempoName = "Andante" | "Allegro" | "Presto";

/** Nutrition per 12 oz can, as printed on the label. */
export interface Nutrition {
  cal: number;
  fat: string;
  sodium: string;
  carb: string;
  sugar: string;
  added: string;
  protein: string;
}

export interface Flavor {
  id: FlavorId;
  name: string;
  /** One line under the name, like "Straight cold brew". */
  line: string;
  tempo: TempoName;
  /** Caffeine per can, in mg. */
  mg: number;
  cal: number;
  notes: string[];
  short: string;
  /** What the nutrition heading adds after "Water. Coffee.". */
  extra: string;
  inside: string;
  rating: number;
  reviews: number;
  nut: Nutrition;
  /** The colour of the can's splash shot: edge colour, glow and text colour. */
  sbg: string;
  sgl: string;
  ink: string;
  /** Where the floor line and the gap in the splash sit, as fractions of the photo. */
  fl: number;
  gx: number;
  /** Old solid stage colour, kept for small swatches in the cart. */
  stage: string;
  img: { cut: string; studio: string; color: string; four: string; splash: string; label: string };
}

export interface Pack {
  id: 4 | 12 | 24;
  label: string;
  price: number;
  best?: boolean;
}

export interface Tempo {
  id: TempoName;
  it: string;
  mg: string;
  range: string;
  for: string;
  img: string;
  alt: string;
  /** How fast the little wave runs on the photo. */
  dur: string;
  bpm: string;
}
