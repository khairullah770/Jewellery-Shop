import { revalidatePath } from "next/cache";
import { isValidObjectId } from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { slugify } from "@/lib/slug";
import { categorySchema, type CategoryFormValues } from "@/lib/validators";
import { CategoryModel } from "@/models/Category";
import { getCategoriesData, type CatalogCategoryDocument } from "@/lib/catalog";

async function ensureDatabase() {
  await connectToDatabase();
}

export async function getCategories(): Promise<CatalogCategoryDocument[]> {
  if (!process.env.MONGODB_URI) {
    return (await getCategoriesData()).map((category) => ({
      _id: category.id ?? category.slug ?? category.name,
      name: category.name,
      slug: category.slug,
      image: category.image,
      description: category.description,
      createdAt: category.createdAt,
    }));
  }

  await ensureDatabase();
  return (await CategoryModel.find().sort({ createdAt: -1 }).lean()) as unknown as CatalogCategoryDocument[];
}

export async function getCategoryById(id: string): Promise<CatalogCategoryDocument | null> {
  if (!process.env.MONGODB_URI) {
    const fallbackCategories = await getCategoriesData();
    return (
      fallbackCategories.find((category) => category.id === id || category.slug === id || category.name === id) ??
      null
    ) as CatalogCategoryDocument | null;
  }

  await ensureDatabase();
  const query = isValidObjectId(id) ? { _id: id } : { $or: [{ slug: id }, { name: id }] };
  return (await CategoryModel.findOne(query).lean()) as CatalogCategoryDocument | null;
}

export async function createCategory(values: CategoryFormValues) {
  await ensureDatabase();
  const payload = categorySchema.parse(values);
  const category = await CategoryModel.create({
    ...payload,
    slug: payload.slug || slugify(payload.name),
  });
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/categories");
  return category;
}

export async function updateCategory(id: string, values: CategoryFormValues): Promise<CatalogCategoryDocument | null> {
  await ensureDatabase();
  const payload = categorySchema.parse(values);
  const query = isValidObjectId(id) ? { _id: id } : { $or: [{ slug: id }, { name: id }] };
  const category = await CategoryModel.findOneAndUpdate(
    query,
    {
      ...payload,
      slug: payload.slug || slugify(payload.name),
    },
    { new: true },
  );
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/categories");
  return category as CatalogCategoryDocument | null;
}

export async function deleteCategory(id: string) {
  await ensureDatabase();
  const query = isValidObjectId(id) ? { _id: id } : { $or: [{ slug: id }, { name: id }] };
  await CategoryModel.deleteOne(query);
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/categories");
}
