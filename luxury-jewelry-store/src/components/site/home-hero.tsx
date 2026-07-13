"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Gem, Hand, ShieldCheck, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HomeHero() {
  return (
    <section className="overflow-hidden bg-[#0b0704] text-white">
      <div className="mx-auto max-w-7xl px-4 pb-6 pt-5 sm:px-6 sm:pt-6 lg:px-8 lg:pb-8 lg:pt-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid items-stretch gap-5 sm:gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10"
        >
          <div className="flex flex-col justify-center pb-3 pt-2 sm:pb-4 sm:pt-4 lg:pb-12 lg:pt-12">
            <p className="text-xs uppercase tracking-[0.35em] text-[#d7b67a] sm:text-sm sm:tracking-[0.45em]">Handcrafted heritage</p>
            <h1 className="mt-4 max-w-xl font-display text-[2.35rem] leading-[0.94] tracking-[-0.02em] text-white sm:mt-5 sm:text-6xl lg:text-[5.2rem]">
              Timeless Beauty.
              <span className="mt-1 block text-[#d7b67a]">Tribal Legacy.</span>
            </h1>

            <div className="mt-7 flex items-center gap-4 text-[#d7b67a]">
              <span className="h-px w-20 bg-gradient-to-r from-transparent via-[#d7b67a] to-transparent" />
              <span className="text-2xl leading-none">✦</span>
              <span className="h-px w-20 bg-gradient-to-r from-[#d7b67a] via-[#d7b67a] to-transparent" />
            </div>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/72 sm:mt-6 sm:leading-8 sm:text-base">
              Discover the elegance of Afghan Turk jewelry, where tradition meets timeless craftsmanship. Each piece tells a story of heritage, strength, and beauty.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
              <Link href="/shop">
                <Button size="lg" className="w-full gap-2 bg-[#d6b06d] text-[#20140a] hover:bg-[#e2c180] sm:w-auto">
                  Shop Collection
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="w-full border-[#8f6d39] bg-transparent text-[#f2e2c3] hover:bg-white/5 hover:text-white sm:w-auto">
                  Explore More
                </Button>
              </Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="relative min-h-[280px] overflow-hidden rounded-[24px] border border-white/8 shadow-[0_35px_120px_rgba(0,0,0,0.55)] sm:min-h-[500px] sm:rounded-[28px] lg:min-h-[560px] lg:rounded-[36px]"
          >
            <Image
              src="/herosection.png"
              alt="Afghan Turk jewelry hero portrait"
              fill
              priority
              className="object-cover object-[center_18%] sm:object-center"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-black/10 to-black/45" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent sm:h-40" />
          </motion.div>
        </motion.div>

        <div className="mt-5 grid gap-px overflow-hidden rounded-[20px] border border-white/8 bg-white/8 backdrop-blur-sm sm:mt-6 sm:rounded-[24px] sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Gem, label: "Authentic tribal designs" },
            { icon: Hand, label: "Handcrafted with care" },
            { icon: ShieldCheck, label: "Premium quality materials" },
            { icon: Truck, label: "Worldwide shipping" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-3 bg-[#0f0b07]/90 px-4 py-3 text-[#ead4a7] sm:gap-4 sm:px-6 sm:py-5">
              <Icon className="h-6 w-6 shrink-0 text-[#d7b67a] sm:h-8 sm:w-8" strokeWidth={1.6} />
              <span className="max-w-[12rem] text-[11px] font-medium uppercase tracking-[0.14em] leading-5 text-[#d9c29a] sm:max-w-[10rem] sm:text-sm sm:tracking-[0.18em] sm:leading-6">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
