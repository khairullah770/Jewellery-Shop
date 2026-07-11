"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function ProductActions({ identifier }: { identifier: string }) {
  const router = useRouter();

  async function handleDelete() {
    const response = await fetch(`/api/products/${identifier}`, { method: "DELETE" });
    const data = await response.json();

    if (!response.ok) {
      toast.error(data.message ?? "Failed to delete product");
      return;
    }

    toast.success("Product deleted");
    router.refresh();
  }

  return (
    <div className="flex gap-3">
      <Link href={`/admin/products/${identifier}`}>
        <Button variant="outline" size="sm">Edit</Button>
      </Link>
      <Button variant="ghost" size="sm" onClick={handleDelete}>Delete</Button>
    </div>
  );
}
