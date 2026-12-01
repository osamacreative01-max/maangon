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

/** Inquiry types from the client's brief (section 5.5), in its order. */
export const INQUIRY_TYPES = [
  "Brand Partnership",
  "Supplier Inquiry",
  "Wholesale Inquiry",
  "Product Inquiry",
  "General Business Inquiry",
] as const;

export const quoteRequestSchema = z.object({
  inquiryType: z.enum(INQUIRY_TYPES, "Please choose an inquiry type"),
  name: z.string().trim().min(2, "Please enter your full name"),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.email("Please enter a valid business email"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+()\-\s.]{7,20}$/, "Please enter a valid phone number")
    .optional()
    .or(z.literal("")),
  message: z.string().trim().min(10, "Please tell us a little more (10 characters or more)").max(4000),
  items: z.array(quoteItemSchema).max(200).optional(),
});

export type QuoteRequest = z.infer<typeof quoteRequestSchema>;
export type QuoteItemInput = z.infer<typeof quoteItemSchema>;
