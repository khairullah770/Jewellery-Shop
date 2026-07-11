import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "Name is required"),
  slug: z.string().min(2, "Slug is required"),
  description: z.string().min(20, "Description is required"),
  price: z.coerce.number().positive("Price must be greater than zero"),
  category: z.string().min(2, "Category is required"),
  material: z.string().min(2, "Material is required"),
  images: z.array(z.string().url()).min(1, "Upload at least one image"),
  stock: z.coerce.number().int().min(0, "Stock cannot be negative"),
  featured: z.coerce.boolean().optional().default(false),
});

export const categorySchema = z.object({
  name: z.string().min(2, "Category name is required"),
  image: z.string().url("Category image must be a valid URL"),
});

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type ProductFormValues = z.infer<typeof productSchema>;
export type CategoryFormValues = z.infer<typeof categorySchema>;
