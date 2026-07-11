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
        className="relative aspect-[4/5] overflow-hidden rounded-[32px] border border-black/5 bg-white"
      >
        <Image src={active} alt={name} fill className="object-cover" />
      </motion.div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            onClick={() => setActive(image)}
            className="relative aspect-square overflow-hidden rounded-[20px] border border-black/10"
          >
            <Image src={image} alt={name} fill className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
