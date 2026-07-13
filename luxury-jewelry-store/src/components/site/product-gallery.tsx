"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(images[0]);

  return (
    <div className="space-y-4">
      <motion.div
        key={active}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-black/5 bg-white sm:rounded-[32px]"
      >
        <Image src={active} alt={name} fill className="object-cover" />
      </motion.div>
      <div className="flex gap-3 overflow-x-auto pb-1 sm:grid sm:grid-cols-4 sm:overflow-visible sm:pb-0">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            onClick={() => setActive(image)}
            className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-[16px] border border-black/10 sm:w-auto sm:rounded-[20px]"
          >
            <Image src={image} alt={name} fill className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
