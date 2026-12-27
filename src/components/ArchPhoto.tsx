"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

interface ArchPhotoProps {
  src: string;
  alt: string;
}

export function ArchPhoto({ src, alt }: ArchPhotoProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex w-full h-[45vh] sm:h-[49vh] lg:h-full items-end lg:items-start justify-center overflow-hidden"
    >
      <Image
        src={src}
        alt={alt}
        width={464}
        height={613}
        priority
        unoptimized
        className="relative h-full w-auto max-w-none lg:h-[106%] lg:w-auto lg:max-w-none lg:top-[6%] object-contain object-top select-none"
      />
    </motion.div>
  );
}
