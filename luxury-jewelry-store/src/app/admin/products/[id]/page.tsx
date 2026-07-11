import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/site/section-heading";
import { ProductForm } from "@/components/admin/product-form";
import { featuredProducts } from "@/lib/data";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = featuredProducts.find((item) => item.slug === id);

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Update"
        title={`Edit ${product.name}`}
        description="Replace images, revise product metadata, and keep the catalog aligned with the current collection."
      />
      <ProductForm
        productId={product.slug}
        submitLabel="Update product"
        initialValues={{
          name: product.name,
          slug: product.slug,
          description: product.description,
          price: product.price,
          category: product.category,
          material: product.material,
          images: product.images,
          stock: product.stock,
          featured: product.featured,
        }}
      />
    </div>
  );
}
