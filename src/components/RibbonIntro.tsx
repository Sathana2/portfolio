"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const INTRO_STORAGE_KEY = "ssr_violet_ribbon_intro_v1";

export function RibbonIntro() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    let frameId = 0;
    let timerId = 0;
    try {
      const seen = window.localStorage.getItem(INTRO_STORAGE_KEY);
      if (!seen) {
        frameId = window.requestAnimationFrame(() => {
          setVisible(true);
          timerId = window.setTimeout(() => {
            window.localStorage.setItem(INTRO_STORAGE_KEY, "1");
            setVisible(false);
          }, 1800);
        });
      }
    } catch {
      // Ignore storage errors
    }
    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timerId);
    };
  }, [shouldReduceMotion]);

  function handleSkip() {
    try {
      window.localStorage.setItem(INTRO_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ribbon-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-void"
          role="dialog"
          aria-label="Portfolio introduction"
        >
          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-6 right-6 z-20 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-white backdrop-blur-md transition-colors hover:bg-violet hover:border-violet"
          >
            Skip
          </button>

          <motion.div
            aria-hidden="true"
            initial={{ x: "-120%", skewX: -14 }}
            animate={{ x: "120%", skewX: -14 }}
            transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-y-0 w-[65vw] bg-gradient-to-r from-violet via-blue to-navy opacity-90 blur-xl"
          />

          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0.9 }}
            animate={{ scaleX: [0, 1, 0], opacity: [0.9, 1, 0] }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
            className="h-1.5 w-full origin-left bg-gradient-to-r from-violet to-blue shadow-[0_0_32px_rgba(124,58,237,0.85)]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
