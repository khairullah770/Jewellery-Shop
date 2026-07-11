import { revalidatePath } from "next/cache";
import { connectToDatabase } from "@/lib/db";
import { deleteImages } from "@/lib/cloudinary";
import { slugify } from "@/lib/slug";
import { productSchema, type ProductFormValues } from "@/lib/validators";
import { ProductModel } from "@/models/Product";

async function ensureDatabase() {
  await connectToDatabase();
}

export async function getProducts() {
  await ensureDatabase();
  return ProductModel.find().sort({ createdAt: -1 }).lean();
}

export async function getProductById(id: string) {
  await ensureDatabase();
  return ProductModel.findById(id).orFail().lean().catch(async () => {
    return ProductModel.findOne({ slug: id }).lean();
  });
}

export async function createProduct(values: ProductFormValues) {
  await ensureDatabase();
  const payload = productSchema.parse(values);
  const product = await ProductModel.create({
    ...payload,
    slug: payload.slug || slugify(payload.name),
  });

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/products");
  return product;
}

export async function updateProduct(id: string, values: ProductFormValues) {
  await ensureDatabase();
  const payload = productSchema.parse(values);
  const current = (await ProductModel.findById(id)) ?? (await ProductModel.findOne({ slug: id }));

  if (!current) {
    throw new Error("Product not found");
  }

  await deleteImages(current.images);

  const product = await ProductModel.findOneAndUpdate(
    { _id: current._id },
    {
      ...payload,
      slug: payload.slug || slugify(payload.name),
    },
    { new: true },
  );

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/products");
  return product;
}

export async function deleteProduct(id: string) {
  await ensureDatabase();
  const product = (await ProductModel.findById(id)) ?? (await ProductModel.findOne({ slug: id }));

  if (product) {
    await deleteImages(product.images);
    await product.deleteOne();
  }

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/products");
}
