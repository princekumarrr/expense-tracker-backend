import { z } from "zod";

/* EXPENSE CREATION VALIDATION */
export const createExpenseSchema = z.object({
  title: z.string().min(1, "Title is required"),
  amount: z.number().positive("Amount must be greater than zero"),
  category: z.string().optional()
});

/* PAGINATION & FILTER VALIDATION */
export const paginationSchema = z.object({
  page: z.coerce.number().min(1).optional(),
  limit: z.coerce.number().min(1).max(50).optional(),
  category: z.string().optional()
});
