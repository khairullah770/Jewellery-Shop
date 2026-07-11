"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HomeHero() {
  return (
    <section className="luxury-grid overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-8 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-center space-y-8"
        >
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-muted">Elegance • Heritage • Radiance</p>
            <h1 className="script-title max-w-xl text-6xl leading-[0.9] sm:text-7xl lg:text-[5.75rem]">
              Perfection at Jewel
            </h1>
            <p className="max-w-lg text-sm leading-7 text-muted sm:text-base">
              Discover timeless elegance. From delicate rings to statement necklaces, our jewellery speaks love, craft, and quiet luxury.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/shop">
              <Button size="lg" className="gap-2">
                Explore the collection
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/categories">
              <Button variant="outline" size="lg">
                Browse categories
              </Button>
            </Link>
          </div>
          <div className="grid max-w-lg grid-cols-3 gap-4 pt-4 text-sm">
            {[
              ["12+", "private clients"],
              ["50+", "curated pieces"],
              ["24h", "concierge support"],
            ].map(([value, label]) => (
              <div key={label} className="glass-panel rounded-[24px] p-4 text-center">
                <div className="text-2xl font-semibold">{value}</div>
                <div className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">{label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative min-h-[560px] overflow-hidden rounded-[40px] border border-white/60 shadow-[0_30px_100px_rgba(18,18,18,0.18)]"
        >
          <Image
            src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce0e8?auto=format&fit=crop&w=1600&q=80"
            alt="Luxury jewelry hero"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/30 via-black/10 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex flex-col gap-4 sm:left-8 sm:right-8">
            <div className="glass-panel max-w-sm rounded-[28px] p-5 text-white">
              <p className="text-xs uppercase tracking-[0.35em] text-white/70">Crafted in the UK</p>
              <p className="mt-3 text-sm leading-7 text-white/90">
                Every design celebrates timeless beauty, precise detailing, and the ritual of gifting.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
