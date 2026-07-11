import { SectionHeading } from "@/components/site/section-heading";
import { ProductForm } from "@/components/admin/product-form";

export default function NewProductPage() {
  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Create"
        title="Add a new jewelry product"
        description="Upload multiple images, define the material, and publish a luxury-ready catalog entry."
      />
      <ProductForm submitLabel="Create product" />
    </div>
  );
}
