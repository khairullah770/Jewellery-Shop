import { PublicShell } from "@/components/site/public-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { ShopBrowser } from "@/components/site/shop-browser";
import { categories, products } from "@/lib/data";

export const metadata = {
  title: "Shop",
};

export default function ShopPage() {
  return (
    <PublicShell>
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Shop"
          title="Browse the full jewelry collection"
          description="Search by name, narrow by category, adjust the price range, and sort by the newest or most accessible pieces."
        />
        <div className="mt-10">
          <ShopBrowser
            products={products}
            categories={categories.map((category) => category.name)}
          />
        </div>
      </section>
    </PublicShell>
  );
}
