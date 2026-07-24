import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/site/section-heading";
import { CategoryForm } from "@/components/admin/category-form";
import { getCategoryById } from "@/actions/categories";

export default async function EditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const category = await getCategoryById(id);

  if (!category) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Update"
        title={`Edit ${category.name}`}
        description="Adjust the category label or replace the hero image used by the public shop filters."
      />
      <CategoryForm
        categoryId={category._id?.toString()}
        initialValues={{
          name: category.name,
          slug: category.slug,
          image: category.image,
          description: category.description,
        }}
      />
    </div>
  );
}
