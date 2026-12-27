"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

interface ColourBurstIntroProps {
  onComplete: () => void;
}

const SILK_EASE = [0.22, 1, 0.36, 1] as const;

export function ColourBurstIntro({ onComplete }: ColourBurstIntroProps) {
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(true);
  const [splitting, setSplitting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      const id = window.requestAnimationFrame(() => {
        setOpen(false);
        onComplete();
      });
      return () => window.cancelAnimationFrame(id);
    }

    const splitTimer = window.setTimeout(() => setSplitting(true), 2050);
    // Guarantee intro closes within 4 seconds even if anything fails
    const closeTimer = window.setTimeout(() => {
      setOpen(false);
      onComplete();
    }, 3050);

    return () => {
      window.clearTimeout(splitTimer);
      window.clearTimeout(closeTimer);
    };
  }, [shouldReduceMotion, onComplete]);

  function handleSkip() {
    setOpen(false);
    onComplete();
  }

  if (shouldReduceMotion) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="silk-curtain-intro"
          initial={{ opacity: 1 }}
          animate={splitting ? { opacity: 0 } : { opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: splitting ? 0.9 : 0.3, ease: SILK_EASE }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#05050A]"
          role="dialog"
          aria-label="Portfolio introduction"
        >
          {/* Skip button */}
          <button
            type="button"
            onClick={handleSkip}
            className="fixed top-5 right-5 z-[120] rounded-full border border-white/25 bg-black/50 px-5 py-2 text-xs font-semibold tracking-[0.2em] uppercase text-white/90 backdrop-blur-md transition-colors hover:border-white hover:bg-white hover:text-[#05050A]"
          >
            Skip
          </button>

          {/* Left / Upper Silk Ribbon Curtain */}
          <motion.div
            aria-hidden="true"
            initial={{ x: "-6%", y: "-6%" }}
            animate={
              splitting
                ? { x: "-105%", y: "-28%", opacity: 0.25 }
                : { x: "0%", y: "0%", opacity: 1 }
            }
            transition={{ duration: splitting ? 0.95 : 1.4, ease: SILK_EASE }}
            className="pointer-events-none absolute inset-0"
          >
            {/* Blue -> Teal -> Emerald silk band */}
            <motion.div
              initial={{ x: "-35%", opacity: 0 }}
              animate={{ x: "0%", opacity: 0.55 }}
              transition={{ duration: 1.4, ease: SILK_EASE }}
              className="absolute -left-[25%] top-[6%] h-[28vh] w-[140vw] -rotate-12 blur-3xl"
              style={{
                background:
                  "linear-gradient(90deg, #2563EB 0%, #14B8A6 52%, #10B981 100%)",
              }}
            />
            {/* Thin liquid-glass highlight sheen */}
            <motion.div
              initial={{ x: "-45%", opacity: 0 }}
              animate={{ x: "10%", opacity: 0.35 }}
              transition={{ duration: 1.6, delay: 0.1, ease: SILK_EASE }}
              className="absolute -left-[20%] top-[20%] h-[3px] w-[135vw] -rotate-12"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.65) 50%, transparent 100%)",
              }}
            />
          </motion.div>

          {/* Right / Lower Silk Ribbon Curtain */}
          <motion.div
            aria-hidden="true"
            initial={{ x: "6%", y: "6%" }}
            animate={
              splitting
                ? { x: "105%", y: "28%", opacity: 0.25 }
                : { x: "0%", y: "0%", opacity: 1 }
            }
            transition={{ duration: splitting ? 0.95 : 1.4, ease: SILK_EASE }}
            className="pointer-events-none absolute inset-0"
          >
            {/* Gold -> Coral -> Violet silk band */}
            <motion.div
              initial={{ x: "35%", opacity: 0 }}
              animate={{ x: "0%", opacity: 0.5 }}
              transition={{ duration: 1.45, delay: 0.08, ease: SILK_EASE }}
              className="absolute -right-[25%] bottom-[8%] h-[28vh] w-[140vw] -rotate-12 blur-3xl"
              style={{
                background:
                  "linear-gradient(90deg, #E8B86D 0%, #FF6B6B 48%, #7C3AED 100%)",
              }}
            />
            {/* Thin liquid-glass highlight sheen */}
            <motion.div
              initial={{ x: "45%", opacity: 0 }}
              animate={{ x: "-10%", opacity: 0.3 }}
              transition={{ duration: 1.65, delay: 0.15, ease: SILK_EASE }}
              className="absolute -right-[20%] bottom-[22%] h-[3px] w-[135vw] -rotate-12"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.6) 50%, transparent 100%)",
              }}
            />
          </motion.div>

          {/* Center Typography with clean mask reveal */}
          <motion.div
            animate={
              splitting
                ? { opacity: 0, scale: 0.98 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.55, ease: SILK_EASE }}
            className="relative z-10 px-6 text-center"
          >
            <div className="overflow-hidden">
              <motion.h2
                initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
                animate={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
                transition={{ duration: 1.05, delay: 0.2, ease: SILK_EASE }}
                className="font-bricolage font-extrabold text-[clamp(1.75rem,4.5vw,3.6rem)] tracking-[0.28em] text-white whitespace-nowrap"
              >
                SATHANA SRI R
              </motion.h2>
            </div>

            {/* Thin drawing line between name and subtitle */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.7, ease: SILK_EASE }}
              className="mx-auto my-5 h-px w-48 sm:w-64 origin-center"
              style={{
                background:
                  "linear-gradient(90deg, transparent 0%, #E8B86D 30%, #14B8A6 70%, transparent 100%)",
              }}
            />

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 0.88, y: 0 }}
              transition={{ duration: 0.75, delay: 0.95, ease: SILK_EASE }}
              className="text-xs sm:text-sm font-medium uppercase tracking-[0.42em] text-white/85"
            >
              PORTFOLIO
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
