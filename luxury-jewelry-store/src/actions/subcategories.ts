import { revalidatePath } from "next/cache";
import { isValidObjectId } from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { slugify } from "@/lib/slug";
import { subcategorySchema, type SubcategoryFormValues } from "@/lib/validators";
import { SubcategoryModel } from "@/models/Subcategory";
import { getSubcategoriesData, type CatalogSubcategoryDocument } from "@/lib/catalog";

async function ensureDatabase() {
  await connectToDatabase();
}

export async function getSubcategories(): Promise<CatalogSubcategoryDocument[]> {
  if (!process.env.MONGODB_URI) {
    return (await getSubcategoriesData()).map((subcategory) => ({
      _id: subcategory.id ?? subcategory.slug ?? subcategory.name,
      name: subcategory.name,
      slug: subcategory.slug,
      categoryId: subcategory.categoryId ?? subcategory.categoryName ?? "",
      createdAt: subcategory.createdAt,
    }));
  }

  await ensureDatabase();
  return (await SubcategoryModel.find()
    .populate("categoryId", "name slug")
    .sort({ createdAt: -1 })
    .lean()) as unknown as CatalogSubcategoryDocument[];
}

export async function getSubcategoryById(id: string): Promise<CatalogSubcategoryDocument | null> {
  if (!process.env.MONGODB_URI) {
    const fallbackSubcategories = await getSubcategoriesData();
    return (
      fallbackSubcategories.find((subcategory) => subcategory.id === id || subcategory.slug === id || subcategory.name === id) ??
      null
    ) as CatalogSubcategoryDocument | null;
  }

  await ensureDatabase();
  const query = isValidObjectId(id) ? { _id: id } : { $or: [{ slug: id }, { name: id }] };
  return (await SubcategoryModel.findOne(query).populate("categoryId", "name slug").lean()) as CatalogSubcategoryDocument | null;
}

export async function createSubcategory(values: SubcategoryFormValues) {
  await ensureDatabase();
  const payload = subcategorySchema.parse(values);
  const subcategory = await SubcategoryModel.create({
    ...payload,
    slug: payload.slug || slugify(payload.name),
  });

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/subcategories");
  return subcategory;
}

export async function updateSubcategory(id: string, values: SubcategoryFormValues): Promise<CatalogSubcategoryDocument | null> {
  await ensureDatabase();
  const payload = subcategorySchema.parse(values);
  const query = isValidObjectId(id) ? { _id: id } : { $or: [{ slug: id }, { name: id }] };
  const subcategory = await SubcategoryModel.findOneAndUpdate(
    query,
    {
      ...payload,
      slug: payload.slug || slugify(payload.name),
    },
    { new: true },
  );

  if (!subcategory) {
    throw new Error("Subcategory not found");
  }

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/subcategories");
  return subcategory as CatalogSubcategoryDocument | null;
}

export async function deleteSubcategory(id: string) {
  await ensureDatabase();
  const query = isValidObjectId(id) ? { _id: id } : { $or: [{ slug: id }, { name: id }] };
  await SubcategoryModel.deleteOne(query);
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/subcategories");
}