import type { ReactNode } from "react";
import { getServerSession } from "next-auth/next";
import { AdminShell } from "@/components/admin/admin-shell";
import { authOptions } from "@/lib/auth";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);

  return (
    <AdminShell isAuthenticated={Boolean(session?.user)} email={session?.user?.email ?? null}>
      {children}
    </AdminShell>
  );
}
