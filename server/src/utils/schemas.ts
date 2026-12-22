import { z } from "zod";

export const objectId = z.string().regex(/^[a-f\d]{24}$/i, "Invalid id");
export const text = z.string().trim().min(2).max(100);
export const email = z.string().trim().toLowerCase().pipe(z.email());
export const phone = z
  .string()
  .trim()
  .regex(/^\+?[\d\s-]{7,20}$/, "Invalid phone number");

export const listQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().max(100).optional(),
  from: z.iso.date().optional(),
  to: z.iso.date().optional(),
});
