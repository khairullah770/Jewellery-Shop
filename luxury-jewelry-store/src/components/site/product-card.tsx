"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { ProductItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function ProductCard({ product }: { product: ProductItem }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
      <Link href={`/shop/${product.slug}`}>
        <Card className="group overflow-hidden p-0 transition-all duration-300 hover:shadow-[0_24px_70px_rgba(18,18,18,0.12)]">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          </div>
          <div className="space-y-3 p-5">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-semibold text-foreground">{product.name}</h3>
              <Badge className="shrink-0">{product.subcategory || product.category}</Badge>
            </div>
            <p className="line-clamp-2 text-sm leading-6 text-muted">{product.description}</p>
            <div className="flex items-center justify-between pt-1">
              <span className="text-lg font-semibold">${product.price.toLocaleString()}</span>
              <span className="text-xs uppercase tracking-[0.25em] text-gold-deep">View</span>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}
