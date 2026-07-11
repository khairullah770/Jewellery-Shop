import { revalidatePath } from "next/cache";
import { connectToDatabase } from "@/lib/db";
import { categorySchema, type CategoryFormValues } from "@/lib/validators";
import { CategoryModel } from "@/models/Category";

async function ensureDatabase() {
  await connectToDatabase();
}

export async function getCategories() {
  await ensureDatabase();
  return CategoryModel.find().sort({ createdAt: -1 }).lean();
}

export async function createCategory(values: CategoryFormValues) {
  await ensureDatabase();
  const payload = categorySchema.parse(values);
  const category = await CategoryModel.create(payload);
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/categories");
  return category;
}

export async function updateCategory(id: string, values: CategoryFormValues) {
  await ensureDatabase();
  const payload = categorySchema.parse(values);
  const category = await CategoryModel.findOneAndUpdate(
    { $or: [{ _id: id }, { name: id }] },
    payload,
    { new: true },
  );
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/categories");
  return category;
}

export async function deleteCategory(id: string) {
  await ensureDatabase();
  await CategoryModel.deleteOne({ $or: [{ _id: id }, { name: id }] });
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/categories");
}
