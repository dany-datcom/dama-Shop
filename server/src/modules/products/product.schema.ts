
import { z } from "zod";

export const createProductSchema = z.object({
  categoryId: z.number().int().positive(),

  name: z.string().trim().min(2).max(150),
  nameEs: z.string().trim().min(2).max(150).nullable().optional(),

  slug: z
    .string()
    .trim()
    .min(2)
    .max(180)
    .regex(/^[a-z0-9-]+$/),

  description: z.string().trim().nullable().optional(),
  descriptionEs: z.string().trim().nullable().optional(),

  material: z.string().trim().max(100).nullable().optional(),

  rating: z.number().min(0).max(5).nullable().optional(),

  isFeatured: z.boolean().default(false),
});

export const updateProductSchema = createProductSchema
  .partial()
  .refine(
    (data) => Object.keys(data).length > 0,
    { message: "At least one field must be provided." }
  );

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
