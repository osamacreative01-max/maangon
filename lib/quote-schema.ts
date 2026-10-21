import { z } from "zod";

/**
 * Shared validation schema for the quote / contact forms and the
 * /api/quote route handler (zod v4).
 *
 * Honest-data rules:
 * - No prices anywhere — quantities are indicative only.
 * - `website` is a honeypot: bots fill it, humans never see it.
 */

export const quoteItemSchema = z.object({
  sku: z.string().min(1),
  productSlug: z.string().min(1),
  name: z.string().min(1),
  label: z.string().optional(),
  sizes: z.string().optional(),
  packaging: z.string().optional(),
  origin: z.string().optional(),
  image: z.string().optional(),
  qty: z.number().int().min(1).max(9999),
});

export const quoteRequestSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.email("Please enter a valid email"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+()\-\s.]{7,20}$/, "Please enter a valid phone number")
    .optional()
    .or(z.literal("")),
  message: z.string().trim().max(4000).optional().or(z.literal("")),
  items: z.array(quoteItemSchema).max(200).optional(),
});

export type QuoteRequest = z.infer<typeof quoteRequestSchema>;
export type QuoteItemInput = z.infer<typeof quoteItemSchema>;
