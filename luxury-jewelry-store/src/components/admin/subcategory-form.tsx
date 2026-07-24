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
import { subcategorySchema, type SubcategoryFormValues } from "@/lib/validators";

type CategoryOption = {
  id: string;
  name: string;
};

export function SubcategoryForm({
  categories,
  initialValues,
  subcategoryId,
}: {
  categories: CategoryOption[];
  initialValues?: Partial<SubcategoryFormValues>;
  subcategoryId?: string;
}) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const form = useForm<SubcategoryFormValues>({
    resolver: zodResolver(subcategorySchema),
    defaultValues: {
      name: initialValues?.name ?? "",
      slug: initialValues?.slug ?? "",
      categoryId: initialValues?.categoryId ?? "",
    },
  });

  async function onSubmit(values: SubcategoryFormValues) {
    setIsPending(true);
    try {
      const endpoint = subcategoryId ? `/api/subcategories/${subcategoryId}` : "/api/subcategories";
      const response = await fetch(endpoint, {
        method: subcategoryId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message ?? "Unable to save subcategory");
      }

      toast.success(subcategoryId ? "Subcategory updated" : "Subcategory created");
      router.push("/admin/subcategories");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to save subcategory");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Card className="space-y-6 p-6">
      <div className="space-y-2">
        <Label>Name</Label>
        <Input {...form.register("name")} placeholder="Necklaces" />
      </div>
      <div className="space-y-2">
        <Label>Slug</Label>
        <Input {...form.register("slug")} placeholder="necklaces" />
      </div>
      <div className="space-y-2">
        <Label>Parent category</Label>
        <select
          {...form.register("categoryId")}
          className="h-11 w-full rounded-full border border-black/10 bg-white px-4 text-sm outline-none"
        >
          <option value="">Select parent category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>
      <Button type="button" disabled={isPending} onClick={form.handleSubmit(onSubmit)}>
        {isPending ? "Saving..." : subcategoryId ? "Update subcategory" : "Create subcategory"}
      </Button>
    </Card>
  );
}