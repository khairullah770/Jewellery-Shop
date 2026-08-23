import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { AdminAuthActions } from "@/components/admin/admin-auth-actions";

type AdminShellProps = {
  children: ReactNode;
  isAuthenticated: boolean;
  email?: string | null;
};

const links = [
  { href: "/admin/dashboard", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/products/new", label: "Add product" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/subcategories", label: "Subcategories" },
  { href: "/", label: "Storefront" },
];

export function AdminShell({ children, isAuthenticated, email }: AdminShellProps) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#faf6ef_0%,#fffdf9_100%)]">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="glass-panel rounded-[28px] p-5 sm:p-6 lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)] lg:rounded-[32px]">
          <div className="space-y-4">
            <div>
              <div className="script-title text-4xl">Jewel</div>
              <Badge className="mt-3">Admin</Badge>
            </div>
            <AdminAuthActions isAuthenticated={isAuthenticated} email={email} />
            <nav className="flex flex-col gap-2 pt-4 text-sm">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-full px-4 py-3 font-medium text-foreground/80 transition hover:bg-white hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </aside>
        <main className="space-y-6">{children}</main>
      </div>
    </div>
  );
}
