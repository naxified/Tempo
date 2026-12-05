import type { MetadataRoute } from "next";
import { FLAVOR_IDS } from "@/data/flavors";
import { flavorHref } from "@/lib/nav";
import { SITE_URL } from "@/lib/site";

const PAGES = ["", ...FLAVOR_IDS.map(flavorHref)];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((path) => ({ url: `${SITE_URL}${path}`, changeFrequency: "weekly" as const }));
}
