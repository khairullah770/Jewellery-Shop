"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Gem, Hand, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HomeHero() {
  return (
    <section className="overflow-hidden bg-[#0b0704] text-white">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-6 sm:px-6 lg:px-8 lg:pb-8 lg:pt-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid items-stretch gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10"
        >
          <div className="flex flex-col justify-center pb-4 pt-4 lg:pb-12 lg:pt-12">
            <p className="text-sm uppercase tracking-[0.45em] text-[#d7b67a]">Handcrafted heritage</p>
            <h1 className="mt-5 max-w-xl font-display text-4xl leading-[0.92] tracking-[-0.02em] text-white sm:text-6xl lg:text-[5.2rem]">
              Timeless Beauty.
              <span className="mt-1 block text-[#d7b67a]">Tribal Legacy.</span>
            </h1>

            <div className="mt-7 flex items-center gap-4 text-[#d7b67a]">
              <span className="h-px w-20 bg-gradient-to-r from-transparent via-[#d7b67a] to-transparent" />
              <span className="text-2xl leading-none">✦</span>
              <span className="h-px w-20 bg-gradient-to-r from-[#d7b67a] via-[#d7b67a] to-transparent" />
            </div>

            <p className="mt-6 max-w-lg text-sm leading-8 text-white/72 sm:text-base">
              Discover the elegance of Afghan Turk jewelry, where tradition meets timeless craftsmanship. Each piece tells a story of heritage, strength, and beauty.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/shop">
                <Button size="lg" className="gap-2 bg-[#d6b06d] text-[#20140a] hover:bg-[#e2c180]">
                  Shop Collection
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="border-[#8f6d39] bg-transparent text-[#f2e2c3] hover:bg-white/5 hover:text-white">
                  Explore More
                </Button>
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="relative min-h-[420px] overflow-hidden rounded-[28px] border border-white/8 shadow-[0_35px_120px_rgba(0,0,0,0.55)] sm:min-h-[500px] lg:min-h-[560px] lg:rounded-[36px]"
          >
            <Image
              src="/herosection.png"
              alt="Afghan Turk jewelry hero portrait"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-black/10 to-black/45" />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/60 to-transparent sm:h-40" />
          </motion.div>
        </motion.div>

        <div className="mt-6 grid gap-px overflow-hidden rounded-[24px] border border-white/8 bg-white/8 backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Gem, label: "Authentic tribal designs" },
            { icon: Hand, label: "Handcrafted with care" },
            { icon: ShieldCheck, label: "Premium quality materials" },
            { icon: Truck, label: "Worldwide shipping" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-4 bg-[#0f0b07]/90 px-5 py-4 text-[#ead4a7] sm:px-6 sm:py-5">
              <Icon className="h-7 w-7 shrink-0 text-[#d7b67a] sm:h-8 sm:w-8" strokeWidth={1.6} />
              <span className="max-w-[10rem] text-xs font-medium uppercase tracking-[0.18em] leading-6 text-[#d9c29a] sm:text-sm">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
