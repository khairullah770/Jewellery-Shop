import { revalidatePath } from "next/cache";
import { isValidObjectId } from "mongoose";
import { connectToDatabase } from "@/lib/db";
import { deleteImages } from "@/lib/cloudinary";
import { slugify } from "@/lib/slug";
import { productSchema, type ProductFormValues } from "@/lib/validators";
import { ProductModel } from "@/models/Product";
import { getProductsData, type CatalogProductDocument } from "@/lib/catalog";

async function ensureDatabase() {
  await connectToDatabase();
}

export async function getProducts(): Promise<CatalogProductDocument[]> {
  if (!process.env.MONGODB_URI) {
    return (await getProductsData()).map((product) => ({
      _id: product.id ?? product.slug,
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: product.price,
      categoryId: product.categoryId ?? product.category,
      subcategoryId: product.subcategoryId ?? product.subcategory,
      material: product.material,
      images: product.images,
      stock: product.stock,
      featured: product.featured,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    }));
  }

  await ensureDatabase();
  return (await ProductModel.find()
    .populate("categoryId", "name slug")
    .populate("subcategoryId", "name slug")
    .sort({ createdAt: -1 })
    .lean()) as unknown as CatalogProductDocument[];
}

export async function getProductById(id: string): Promise<CatalogProductDocument | null> {
  if (!process.env.MONGODB_URI) {
    const fallbackProducts = await getProductsData();
    return (
      fallbackProducts.find((product) => product.id === id || product.slug === id) ?? null
    ) as CatalogProductDocument | null;
  }

  await ensureDatabase();
  const query = isValidObjectId(id) ? { _id: id } : { slug: id };
  return (await ProductModel.findOne(query)
    .populate("categoryId", "name slug")
    .populate("subcategoryId", "name slug")
    .lean()) as CatalogProductDocument | null;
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

export async function updateProduct(id: string, values: ProductFormValues): Promise<CatalogProductDocument | null> {
  await ensureDatabase();
  const payload = productSchema.parse(values);
  const current = isValidObjectId(id)
    ? await ProductModel.findById(id)
    : await ProductModel.findOne({ slug: id });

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
  return product as CatalogProductDocument | null;
}

export async function deleteProduct(id: string) {
  await ensureDatabase();
  const product = isValidObjectId(id)
    ? await ProductModel.findById(id)
    : await ProductModel.findOne({ slug: id });

  if (product) {
    await deleteImages(product.images);
    await product.deleteOne();
  }

  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/products");
}
