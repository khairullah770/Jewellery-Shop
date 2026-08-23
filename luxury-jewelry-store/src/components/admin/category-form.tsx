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
import { slugify } from "@/lib/slug";
import { categorySchema, type CategoryFormValues } from "@/lib/validators";
import { Textarea } from "@/components/ui/textarea";

export function CategoryForm({
  initialValues,
  categoryId,
}: {
  initialValues?: Partial<CategoryFormValues>;
  categoryId?: string;
}) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [imagePreview, setImagePreview] = useState(initialValues?.image ?? "");

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: initialValues?.name ?? "",
      slug: initialValues?.slug ?? "",
      image: initialValues?.image ?? "",
      description: initialValues?.description ?? "",
    },
  });

  useEffect(() => {
    setImagePreview(initialValues?.image ?? "");
  }, [initialValues?.image]);

  async function handleImageUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("files", file);
      formData.append("folder", `afghan-store/categories/${slugify(form.getValues("slug") || form.getValues("name") || "category")}`);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message ?? "Upload failed");
      }

      const [url] = data.urls as string[];
      if (url) {
        form.setValue("image", url, { shouldValidate: true, shouldDirty: true });
        setImagePreview(url);
        toast.success("Category image uploaded");
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  }

  async function onSubmit(values: CategoryFormValues) {
    setIsPending(true);
    try {
      const endpoint = categoryId ? `/api/categories/${categoryId}` : "/api/categories";
      const response = await fetch(endpoint, {
        method: categoryId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message ?? "Unable to save category");
      }

      toast.success(categoryId ? "Category updated" : "Category created");
      router.push("/admin/categories");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save category");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Card className="space-y-6 p-6">
      <div className="space-y-2">
        <Label>Name</Label>
        <Input {...form.register("name")} placeholder="Rings" />
      </div>
      <div className="space-y-2">
        <Label>Slug</Label>
        <Input {...form.register("slug")} placeholder="rings" />
      </div>
      <div className="space-y-2">
        <Label>Image URL</Label>
        <Input {...form.register("image")} placeholder="https://images.unsplash.com/..." />
        <p className="text-xs text-muted">You can paste a URL here or upload an image below and we will fill this automatically.</p>
      </div>
      <div className="space-y-3">
        <Label>Upload category image</Label>
        <Input type="file" accept="image/*" onChange={handleImageUpload} disabled={isUploading} />
        {imagePreview ? (
          <div className="relative h-48 overflow-hidden rounded-[24px] border border-black/10">
            <Image src={imagePreview} alt="Category preview" fill className="object-cover" />
          </div>
        ) : null}
        <p className="text-xs text-muted">Upload sends the image to Cloudinary and stores the returned URL in the form.</p>
      </div>
      <div className="space-y-2 md:col-span-2">
        <Label>Description</Label>
        <Textarea {...form.register("description")} placeholder="Curated category description" />
      </div>
      <Button type="button" disabled={isPending || isUploading} onClick={form.handleSubmit(onSubmit)}>
        {isPending || isUploading ? "Saving..." : categoryId ? "Update category" : "Create category"}
      </Button>
    </Card>
  );
}
