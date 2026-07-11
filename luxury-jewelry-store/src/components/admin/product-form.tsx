"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { productSchema, type ProductFormValues } from "@/lib/validators";

type ProductFormProps = {
  initialValues?: Partial<ProductFormValues>;
  productId?: string;
  submitLabel?: string;
};

export function ProductForm({ initialValues, productId, submitLabel = "Save product" }: ProductFormProps) {
  const router = useRouter();
  const [imageUrls, setImageUrls] = useState<string[]>(initialValues?.images ?? []);
  const [isUploading, setIsUploading] = useState(false);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema) as never,
    defaultValues: {
      name: initialValues?.name ?? "",
      slug: initialValues?.slug ?? "",
      description: initialValues?.description ?? "",
      price: initialValues?.price ?? 0,
      category: initialValues?.category ?? "",
      material: initialValues?.material ?? "",
      images: initialValues?.images ?? [],
      stock: initialValues?.stock ?? 0,
      featured: initialValues?.featured ?? false,
    },
  });

  useEffect(() => {
    form.setValue("images", imageUrls, { shouldValidate: true });
  }, [form, imageUrls]);

  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      files.forEach((file) => formData.append("files", file));

      const response = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message ?? "Upload failed");
      }

      setImageUrls((current) => [...current, ...(data.urls as string[])]);
      toast.success("Images uploaded successfully");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  }

  async function onSubmit(values: ProductFormValues) {
    const method = productId ? "PATCH" : "POST";
    const endpoint = productId ? `/api/products/${productId}` : "/api/products";

    const response = await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, images: imageUrls }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message ?? "Unable to save product");
    }

    toast.success(productId ? "Product updated" : "Product created");
    router.push("/admin/products");
    router.refresh();
  }

  return (
    <Card className="space-y-6 p-6">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Name</Label>
          <Input {...form.register("name")} placeholder="Aurora Solitaire Ring" />
        </div>
        <div className="space-y-2">
          <Label>Slug</Label>
          <Input {...form.register("slug")} placeholder="aurora-solitaire-ring" />
        </div>
        <div className="space-y-2 md:col-span-2">
          <Label>Description</Label>
          <Textarea {...form.register("description")} placeholder="Elegant description for the product page" />
        </div>
        <div className="space-y-2">
          <Label>Price</Label>
          <Input type="number" step="0.01" {...form.register("price")} />
        </div>
        <div className="space-y-2">
          <Label>Category</Label>
          <Input {...form.register("category")} placeholder="Rings" />
        </div>
        <div className="space-y-2">
          <Label>Material</Label>
          <Input {...form.register("material")} placeholder="18k gold, diamonds" />
        </div>
        <div className="space-y-2">
          <Label>Stock</Label>
          <Input type="number" {...form.register("stock")} />
        </div>
      </div>

      <div className="space-y-3">
        <Label>Upload product images</Label>
        <Input type="file" accept="image/*" multiple onChange={handleUpload} />
        <p className="text-xs text-muted">Uploaded images are sent to Cloudinary and previewed below.</p>
      </div>

      {imageUrls.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {imageUrls.map((url) => (
            <div key={url} className="rounded-[24px] border border-black/10 p-2">
                  <div className="relative h-44 overflow-hidden rounded-[18px]">
                    <Image src={url} alt="Product preview" fill className="object-cover" />
                  </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="mt-2 w-full"
                onClick={() => setImageUrls((current) => current.filter((imageUrl) => imageUrl !== url))}
              >
                Remove
              </Button>
            </div>
          ))}
        </div>
      ) : null}

      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" {...form.register("featured")} className="h-4 w-4 accent-[var(--gold)]" />
        Feature this product
      </label>

      <Button
        type="button"
        disabled={isUploading || form.formState.isSubmitting}
        onClick={form.handleSubmit(async (values) => {
          try {
            await onSubmit(values as ProductFormValues);
          } catch (error) {
            toast.error(error instanceof Error ? error.message : "Unable to save product");
          }
        })}
      >
        {isUploading || form.formState.isSubmitting ? "Saving..." : submitLabel}
      </Button>
    </Card>
  );
}
