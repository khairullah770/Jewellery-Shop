import Link from "next/link";
import Image from "next/image";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0704]/92 backdrop-blur-lg shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:gap-6 sm:px-6 sm:py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3 sm:gap-4">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-gold p-[2px] bg-gradient-to-br from-black/40 to-transparent sm:h-12 sm:w-12">
            <Image src="/logo.png" alt="site logo" fill className="object-cover" />
          </div>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="script-title text-lg text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.35)]">JEWELRY</span>
            <span className="text-xs tracking-wide text-[#e8c88e]">AFGHAN TURK</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/90 transition hover:text-[#e8c88e]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 lg:hidden">
          <Menu className="h-4 w-4" />
        </Button>
      </div>
    </header>
  );
}
