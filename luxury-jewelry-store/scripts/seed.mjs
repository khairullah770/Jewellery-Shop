import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadEnvFile(filePath) {
  if (!existsSync(filePath)) {
    return;
  }

  const fileContents = readFileSync(filePath, "utf8");

  for (const line of fileContents.split(/\r?\n/)) {
    const trimmedLine = line.trim();

    if (!trimmedLine || trimmedLine.startsWith("#") || !trimmedLine.includes("=")) {
      continue;
    }

    const separatorIndex = trimmedLine.indexOf("=");
    const key = trimmedLine.slice(0, separatorIndex).trim();
    const value = trimmedLine.slice(separatorIndex + 1).trim().replace(/^['"]|['"]$/g, "");

    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

const projectRoot = resolve(process.cwd());
for (const envFile of [".env.local", ".env.development.local", ".env"] ) {
  loadEnvFile(resolve(projectRoot, envFile));
}

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("MONGODB_URI is required before seeding.");
  process.exit(1);
}

const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    image: { type: String, required: true },
    description: { type: String, required: true, trim: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const SubcategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

SubcategorySchema.index({ categoryId: 1, slug: 1 }, { unique: true });

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    categoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    subcategoryId: { type: mongoose.Schema.Types.ObjectId, ref: "Subcategory", required: true },
    material: { type: String, trim: true },
    images: [{ type: String, required: true }],
    stock: { type: Number, required: true, min: 0, default: 0 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true },
);

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["admin", "customer"], default: "customer" },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

const CategoryModel = mongoose.models.Category || mongoose.model("Category", CategorySchema);
const SubcategoryModel = mongoose.models.Subcategory || mongoose.model("Subcategory", SubcategorySchema);
const ProductModel = mongoose.models.Product || mongoose.model("Product", ProductSchema);
const UserModel = mongoose.models.User || mongoose.model("User", UserSchema);

const seedCategories = [
  {
    name: "Jewellery",
    slug: "jewellery",
    image:
      "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80",
    description: "Afghan and luxury jewelry pieces for every occasion.",
  },
  {
    name: "Clothing",
    slug: "clothing",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
    description: "Traditional Afghan dresses, garments, and wardrobe essentials.",
  },
  {
    name: "Accessories",
    slug: "accessories",
    image:
      "https://images.unsplash.com/photo-1526345036310-6edb70cdce0a?auto=format&fit=crop&w=1200&q=80",
    description: "Handbags, finishing pieces, and heritage-inspired extras.",
  },
];

const seedProducts = [
  {
    name: "Afghan Turkmen Necklace",
    slug: "afghan-turkmen-necklace",
    description: "Handcrafted statement necklace with traditional Afghan Turkmen styling.",
    price: 2450,
    categorySlug: "jewellery",
    subcategorySlug: "necklace",
    material: "Silver, hand-set stones",
    images: [
      "https://images.unsplash.com/photo-1611107683227-e9060eccd846?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=1200&q=80",
    ],
    stock: 8,
    featured: true,
  },
  {
    name: "Traditional Afghan Dress",
    slug: "traditional-afghan-dress",
    description: "Elegant dress inspired by Afghan craftsmanship and ceremonial wear.",
    price: 1890,
    categorySlug: "clothing",
    subcategorySlug: "afghan-dresses",
    material: "Silk blend, embroidery",
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
    ],
    stock: 5,
    featured: true,
  },
  {
    name: "Heritage Handbag",
    slug: "heritage-handbag",
    description: "Structured accessory for formal and everyday styling.",
    price: 840,
    categorySlug: "accessories",
    subcategorySlug: "bags",
    material: "Leather, woven accents",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80",
    ],
    stock: 12,
    featured: false,
  },
  {
    name: "Afghan Turkmen Earrings",
    slug: "afghan-turkmen-earrings",
    description: "Decorative earrings with a detailed Turkmen-inspired finish.",
    price: 1250,
    categorySlug: "jewellery",
    subcategorySlug: "earrings",
    material: "Silver, gemstone inlay",
    images: [
      "https://images.unsplash.com/photo-1617038220312-9b3f003f1f6a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617038220314-4d0b5a6069fa?auto=format&fit=crop&w=1200&q=80",
    ],
    stock: 10,
    featured: false,
  },
];

const seedSubcategories = [
  { name: "Necklace", slug: "necklace", categorySlug: "jewellery" },
  { name: "Rings", slug: "rings", categorySlug: "jewellery" },
  { name: "Earrings", slug: "earrings", categorySlug: "jewellery" },
  { name: "Bracelets", slug: "bracelets", categorySlug: "jewellery" },
  { name: "Afghan Turkmen Jewellery", slug: "afghan-turkmen-jewellery", categorySlug: "jewellery" },
  { name: "Afghan Dresses", slug: "afghan-dresses", categorySlug: "clothing" },
  { name: "Traditional Clothes", slug: "traditional-clothes", categorySlug: "clothing" },
  { name: "Bags", slug: "bags", categorySlug: "accessories" },
];

async function main() {
  await mongoose.connect(MONGODB_URI, { bufferCommands: false });

  await Promise.all([
    CategoryModel.deleteMany({}),
    SubcategoryModel.deleteMany({}),
    ProductModel.deleteMany({}),
    UserModel.deleteMany({ email: "admin@luxuryjewelry.local" }),
  ]);

  const categories = await CategoryModel.insertMany(seedCategories);
  const categoryLookup = new Map(categories.map((category) => [category.slug, category]));

  const subcategories = await SubcategoryModel.insertMany(
    seedSubcategories.map((subcategory) => ({
      name: subcategory.name,
      slug: subcategory.slug,
      categoryId: categoryLookup.get(subcategory.categorySlug)?._id,
    })),
  );
  const subcategoryLookup = new Map(subcategories.map((subcategory) => [subcategory.slug, subcategory]));

  await ProductModel.insertMany(
    seedProducts.map((product) => ({
      name: product.name,
      slug: product.slug,
      description: product.description,
      price: product.price,
      categoryId: categoryLookup.get(product.categorySlug)?._id,
      subcategoryId: subcategoryLookup.get(product.subcategorySlug)?._id,
      material: product.material,
      images: product.images,
      stock: product.stock,
      featured: product.featured,
    })),
  );

  const password = await bcrypt.hash("Admin@12345", 10);
  await UserModel.create({
    name: "Admin",
    email: "admin@luxuryjewelry.local",
    password,
    role: "admin",
  });

  await mongoose.disconnect();

  console.log("Seed completed successfully.");
  console.log("Admin login: admin@luxuryjewelry.local / Admin@12345");
}

main().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
