"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

type AdminAuthActionsProps = {
  isAuthenticated: boolean;
  email?: string | null;
};

export function AdminAuthActions({ isAuthenticated, email }: AdminAuthActionsProps) {
  if (!isAuthenticated) {
    return (
      <Link
        href="/admin/login"
        className="inline-flex h-9 items-center justify-center rounded-full border border-black/10 bg-transparent px-4 text-sm font-medium text-foreground transition hover:bg-black/5"
      >
        Sign in
      </Link>
    );
  }

  return (
    <div className="flex flex-col items-end gap-2 text-right">
      <div className="text-xs text-foreground/60">{email ?? "Signed in"}</div>
      <Button type="button" size="sm" variant="outline" className="rounded-full px-4" onClick={() => signOut({ callbackUrl: "/admin/login" })}>
        Sign out
      </Button>
    </div>
  );
}
