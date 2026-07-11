"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function CategoryActions({ identifier }: { identifier: string }) {
  const router = useRouter();

  async function handleDelete() {
    const response = await fetch(`/api/categories/${identifier}`, { method: "DELETE" });
    const data = await response.json();

    if (!response.ok) {
      toast.error(data.message ?? "Failed to delete category");
      return;
    }

    toast.success("Category deleted");
    router.refresh();
  }

  return (
    <div className="flex gap-3">
      <Link href={`/admin/categories/${identifier}`}>
        <Button variant="outline" size="sm">Edit</Button>
      </Link>
      <Button variant="ghost" size="sm" onClick={handleDelete}>Delete</Button>
    </div>
  );
}
