import type { Flavor, FlavorId, Pack } from "@/types/flavor.types";

/** The six cans. Tempo is a fictional brand; products, prices and nutrition are sample content for a design concept. */
const img = (id: FlavorId) => ({
  cut: `/images/cans/${id}.webp`,
  studio: `/images/studio/${id}.jpg`,
  color: `/images/color/${id}.jpg`,
  four: `/images/four/${id}.jpg`,
  splash: `/images/splash/${id}.jpg`,
  label: `/images/labels/${id}.jpg`,
});

export const FLAVORS: Flavor[] = [
  {
    id: "black",
    name: "Black",
    line: "Straight cold brew",
    tempo: "Allegro",
    mg: 150,
    cal: 5,
    notes: ["Dark chocolate", "Toasted almond", "Clean finish"],
    short:
      "Our flagship. Brazilian and Colombian arabica steeped in cold water for 18 hours, then filtered twice. Smooth, low in acid and naturally sweet.",
    extra: "Nothing else.",
    inside: "Cold brew coffee (filtered water, 100% arabica coffee).",
    rating: 4.9,
    reviews: 5210,
    nut: { cal: 5, fat: "0 g", sodium: "15 mg", carb: "1 g", sugar: "0 g", added: "0 g", protein: "0 g" },
    sbg: "#160701",
    sgl: "#E0893C",
    ink: "#FFFFFF",
    fl: 0.87,
    gx: 0.5,
    stage: "#D7FF3A",
    img: img("black"),
  },
  {
    id: "oat",
    name: "Oat Latte",
    line: "Cold brew with oat milk",
    tempo: "Allegro",
    mg: 140,
    cal: 70,
    notes: ["Malted milk", "Cocoa", "Toasted oat"],
    short: "Black cold brew shaken with creamy oat milk. Dairy-free, unsweetened and smooth enough to drink straight from the fridge.",
    extra: "Oat milk.",
    inside: "Cold brew coffee (filtered water, 100% arabica coffee), oat milk (water, oats, sunflower oil, sea salt).",
    rating: 4.8,
    reviews: 3870,
    nut: { cal: 70, fat: "2.5 g", sodium: "95 mg", carb: "11 g", sugar: "4 g", added: "0 g", protein: "1 g" },
    sbg: "#2448A6",
    sgl: "#7799F1",
    ink: "#FFFFFF",
    fl: 0.8,
    gx: 0.512,
    stage: "#A9C8FF",
    img: img("oat"),
  },
  {
    id: "vanilla",
    name: "Vanilla Oat",
    line: "Cold brew, oat milk and vanilla",
    tempo: "Allegro",
    mg: 140,
    cal: 90,
    notes: ["Vanilla bean", "Caramel", "Oat"],
    short: "Our oat latte with real Madagascar vanilla and just 6 g of cane sugar. Tastes like a café treat, drinks like a weekday.",
    extra: "Oat milk. Vanilla.",
    inside: "Cold brew coffee (filtered water, 100% arabica coffee), oat milk (water, oats, sunflower oil, sea salt), cane sugar, vanilla extract.",
    rating: 4.8,
    reviews: 2945,
    nut: { cal: 90, fat: "2.5 g", sodium: "95 mg", carb: "15 g", sugar: "8 g", added: "6 g", protein: "1 g" },
    sbg: "#B35701",
    sgl: "#FFD25E",
    ink: "#FFFFFF",
    fl: 0.85,
    gx: 0.5,
    stage: "#FFE45C",
    img: img("vanilla"),
  },
  {
    id: "cacao",
    name: "Cacao Oat",
    line: "Cold brew, oat milk and cacao",
    tempo: "Allegro",
    mg: 140,
    cal: 100,
    notes: ["Dark cocoa", "Brownie", "Sea salt"],
    short: "Cold brew and oat milk with real Ecuadorian cacao and a pinch of sea salt. Rich like a mocha, light enough for 3 p.m.",
    extra: "Oat milk. Cacao.",
    inside:
      "Cold brew coffee (filtered water, 100% arabica coffee), oat milk (water, oats, sunflower oil, sea salt), cane sugar, cacao powder, sea salt.",
    rating: 4.7,
    reviews: 2210,
    nut: { cal: 100, fat: "3 g", sodium: "110 mg", carb: "16 g", sugar: "9 g", added: "7 g", protein: "2 g" },
    sbg: "#8F1405",
    sgl: "#FC5C38",
    ink: "#FFFFFF",
    fl: 0.8,
    gx: 0.512,
    stage: "#E8432F",
    img: img("cacao"),
  },
  {
    id: "half",
    name: "Half Note",
    line: "Half-caf black cold brew",
    tempo: "Andante",
    mg: 75,
    cal: 5,
    notes: ["Milk chocolate", "Red apple", "Soft finish"],
    short: "All the flavor of Black with half the caffeine. Made for slow mornings, late afternoons and that second can you know you want.",
    extra: "Half the caffeine.",
    inside: "Cold brew coffee (filtered water, 100% arabica coffee, Swiss Water decaf arabica coffee).",
    rating: 4.8,
    reviews: 1460,
    nut: { cal: 5, fat: "0 g", sodium: "15 mg", carb: "1 g", sugar: "0 g", added: "0 g", protein: "0 g" },
    sbg: "#3C1C60",
    sgl: "#B990EC",
    ink: "#FFFFFF",
    fl: 0.85,
    gx: 0.502,
    stage: "#CDBBFF",
    img: img("half"),
  },
  {
    id: "double",
    name: "Double Black",
    line: "Double-strength cold brew",
    tempo: "Presto",
    mg: 300,
    cal: 10,
    notes: ["Dark cacao", "Molasses", "Long finish"],
    short: "Twice the coffee, steeped the same slow way. Bold, dark and smooth, for deadlines, long drives and early starts. Not for kids.",
    extra: "Twice the coffee.",
    inside: "Cold brew coffee (filtered water, 100% arabica coffee). Contains 300 mg caffeine per can.",
    rating: 4.8,
    reviews: 1985,
    nut: { cal: 10, fat: "0 g", sodium: "25 mg", carb: "2 g", sugar: "0 g", added: "0 g", protein: "1 g" },
    sbg: "#070602",
    sgl: "#C8F23A",
    ink: "#FFFFFF",
    fl: 0.86,
    gx: 0.505,
    stage: "#151515",
    img: img("double"),
  },
];

export const FLAVOR_BY_ID = Object.fromEntries(FLAVORS.map((f) => [f.id, f])) as Record<FlavorId, Flavor>;

export const FLAVOR_IDS = FLAVORS.map((f) => f.id);

export const PACKS: Pack[] = [
  { id: 4, label: "4 cans", price: 15 },
  { id: 12, label: "12 cans", price: 39, best: true },
  { id: 24, label: "24 cans", price: 72 },
];

/** Orders at or over this subtotal ship free. */
export const FREE_SHIP = 35;

/** Fridge Club members pay this share of the one-time price (20% off). */
export const CLUB = 0.8;

/** How often a Fridge Club box can arrive, in weeks. */
export const FREQS = [2, 4, 6] as const;

/** The big backdrop word on each flavor's poster. */
export const BIG_WORD: Record<FlavorId, string> = { black: "Black", oat: "Oat", vanilla: "Vanilla", cacao: "Cacao", half: "Half", double: "Double" };

export function isFlavorId(id: string): id is FlavorId {
  return id in FLAVOR_BY_ID;
}
