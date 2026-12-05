"use server";

import { attempt } from "@/lib/action";
import { getEnv } from "@/lib/env";
import { newsletterService } from "@/services/newsletter.services";
import type { ActionResult } from "@/types/api.types";
import type { NewsletterJoin } from "@/types/newsletter.types";
import { newsletterSchema } from "@/zod/newsletter.validation";

/** Joins the list and returns the first-box code. Without an API it hands out the concept code. */
export async function joinNewsletterAction(email: string): Promise<ActionResult<NewsletterJoin>> {
  const parsed = newsletterSchema.safeParse({ email });
  if (!parsed.success) return { success: false, message: parsed.error.issues[0].message };
  if (!getEnv().apiUrl) return { success: true, message: "You're in.", data: { email: parsed.data.email, code: "TEMPO25" } };
  return attempt(() => newsletterService.join(parsed.data), "You're in.");
}
