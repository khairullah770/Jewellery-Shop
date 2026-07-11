import Link from "next/link";
import Image from "next/image";
import { Menu, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-black/60 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-4">
          <div className="relative h-12 w-12 overflow-hidden rounded-full border border-gold p-[2px] bg-gradient-to-br from-black/40 to-transparent">
            <Image src="/logo.png" alt="site logo" fill className="object-cover" />
          </div>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="script-title text-lg text-white">JEWELRY</span>
            <span className="text-xs text-gold/90 tracking-wide">AFGHAN TURK</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/80 transition hover:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="lg:hidden">
            <Menu className="h-4 w-4" />
          </Button>
          <Link href="/login" className="hidden sm:block">
            <Button variant="outline" size="sm">
              Login
            </Button>
          </Link>
          <Link href="/shop">
            <Button size="sm" className="gap-2">
              <ShoppingBag className="h-4 w-4" />
              Shop Now
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
