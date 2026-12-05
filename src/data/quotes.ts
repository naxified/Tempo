import type { FlavorId } from "@/types/flavor.types";

export interface Quote {
  text: string;
  name: string;
  meta: string;
  can: FlavorId;
}

/** Sample reviews written for the design concept. */
export const QUOTES: Quote[] = [
  {
    text: "I stopped buying cold brew at the café. Black is smoother than anything I was paying six dollars for.",
    name: "Jordan M.",
    meta: "Denver, CO",
    can: "black",
  },
  {
    text: "Half Note is my 3 p.m. can. All the taste and I still sleep fine. The Fridge Club means I never run out.",
    name: "Aisha K.",
    meta: "Brooklyn, NY",
    can: "half",
  },
  {
    text: "Oat Latte tastes like an actual latte, not a sugar bomb. My whole team steals them from the office fridge.",
    name: "Chris D.",
    meta: "Portland, OR",
    can: "oat",
  },
  { text: "Double Black before a long drive is the move. Strong, but it never tastes burnt or sour.", name: "Marisol V.", meta: "Phoenix, AZ", can: "double" },
  { text: "Cacao Oat over ice with a pinch of salt is my weekend treat. Rich like a mocha, way lighter.", name: "Ben T.", meta: "Chicago, IL", can: "cacao" },
  {
    text: "Vanilla Oat tastes like the café version without the syrup headache. Six grams of sugar, that is it.",
    name: "Priya S.",
    meta: "Austin, TX",
    can: "vanilla",
  },
  {
    text: "The can looks great in the fridge and the coffee is even better. Black, straight from the can, every morning.",
    name: "Tom R.",
    meta: "Seattle, WA",
    can: "black",
  },
  { text: "Skipping a box when I travel takes one tap. Easiest subscription I have ever had.", name: "Lena W.", meta: "Boston, MA", can: "oat" },
];
