import { z } from "zod";

// Reusable email validation schema (same as auth)
const email = z.string().trim().regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/).toLowerCase();

export const updateUserSchema = z.object({
  name: z.string().trim().min(1),
  email,
});

// For partial updates (PUT / PATCH)
export const partialUpdateSchema = z.object({
  id: z.number().int().positive().optional(),
  name: z.string().trim().min(1).optional(),
  email: email.optional(),
});
