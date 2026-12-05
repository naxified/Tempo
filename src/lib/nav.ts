import type { FlavorId } from "@/types/flavor.types";

/** The page for one flavor. */
export function flavorHref(id: FlavorId): string {
  return `/cold-brew/${id}`;
}

/** Links in the header nav after Home and Shop. */
export const NAV = [
  { label: "Find your tempo", href: "/#tempo" },
  { label: "The method", href: "/#made" },
  { label: "Fridge Club", href: "/#club" },
] as const;

/** Links in the phone menu. */
export const MENU = [
  { label: "Home", href: "/" },
  { label: "Shop", href: flavorHref("black") },
  { label: "Find your tempo", href: "/#tempo" },
  { label: "Fridge Club", href: "/#club" },
  { label: "How it's made", href: "/#made" },
  { label: "Track an order", href: "/orders" },
] as const;
