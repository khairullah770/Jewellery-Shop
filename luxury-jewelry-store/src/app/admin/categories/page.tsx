import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/site/section-heading";
import { CategoryForm } from "@/components/admin/category-form";
import { categories } from "@/lib/data";
import { CategoryActions } from "@/components/admin/category-actions";

export default function AdminCategoriesPage() {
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
          <Card key={category.name} className="space-y-4 p-6">
            <Badge>{category.name}</Badge>
            <p className="text-sm text-muted">Stored image URL is ready for the storefront and dashboard previews.</p>
            <CategoryActions identifier={category.name} />
          </Card>
        ))}
      </div>
    </div>
  );
}
