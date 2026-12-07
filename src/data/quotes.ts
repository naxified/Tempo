import type { FlavorId } from "@/types/flavor.types";

export interface Quote {
  text: string;
  name: string;
  meta: string;
  can: FlavorId;
  /** Stock portrait (Unsplash) standing in for the reviewer. */
  face: string;
}

/** A small square crop of an Unsplash portrait, centred on the face. */
const face = (id: string) => `https://images.unsplash.com/photo-${id}?w=96&h=96&fit=crop&crop=faces&auto=format&q=70`;

/** Sample reviews written for the design concept. */
export const QUOTES: Quote[] = [
  {
    text: "I stopped buying cold brew at the café. Black is smoother than anything I was paying six dollars for.",
    name: "Jordan M.",
    face: face("1507003211169-0a1dd7228f2d"),
    meta: "Denver, CO",
    can: "black",
  },
  {
    text: "Half Note is my 3 p.m. can. All the taste and I still sleep fine. The Fridge Club means I never run out.",
    name: "Aisha K.",
    face: face("1494790108377-be9c29b29330"),
    meta: "Brooklyn, NY",
    can: "half",
  },
  {
    text: "Oat Latte tastes like an actual latte, not a sugar bomb. My whole team steals them from the office fridge.",
    name: "Chris D.",
    face: face("1500648767791-00dcc994a43e"),
    meta: "Portland, OR",
    can: "oat",
  },
  {
    text: "Double Black before a long drive is the move. Strong, but it never tastes burnt or sour.",
    name: "Marisol V.",
    face: face("1438761681033-6461ffad8d80"),
    meta: "Phoenix, AZ",
    can: "double",
  },
  {
    text: "Cacao Oat over ice with a pinch of salt is my weekend treat. Rich like a mocha, way lighter.",
    name: "Ben T.",
    face: face("1506794778202-cad84cf45f1d"),
    meta: "Chicago, IL",
    can: "cacao",
  },
  {
    text: "Vanilla Oat tastes like the café version without the syrup headache. Six grams of sugar, that is it.",
    name: "Priya S.",
    face: face("1544005313-94ddf0286df2"),
    meta: "Austin, TX",
    can: "vanilla",
  },
  {
    text: "The can looks great in the fridge and the coffee is even better. Black, straight from the can, every morning.",
    name: "Tom R.",
    face: face("1472099645785-5658abf4ff4e"),
    meta: "Seattle, WA",
    can: "black",
  },
  {
    text: "Skipping a box when I travel takes one tap. Easiest subscription I have ever had.",
    name: "Lena W.",
    face: face("1534528741775-53994a69daeb"),
    meta: "Boston, MA",
    can: "oat",
  },
];
