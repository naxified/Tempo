import { httpClient } from "@/lib/httpClient";
import type { NewsletterJoin } from "@/types/newsletter.types";
import type { NewsletterInput } from "@/zod/newsletter.validation";

export const newsletterService = {
  join: (body: NewsletterInput) => httpClient.post<NewsletterJoin>("/newsletter", body),
};
