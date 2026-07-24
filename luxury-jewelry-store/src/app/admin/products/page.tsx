import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/site/section-heading";
import { ProductActions } from "@/components/admin/product-actions";
import { getProducts } from "@/actions/products";

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between gap-4">
        <SectionHeading eyebrow="Products" title="Manage the jewelry catalog" />
        <Link href="/admin/products/new">
          <Button>Add product</Button>
        </Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {products.map((product) => (
          <Card key={product._id?.toString() ?? product.slug} className="space-y-4 p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-xl font-semibold">{product.name}</h3>
                <p className="text-sm text-muted">{product.slug}</p>
              </div>
              <Badge>{typeof product.categoryId === "object" ? product.categoryId?.name : product.categoryId}</Badge>
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted">
              {typeof product.subcategoryId === "object" ? product.subcategoryId?.name : product.subcategoryId}
            </p>
            <p className="text-sm leading-7 text-muted">{product.description}</p>
            <div className="flex items-center justify-between text-sm">
              <span>${product.price.toLocaleString()}</span>
              <span>{product.stock} in stock</span>
            </div>
            <ProductActions identifier={product._id?.toString() ?? product.slug} />
          </Card>
        ))}
      </div>
    </div>
  );
}
