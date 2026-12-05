import { Anton, Archivo, DM_Mono, Geist, Geist_Mono } from "next/font/google";

/** Body and interface text. */
export const sans = Geist({ variable: "--font-geist", subsets: ["latin"] });

/** Labels, prices and the small uppercase kickers. */
export const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

/** The tall poster headlines and flavor names. */
export const display = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400" });

/** The wordmark and the older brand board type, with its width axis. */
export const brand = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });

/** Numbers on the can label and the brand board. */
export const labelMono = DM_Mono({ variable: "--font-dm-mono", subsets: ["latin"], weight: ["400", "500"] });
