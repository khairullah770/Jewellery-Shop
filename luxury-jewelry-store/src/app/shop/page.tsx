import { PublicShell } from "@/components/site/public-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { ShopBrowser } from "@/components/site/shop-browser";
import { getCategoriesData, getProductsData, getSubcategoriesData } from "@/lib/catalog";

export const metadata = {
  title: "Shop",
};

export default async function ShopPage() {
  const [categories, subcategories, products] = await Promise.all([
    getCategoriesData(),
    getSubcategoriesData(),
    getProductsData(),
  ]);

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
            subcategories={subcategories.map((subcategory) => ({
              name: subcategory.name,
              category: subcategory.categoryName,
            }))}
          />
        </div>
      </section>
    </PublicShell>
  );
}
