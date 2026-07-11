import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/site/section-heading";
import { StatCard } from "@/components/admin/stat-card";
import { categories, featuredProducts } from "@/lib/data";

export default function AdminDashboardPage() {
  const recentProducts = [...featuredProducts].slice(0, 3);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Dashboard"
        title="Luxury store control center"
        description="Track products, categories, and recent catalog additions from one secure admin surface."
      />

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Total products" value={String(featuredProducts.length)} description="Catalog entries ready for display." />
        <StatCard title="Total categories" value={String(categories.length)} description="Storefront filters and browsing groups." />
        <StatCard title="Recent products" value={String(recentProducts.length)} description="Latest arrivals on the dashboard." />
      </div>

      <Card className="space-y-5 p-6">
        <Badge>Recent products</Badge>
        <div className="space-y-4">
          {recentProducts.map((product) => (
            <div key={product.slug} className="flex items-center justify-between border-b border-black/5 pb-4 last:border-0 last:pb-0">
              <div>
                <p className="font-semibold">{product.name}</p>
                <p className="text-sm text-muted">{product.category}</p>
              </div>
              <p className="text-sm font-medium">${product.price.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
