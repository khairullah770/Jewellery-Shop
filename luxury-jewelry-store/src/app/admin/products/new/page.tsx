import { SectionHeading } from "@/components/site/section-heading";
import { ProductForm } from "@/components/admin/product-form";
import { getCategories } from "@/actions/categories";
import { getSubcategories } from "@/actions/subcategories";

export default async function NewProductPage() {
  const [categories, subcategories] = await Promise.all([getCategories(), getSubcategories()]);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Create"
        title="Add a new jewelry product"
        description="Choose a category and subcategory, upload multiple images, and publish a luxury-ready catalog entry."
      />
      <ProductForm
        submitLabel="Create product"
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
