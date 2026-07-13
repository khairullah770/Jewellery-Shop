import { PublicShell } from "@/components/site/public-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Gem, History, Palette, ShieldCheck, Sparkles, Truck } from "lucide-react";

const pillars = [
  {
    icon: History,
    title: "Heritage",
    description:
      "Our designs are inspired by Afghanistan's diverse cultural traditions. Each piece carries a story of heritage, passion, and artistry passed down through generations.",
  },
  {
    icon: Palette,
    title: "Craftsmanship",
    description:
      "Every creation is carefully crafted with attention to detail, combining traditional techniques with carefully selected materials to deliver unique pieces that reflect authentic Afghan artistry.",
  },
  {
    icon: Sparkles,
    title: "Collections",
    description:
      "From statement jewellery and tribal accessories to traditional clothing and handmade bags, our collections celebrate the beauty and identity of Afghan craftsmanship.",
  },
  {
    icon: ShieldCheck,
    title: "Service",
    description:
      "We offer a personalized experience for customers, collectors, and wholesale partners worldwide, providing dedicated support, custom requests, and global shipping solutions.",
  },
];

const highlights = [
  "Authentic handmade jewellery",
  "Traditional Afghan clothing",
  "Tribal accessories and bags",
  "Worldwide wholesale support",
];

export default function AboutPage() {
  return (
    <PublicShell>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-start">
          <div className="space-y-7">
            <div className="space-y-4">
              <Badge>About</Badge>
              <SectionHeading
                eyebrow="Afghan Jewellery & Clothing"
                title="Where Afghan Heritage Meets Timeless Elegance"
                description="For generations, Afghan artisans have transformed tradition into art. Afghan Jewellery & Clothing brings this rich heritage to the world through authentic handmade jewellery, traditional clothing, tribal designs, and handcrafted accessories. Since 1990, we have been dedicated to preserving the beauty of Afghan craftsmanship while creating collections that connect culture, history, and modern elegance."
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <div key={item} className="glass-panel rounded-[24px] p-4 text-sm font-medium text-foreground">
                  <div className="flex items-center gap-3">
                    <Gem className="h-4 w-4 text-gold-deep" />
                    <span>{item}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {pillars.map(({ icon: Icon, title, description }) => (
                <Card key={title} className="space-y-4 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-soft text-gold-deep">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold">{title}</h3>
                  <p className="text-sm leading-7 text-muted">{description}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:pt-2">
            <div className="relative overflow-hidden rounded-[32px] border border-black/5 bg-black shadow-[0_30px_90px_rgba(18,18,18,0.18)]">
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
              <Image
                src="/shipping.png"
                alt="Afghan Jewellery & Clothing worldwide shipping"
                width={900}
                height={1100}
                className="h-full w-full object-cover"
                priority
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <div className="flex items-center gap-3">
                  <Truck className="h-5 w-5 text-[#d7b67a]" />
                  <span className="text-xs uppercase tracking-[0.3em] text-white/75">Worldwide Shipping</span>
                </div>
                <p className="mt-3 max-w-md text-sm leading-7 text-white/85">
                  Authentic Afghan jewellery, traditional clothing, tribal designs, and handcrafted accessories delivered worldwide with care.
                </p>
              </div>
            </div>

            <Card className="space-y-4 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-gold-deep" />
                <h3 className="text-xl font-semibold">Trusted Since 1990</h3>
              </div>
              <p className="text-sm leading-7 text-muted">
                We serve customers, collectors, and wholesale partners worldwide with dedicated support, custom requests, and a strong commitment to Afghan craftsmanship.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
