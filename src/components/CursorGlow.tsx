"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useEffect } from "react";

export function CursorGlow() {
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);

  const smoothX = useSpring(x, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(y, { stiffness: 180, damping: 28 });

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (typeof window === "undefined" || window.innerWidth < 768) return;

    function handleMove(e: PointerEvent) {
      x.set(e.clientX - 180);
      y.set(e.clientY - 180);
    }

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [shouldReduceMotion, x, y]);

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: smoothX, y: smoothY }}
      className="pointer-events-none fixed top-0 left-0 z-30 hidden md:block h-[360px] w-[360px] rounded-full opacity-55"
    >
      <div
        className="h-full w-full rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.22) 0%, rgba(37,99,235,0.14) 42%, transparent 70%)",
        }}
      />
    </motion.div>
  );
}
