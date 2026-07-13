"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0704]/92 backdrop-blur-lg shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:gap-6 sm:px-6 sm:py-4 lg:px-8">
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
              className={`text-sm font-medium transition ${
                pathname === item.href ? "text-[#e8c88e]" : "text-white/90 hover:text-[#e8c88e]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-white hover:bg-white/10 lg:hidden"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      <div
        className={`lg:hidden ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <div
          className={`fixed inset-0 top-[57px] bg-black/70 transition-opacity duration-200 sm:top-[73px] ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setMenuOpen(false)}
        />

        <nav
          id="mobile-navigation"
          className={`absolute left-0 right-0 top-full border-b border-white/10 bg-[#120c07]/98 px-4 pb-4 pt-2 shadow-[0_18px_60px_rgba(0,0,0,0.55)] transition-all duration-200 sm:px-6 ${
            menuOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
          }`}
        >
          <div className="mx-auto grid max-w-7xl gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-3 text-base font-medium transition ${
                  pathname === item.href
                    ? "bg-[#2a1c0f] text-[#e8c88e]"
                    : "text-white/90 hover:bg-white/8 hover:text-[#e8c88e]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
