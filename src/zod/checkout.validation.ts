import z from "@/lib/zod";
import { US_STATES } from "@/data/usStates";

const STATE_CODES = US_STATES.map(([code]) => code);

export const checkoutSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter a valid email, like name@example.com.")),
  fullName: z.string().trim().min(2, "Please add your full name.").max(80),
  address1: z.string().trim().min(3, "Please add a street address.").max(120),
  address2: z.string().trim().max(120).optional(),
  city: z.string().trim().min(2, "Please add your city.").max(60),
  state: z
    .string()
    .trim()
    .toUpperCase()
    .refine((s) => STATE_CODES.includes(s), "Please pick a state."),
  postalCode: z
    .string()
    .trim()
    .regex(/^\d{5}(-\d{4})?$/, "Use a US ZIP code, like 78701."),
  discountCode: z.string().trim().toUpperCase().max(24).optional(),
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const orderLookupSchema = z.object({
  number: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^TP-[A-Z0-9]{6}$/, "Order numbers look like TP-7KQ2X9."),
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter the email you ordered with.")),
});

export type OrderLookupInput = z.infer<typeof orderLookupSchema>;
