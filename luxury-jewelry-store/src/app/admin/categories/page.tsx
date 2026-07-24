import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/site/section-heading";
import { CategoryForm } from "@/components/admin/category-form";
import { CategoryActions } from "@/components/admin/category-actions";
import { getCategories } from "@/actions/categories";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Categories"
        title="Manage storefront groupings"
        description="Create, update, and remove the category structures used by the public shop filters."
      />

      <CategoryForm />

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <Card key={category._id?.toString() ?? category.name} className="space-y-4 p-6">
            <Badge>{category.name}</Badge>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">{category.slug}</p>
            <p className="text-sm text-muted">{category.description}</p>
            <CategoryActions identifier={category._id?.toString() ?? category.name} />
          </Card>
        ))}
      </div>
    </div>
  );
}
