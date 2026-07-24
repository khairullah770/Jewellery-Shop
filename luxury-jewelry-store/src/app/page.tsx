import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { PublicShell } from "@/components/site/public-shell";
import { HomeHero } from "@/components/site/home-hero";
import { ProductCard } from "@/components/site/product-card";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { testimonials } from "@/lib/data";
import { getCategoriesData, getProductsData } from "@/lib/catalog";

export default async function Home() {
  const [categories, featuredProductsData, newArrivalsData] = await Promise.all([
    getCategoriesData(),
    getProductsData({ featuredOnly: true }),
    getProductsData(),
  ]);

  const collectionsToShow = categories.slice(0, 3).map((category) => ({
    slug: category.slug ?? category.name,
    name: category.name,
    label: category.description ?? "Collection",
    description: category.description ?? "Curated catalog section.",
    image: category.image,
  }));

  return (
    <PublicShell>
      <HomeHero />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Collections"
          title="Designed to feel like a private showroom"
          description="Curated edits for bridal, everyday elegance, and statement gifting, all presented with a modern luxury point of view."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {collectionsToShow.map((collection) => (
            <Card key={collection.slug} className="group overflow-hidden p-0">
              <div className="relative aspect-[5/4] overflow-hidden">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="space-y-3 p-6">
                <Badge>{collection.label}</Badge>
                <h3 className="text-2xl font-semibold">{collection.name}</h3>
                <p className="text-sm leading-7 text-muted">{collection.description}</p>
                <Link href="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-gold-deep">
                  Shop collection <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="New Arrivals"
          title="Fresh pieces, newly set in gold"
          description="A selection of newly introduced designs to keep the storefront feeling current and editorial."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {newArrivalsData.slice(0, 4).map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Card className="flex flex-col justify-between gap-8 p-8">
            <div className="space-y-4">
              <Badge>Best Sellers</Badge>
              <h2 className="script-title text-4xl">Pieces clients return for</h2>
              <p className="text-sm leading-7 text-muted">
                Elegant signatures that anchor the brand: refined, wearable, and polished enough to live on the home page.
              </p>
            </div>
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <Sparkles className="h-4 w-4 text-gold-deep" />
                Premium packaging included
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="h-4 w-4 text-gold-deep" />
                Concierge support for private orders
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="h-4 w-4 text-gold-deep" />
                Complimentary resizing on selected rings
              </div>
              <Link href="/shop">
                <Button className="mt-4">Explore best sellers</Button>
              </Link>
            </div>
          </Card>
          <div className="grid gap-6 sm:grid-cols-2">
            {featuredProductsData.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by collectors, brides, and stylists"
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="space-y-5 p-6">
              <div className="flex items-center gap-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-sm leading-7 text-muted">“{testimonial.quote}”</p>
            </Card>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
