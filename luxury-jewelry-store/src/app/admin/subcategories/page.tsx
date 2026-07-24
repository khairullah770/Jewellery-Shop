import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/site/section-heading";
import { SubcategoryForm } from "@/components/admin/subcategory-form";
import { SubcategoryActions } from "@/components/admin/subcategory-actions";
import { getCategories } from "@/actions/categories";
import { getSubcategories } from "@/actions/subcategories";

export default async function AdminSubcategoriesPage() {
  const [categories, subcategories] = await Promise.all([getCategories(), getSubcategories()]);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Subcategories"
        title="Manage nested catalog structure"
        description="Create subcategories under a parent category so products can be filtered cleanly on the storefront."
      />

      <SubcategoryForm
        categories={categories.map((category) => ({
          id: category._id.toString(),
          name: category.name,
        }))}
      />

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {subcategories.map((subcategory) => (
          <Card key={subcategory._id?.toString() ?? subcategory.name} className="space-y-4 p-6">
            <Badge>{subcategory.name}</Badge>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">{subcategory.slug}</p>
            <p className="text-sm text-muted">
              Parent category: {typeof subcategory.categoryId === "object" ? subcategory.categoryId?.name : subcategory.categoryId}
            </p>
            <SubcategoryActions identifier={subcategory._id?.toString() ?? subcategory.name} />
          </Card>
        ))}
      </div>
    </div>
  );
}