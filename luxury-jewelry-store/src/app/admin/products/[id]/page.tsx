import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/site/section-heading";
import { ProductForm } from "@/components/admin/product-form";
import { getCategories } from "@/actions/categories";
import { getProductById } from "@/actions/products";
import { getSubcategories } from "@/actions/subcategories";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [product, categories, subcategories] = await Promise.all([
    getProductById(id),
    getCategories(),
    getSubcategories(),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Update"
        title={`Edit ${product.name}`}
        description="Replace images, revise product metadata, and keep the catalog aligned with the current collection."
      />
      <ProductForm
        productId={product._id?.toString() ?? product.slug}
        submitLabel="Update product"
        initialValues={{
          name: product.name,
          slug: product.slug,
          description: product.description,
          price: product.price,
          categoryId: typeof product.categoryId === "object" ? product.categoryId?._id?.toString() : product.categoryId?.toString(),
          subcategoryId:
            typeof product.subcategoryId === "object"
              ? product.subcategoryId?._id?.toString()
              : product.subcategoryId?.toString(),
          material: product.material,
          images: product.images,
          stock: product.stock,
          featured: product.featured,
        }}
        categories={categories.map((category) => ({
          id: category._id.toString(),
          name: category.name,
          slug: category.slug,
        }))}
        subcategories={subcategories.map((subcategory) => ({
          id: subcategory._id.toString(),
          name: subcategory.name,
          slug: subcategory.slug,
          categoryId: typeof subcategory.categoryId === "object" ? subcategory.categoryId?._id?.toString() : subcategory.categoryId?.toString(),
        }))}
      />
    </div>
  );
}
