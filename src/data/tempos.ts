import type { Tempo } from "@/types/flavor.types";

/** Caffeine levels, named like tempo markings in sheet music. */
export const TEMPOS: Tempo[] = [
  {
    id: "Andante",
    it: "at a walking pace",
    mg: "75 mg",
    range: "Half caf",
    for: "Slow mornings, late afternoons and second cans.",
    img: "/images/tempos/andante.jpg",
    alt: "A woman reading by a window with a drink",
    dur: "5.5s",
    bpm: "76 to 108 bpm",
  },
  {
    id: "Allegro",
    it: "lively and bright",
    mg: "140 to 150 mg",
    range: "Like a large coffee",
    for: "Commutes, desk days and everything in between.",
    img: "/images/tempos/allegro.jpg",
    alt: "A woman cycling through the city",
    dur: "2.6s",
    bpm: "120 to 156 bpm",
  },
  {
    id: "Presto",
    it: "very fast",
    mg: "300 mg",
    range: "Double strength",
    for: "Deadlines, long drives and training days.",
    img: "/images/tempos/presto.jpg",
    alt: "A sprinter pushing off on a red running track",
    dur: "1s",
    bpm: "168 to 200 bpm",
  },
];
