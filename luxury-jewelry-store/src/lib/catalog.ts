import { connectToDatabase } from "@/lib/db";
import { categories as sampleCategories, products as sampleProducts } from "@/lib/data";
import { CategoryModel } from "@/models/Category";
import { ProductModel } from "@/models/Product";
import { SubcategoryModel } from "@/models/Subcategory";
import type { CategoryItem, ProductItem, SubcategoryItem } from "@/types";

export type CatalogReferenceDocument = {
  _id: string;
  name: string;
  slug?: string;
};

export type CatalogProductDocument = {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  stock: number;
  featured: boolean;
  createdAt?: string;
  updatedAt?: string;
  categoryId?: CatalogReferenceDocument | string;
  subcategoryId?: CatalogReferenceDocument | string;
  material?: string;
};

export type CatalogCategoryDocument = {
  _id: string;
  name: string;
  slug?: string;
  image: string;
  description?: string;
  createdAt?: string;
};

export type CatalogSubcategoryDocument = {
  _id: string;
  name: string;
  slug?: string;
  categoryId?: CatalogReferenceDocument | string;
  createdAt?: string;
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function fallbackCategories(): CategoryItem[] {
  return sampleCategories.map((category) => ({
    id: slugify(category.name),
    name: category.name,
    slug: slugify(category.name),
    image: category.image,
    description: category.description ?? category.name,
  }));
}

function fallbackSubcategories(): SubcategoryItem[] {
  const uniquePairs = new Map<string, SubcategoryItem>();

  for (const product of sampleProducts) {
    const key = `${product.category}::${product.subcategory ?? product.category}`;
    if (!uniquePairs.has(key)) {
      uniquePairs.set(key, {
        id: slugify(key),
        name: product.subcategory ?? product.category,
        slug: slugify(product.subcategory ?? product.category),
        categoryId: slugify(product.category),
        categoryName: product.category,
      });
    }
  }

  return Array.from(uniquePairs.values());
}

function fallbackProducts(): ProductItem[] {
  return sampleProducts.map((product) => ({
    id: slugify(product.slug),
    name: product.name,
    slug: product.slug,
    description: product.description,
    price: product.price,
    category: product.category,
    categoryId: slugify(product.category),
    subcategory: product.subcategory ?? product.category,
    subcategoryId: slugify(product.subcategory ?? product.category),
    material: product.material,
    images: product.images,
    stock: product.stock,
    featured: product.featured,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  }));
}

async function canUseDatabase() {
  try {
    await connectToDatabase();
    return true;
  } catch (error) {
    if (error instanceof Error && error.message.includes("MONGODB_URI is not configured")) {
      return false;
    }
    throw error;
  }
}

function mapCategory(document: CatalogCategoryDocument): CategoryItem {
  return {
    id: document._id,
    name: document.name,
    slug: document.slug ?? slugify(document.name),
    image: document.image,
    description: document.description ?? document.name,
    createdAt: document.createdAt,
  };
}

function mapSubcategory(document: CatalogSubcategoryDocument): SubcategoryItem {
  const category = document.categoryId;
  return {
    id: document._id,
    name: document.name,
    slug: document.slug ?? slugify(document.name),
    categoryId: typeof category === "string" ? category : category?._id,
    categoryName: typeof category === "string" ? undefined : category?.name,
    createdAt: document.createdAt,
  };
}

function mapProduct(document: CatalogProductDocument): ProductItem {
  const category = document.categoryId;
  const subcategory = document.subcategoryId;

  return {
    id: document._id,
    name: document.name,
    slug: document.slug,
    description: document.description,
    price: document.price,
    category: typeof category === "string" ? category : category?.name ?? "Uncategorized",
    categoryId: typeof category === "string" ? category : category?._id,
    subcategory:
      typeof subcategory === "string" ? subcategory : subcategory?.name ?? "General",
    subcategoryId: typeof subcategory === "string" ? subcategory : subcategory?._id,
    material: document.material,
    images: document.images,
    stock: document.stock,
    featured: document.featured,
    createdAt: document.createdAt,
    updatedAt: document.updatedAt,
  };
}

export async function getCategoriesData() {
  if (!(await canUseDatabase())) {
    return fallbackCategories();
  }

  const categories = (await CategoryModel.find().sort({ createdAt: -1 }).lean()) as unknown as CatalogCategoryDocument[];
  return categories.map(mapCategory);
}

export async function getSubcategoriesData() {
  if (!(await canUseDatabase())) {
    return fallbackSubcategories();
  }

  const subcategories = (await SubcategoryModel.find()
    .populate("categoryId", "name slug")
    .sort({ createdAt: -1 })
    .lean()) as unknown as CatalogSubcategoryDocument[];

  return subcategories.map(mapSubcategory);
}

export async function getProductsData(options?: { featuredOnly?: boolean }) {
  if (!(await canUseDatabase())) {
    const products = fallbackProducts();
    return options?.featuredOnly ? products.filter((product) => product.featured) : products;
  }

  const query = ProductModel.find();
  if (options?.featuredOnly) {
    query.where({ featured: true });
  }

  const products = (await query
    .populate("categoryId", "name slug")
    .populate("subcategoryId", "name slug")
    .sort({ createdAt: -1 })
    .lean()) as unknown as CatalogProductDocument[];

  return products.map(mapProduct);
}

export async function getProductBySlugData(slug: string) {
  if (!(await canUseDatabase())) {
    return fallbackProducts().find((product) => product.slug === slug) ?? null;
  }

  const product = (await ProductModel.findOne({ slug })
    .populate("categoryId", "name slug")
    .populate("subcategoryId", "name slug")
    .lean()) as CatalogProductDocument | null;

  return product ? mapProduct(product) : null;
}

export async function getDashboardStatsData() {
  if (!(await canUseDatabase())) {
    const categories = fallbackCategories();
    const subcategories = fallbackSubcategories();
    const products = fallbackProducts();

    return {
      totalCategories: categories.length,
      totalSubcategories: subcategories.length,
      totalProducts: products.length,
      recentProducts: products.slice(0, 5),
    };
  }

  const [totalCategories, totalSubcategories, recentProducts, totalProducts] = await Promise.all([
    CategoryModel.countDocuments(),
    SubcategoryModel.countDocuments(),
    ProductModel.find()
      .populate("categoryId", "name slug")
      .populate("subcategoryId", "name slug")
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),
    ProductModel.countDocuments(),
  ]);

  return {
    totalCategories,
    totalSubcategories,
    totalProducts,
    recentProducts: (recentProducts as unknown as CatalogProductDocument[]).map(mapProduct),
  };
}
