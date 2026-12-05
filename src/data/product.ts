import { MEDIA } from "@/data/media";
import type { FlavorId } from "@/types/flavor.types";

/** Three ways to drink a can. "{name}" becomes the flavor name. */
export const SERVES = [
  {
    title: "Over ice",
    text: "Fill a tall glass with ice and pour {name} slowly over the top. That is the whole recipe.",
    img: MEDIA.icedGlassWindow,
    alt: "Iced coffee in a glass on a sunny table",
    time: "30 seconds",
  },
  {
    title: "With a splash of milk",
    text: "Leave a little room at the top and finish with your favorite milk. Watch it swirl.",
    img: MEDIA.icedMilkPour,
    alt: "Milk being poured into iced coffee",
    time: "1 minute",
  },
  {
    title: "Shaken with foam",
    text: "Shake {name} with ice in a jar for ten seconds, then pour. Silky foam, no machine.",
    img: MEDIA.icedCreamPour,
    alt: "Cream being poured into an iced coffee",
    time: "1 minute",
  },
];

/** Sample reviews shown on every flavor page. */
export const PRODUCT_REVIEWS = [
  {
    title: "Smoothest canned coffee I have tried",
    text: "I have tried most of the cold brew cans out there. {name} is the only one that does not taste metallic or burnt. Ordering the 24-pack next.",
    name: "Taylor R.",
    meta: "Fridge Club member",
    date: "Nov 18, 2026",
    score: 5,
  },
  {
    title: "My new morning routine",
    text: "Grab a can, walk the dog, done. Tastes like it came from a good café, and the caffeine hits without the jitters.",
    name: "Morgan S.",
    meta: "Chicago, IL",
    date: "Nov 2, 2026",
    score: 5,
  },
  {
    title: "Great, wish the cans were bigger",
    text: "Love the taste and that the label is so short. I would happily buy a 16 oz version. Shipping was fast.",
    name: "Sam P.",
    meta: "Austin, TX",
    date: "Oct 21, 2026",
    score: 4,
  },
];

/** Share of reviews at each star level, in percent. */
export const RATING_BARS = [
  { n: 5, w: 82 },
  { n: 4, w: 12 },
  { n: 3, w: 4 },
  { n: 2, w: 1 },
  { n: 1, w: 1 },
];

/** Three flavors to suggest under each one. */
export const PAIR: Record<FlavorId, FlavorId[]> = {
  black: ["double", "half", "oat"],
  oat: ["vanilla", "cacao", "black"],
  vanilla: ["oat", "cacao", "half"],
  cacao: ["vanilla", "oat", "double"],
  half: ["black", "oat", "vanilla"],
  double: ["black", "cacao", "half"],
};
