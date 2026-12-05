import { z } from "@/lib/zod";

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter a valid email, like name@example.com")),
});

export type NewsletterInput = z.infer<typeof newsletterSchema>;
