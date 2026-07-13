import Link from "next/link";
import { Instagram, Facebook, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const socials = [Instagram, Facebook];

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-black/5 bg-white/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div className="space-y-4">
          <div className="script-title text-4xl">Afghan Jewellery &amp; Clothing</div>
          <p className="max-w-md text-sm leading-7 text-muted">
            Authentic Afghan jewellery, traditional clothing, tribal designs, and handcrafted pieces inspired by timeless Afghan heritage.
          </p>
          <div className="flex flex-wrap gap-3">
            {socials.map((Icon) => (
              <Link
                key={Icon.displayName}
                href="/"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white transition hover:border-gold hover:text-gold-deep"
              >
                <Icon className="h-4 w-4" />
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4 text-sm">
          <h3 className="text-base font-semibold">Contact</h3>
          <div className="space-y-3 text-muted">
            <p className="flex items-center gap-3"><Phone className="h-4 w-4" /> WhatsApp: +93 788 158 249</p>
            <p>Afghanistan Based 📍</p>
            <p>Since: 1990</p>
            <p>Manufacturer &amp; wholesaler of Afghan, Tribal Jewellery, Clothing, Bags &amp; more.</p>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-base font-semibold">Newsletter</h3>
          <p className="text-sm leading-7 text-muted">
            Receive new collection previews, exclusive offers, and updates from our latest Afghan handmade collections.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input placeholder="Enter your email" type="email" />
            <Button className="sm:shrink-0">Join</Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
