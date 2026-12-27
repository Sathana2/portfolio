"use client";

import { motion, useReducedMotion } from "framer-motion";

interface SectionTitleProps {
  label: string;
  title: string;
}

export function SectionTitle({ label, title }: SectionTitleProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 20, filter: "blur(4px)" }
      }
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="relative z-20 mb-12 text-center"
    >
      <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.26em] text-muted">
        {label}
      </p>
      <h2
        className="mt-3 font-extrabold leading-[1.1] heading-gradient break-words"
        style={{
          fontSize: "clamp(3.5rem, 6vw, 6rem)",
          fontWeight: 800,
          lineHeight: 1.1,
        }}
      >
        {title}
      </h2>
      <div className="mx-auto mt-4 h-1.5 w-28 rounded-full bg-gradient-to-r from-violet to-blue" />
    </motion.div>
  );
}
