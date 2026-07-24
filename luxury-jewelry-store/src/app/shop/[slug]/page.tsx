import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/site/public-shell";
import { ProductGallery } from "@/components/site/product-gallery";
import { ProductCard } from "@/components/site/product-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getProductBySlugData, getProductsData } from "@/lib/catalog";

export function generateStaticParams() {
  return [];
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlugData(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = (await getProductsData()).filter(
    (item) => item.slug !== product.slug && item.category === product.category,
  )
    .slice(0, 3);

  return (
    <PublicShell>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <ProductGallery images={product.images} name={product.name} />

          <div className="space-y-8">
            <div className="space-y-4">
              <Badge>{product.category}</Badge>
              <h1 className="script-title text-5xl leading-none">{product.name}</h1>
              <p className="text-sm leading-7 text-muted">{product.description}</p>
            </div>

            <Card className="space-y-5 p-6">
              <div className="flex items-center justify-between border-b border-black/5 pb-4">
                <span className="text-sm uppercase tracking-[0.25em] text-muted">Price</span>
                <span className="text-2xl font-semibold">${product.price.toLocaleString()}</span>
              </div>
              <div className="grid gap-4 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-muted">Category</p>
                  <p className="font-medium">{product.category}</p>
                </div>
                <div>
                  <p className="text-muted">Subcategory</p>
                  <p className="font-medium">{product.subcategory}</p>
                </div>
                <div>
                  <p className="text-muted">Availability</p>
                  <p className="font-medium">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</p>
                </div>
                {product.material ? (
                  <div>
                    <p className="text-muted">Material</p>
                    <p className="font-medium">{product.material}</p>
                  </div>
                ) : null}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button size="lg">Add to cart</Button>
                <Link href="/contact">
                  <Button variant="outline" size="lg">Private enquiry</Button>
                </Link>
              </div>
            </Card>

            <Card className="space-y-4 p-6">
              <h2 className="text-lg font-semibold">Details</h2>
              <p className="text-sm leading-7 text-muted">
                Crafted for premium presentation, this piece is optimized for editorial imagery, refined product storytelling, and a clear luxury buying journey.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <Badge>Related products</Badge>
            <h2 className="script-title mt-4 text-4xl">Complete the look</h2>
          </div>
          <Link href="/shop" className="text-sm font-semibold text-gold-deep">
            View all products
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {relatedProducts.length ? (
            relatedProducts.map((related) => <ProductCard key={related.slug} product={related} />)
          ) : (
            <Card className="p-8 text-sm text-muted">No related products available yet.</Card>
          )}
        </div>
      </section>
    </PublicShell>
  );
}
