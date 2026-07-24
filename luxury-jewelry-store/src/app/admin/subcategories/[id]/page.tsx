import { notFound } from "next/navigation";
import { getCategories } from "@/actions/categories";
import { getSubcategoryById } from "@/actions/subcategories";
import { SectionHeading } from "@/components/site/section-heading";
import { SubcategoryForm } from "@/components/admin/subcategory-form";

export default async function EditSubcategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [subcategory, categories] = await Promise.all([getSubcategoryById(id), getCategories()]);

  if (!subcategory) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Update"
        title={`Edit ${subcategory.name}`}
        description="Adjust the parent category or rename the nested grouping used by the storefront filters."
      />
      <SubcategoryForm
        subcategoryId={subcategory._id?.toString()}
        categories={categories.map((category) => ({
          id: category._id.toString(),
          name: category.name,
        }))}
        initialValues={{
          name: subcategory.name,
          slug: subcategory.slug,
          categoryId:
            typeof subcategory.categoryId === "object"
              ? subcategory.categoryId?._id?.toString()
              : subcategory.categoryId?.toString(),
        }}
      />
    </div>
  );
}