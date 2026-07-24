"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: initialValues?.name ?? "",
      slug: initialValues?.slug ?? "",
      image: initialValues?.image ?? "",
      description: initialValues?.description ?? "",
    },
  });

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
      </div>
      <div className="space-y-2 md:col-span-2">
        <Label>Description</Label>
        <Textarea {...form.register("description")} placeholder="Curated category description" />
      </div>
      <Button type="button" disabled={isPending} onClick={form.handleSubmit(onSubmit)}>
        {isPending ? "Saving..." : categoryId ? "Update category" : "Create category"}
      </Button>
    </Card>
  );
}
