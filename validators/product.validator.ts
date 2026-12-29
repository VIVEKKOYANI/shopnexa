
import { z } from "zod";

const imageSchema = z.object({
  url: z.string().trim().url(),
  alt: z.string().trim().min(1).max(200),
});

const variantSchema = z.object({
  name: z.string().trim().min(1).max(100),
  sku: z.string().trim().min(1).max(100),
  price: z.number().min(0),
  stock: z.number().int().min(0),
});

export const createProductSchema = z.object({
  name: z.string().trim().min(2).max(200),
  description: z.string().trim().min(10).max(5000),
  sku: z.string().trim().min(1).max(100),
  price: z.number().min(0),
  compareAtPrice: z.number().min(0).optional(),
  currency: z.string().length(3).default("USD"),
  category: z.string().min(1),
  images: z.array(imageSchema).min(1).max(10),
  brand: z.string().trim().max(100).optional(),
  stock: z.number().int().min(0),
  variants: z.array(variantSchema).optional(),
  tags: z.array(z.string().trim().min(1).max(50)).max(20).optional(),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
});

export const updateProductSchema = createProductSchema
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one field is required",
  });
