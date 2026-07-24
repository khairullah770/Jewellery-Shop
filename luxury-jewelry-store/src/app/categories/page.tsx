import Image from "next/image";
import { PublicShell } from "@/components/site/public-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import { getCategoriesData } from "@/lib/catalog";

export default async function CategoriesPage() {
  const categories = await getCategoriesData();

  return (
    <PublicShell>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Categories"
          title="Explore the core jewelry families"
          description="A clean category system for rings, necklaces, earrings, bracelets, watches, and bridal collections."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <Card key={category.id ?? category.name} className="group overflow-hidden p-0">
              <div className="relative aspect-[5/4] overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="space-y-2 p-6">
                <h3 className="text-2xl font-semibold">{category.name}</h3>
                <p className="text-sm text-muted">{category.description ?? "Curated product stories and filtering support for this category."}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </PublicShell>
  );
}
