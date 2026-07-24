import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/site/section-heading";
import { StatCard } from "@/components/admin/stat-card";
import { getDashboardStatsData } from "@/lib/catalog";

export default async function AdminDashboardPage() {
  const { totalCategories, totalSubcategories, totalProducts, recentProducts } = await getDashboardStatsData();

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Dashboard"
        title="Luxury store control center"
        description="Track products, categories, and recent catalog additions from one secure admin surface."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Total products" value={String(totalProducts)} description="Catalog entries ready for display." />
        <StatCard title="Total categories" value={String(totalCategories)} description="Storefront filters and browsing groups." />
        <StatCard title="Total subcategories" value={String(totalSubcategories)} description="Nested product groupings for catalog navigation." />
      </div>

      <Card className="space-y-5 p-6">
        <div className="flex items-center justify-between gap-4">
          <Badge>Recent uploads</Badge>
          <Link href="/admin/products" className="text-sm font-semibold text-gold-deep">
            Manage products
          </Link>
        </div>
        <div className="space-y-4">
          {recentProducts.map((product) => (
            <div key={product.slug} className="flex items-center justify-between border-b border-black/5 pb-4 last:border-0 last:pb-0">
              <div>
                <p className="font-semibold">{product.name}</p>
                <p className="text-sm text-muted">{product.category} / {product.subcategory}</p>
              </div>
              <p className="text-sm font-medium">${product.price.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
