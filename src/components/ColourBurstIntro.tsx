"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

interface ColourBurstIntroProps {
  onComplete: () => void;
}

const SPLASHES = [
  { color: "#EF4444", top: "0%", left: "0%", tx: "18%", ty: "18%", size: 460 },
  { color: "#F97316", top: "0%", right: "0%", tx: "-18%", ty: "22%", size: 440 },
  { color: "#FACC15", bottom: "0%", left: "0%", tx: "20%", ty: "-18%", size: 450 },
  { color: "#22C55E", bottom: "0%", right: "0%", tx: "-20%", ty: "-18%", size: 470 },
  { color: "#06B6D4", top: "32%", left: "-8%", tx: "26%", ty: "0%", size: 420 },
  { color: "#3B82F6", top: "30%", right: "-8%", tx: "-26%", ty: "0%", size: 430 },
  { color: "#8B5CF6", top: "-10%", left: "35%", tx: "0%", ty: "28%", size: 450 },
  { color: "#EC4899", bottom: "-10%", left: "36%", tx: "0%", ty: "-28%", size: 460 },
];

const WELCOME_LETTERS = [
  { char: "W", color: "#EF4444" },
  { char: "E", color: "#F97316" },
  { char: "L", color: "#FACC15" },
  { char: "C", color: "#22C55E" },
  { char: "O", color: "#06B6D4" },
  { char: "M", color: "#8B5CF6" },
  { char: "E", color: "#EC4899" },
];

const CONFETTI = [
  { left: "8%", color: "#EF4444", delay: 0.1, rot: 120, mobile: true },
  { left: "16%", color: "#FACC15", delay: 0.3, rot: -140, mobile: true },
  { left: "26%", color: "#22C55E", delay: 0.2, rot: 180, mobile: false },
  { left: "38%", color: "#06B6D4", delay: 0.45, rot: -90, mobile: true },
  { left: "50%", color: "#3B82F6", delay: 0.15, rot: 150, mobile: false },
  { left: "62%", color: "#8B5CF6", delay: 0.35, rot: -160, mobile: true },
  { left: "74%", color: "#EC4899", delay: 0.22, rot: 110, mobile: false },
  { left: "85%", color: "#F97316", delay: 0.4, rot: -120, mobile: true },
  { left: "92%", color: "#FACC15", delay: 0.18, rot: 200, mobile: false },
  { left: "44%", color: "#EF4444", delay: 0.55, rot: -130, mobile: false },
];

const BALLOONS = [
  { left: "10%", color: "#EF4444", delay: 0.15, mobile: true },
  { left: "24%", color: "#FACC15", delay: 0.4, mobile: false },
  { left: "76%", color: "#06B6D4", delay: 0.25, mobile: false },
  { left: "88%", color: "#EC4899", delay: 0.1, mobile: true },
];

export function ColourBurstIntro({ onComplete }: ColourBurstIntroProps) {
  const shouldReduceMotion = useReducedMotion();
  const [open, setOpen] = useState(true);
  const [swirling, setSwirling] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      const id = window.requestAnimationFrame(() => {
        setOpen(false);
        onComplete();
      });
      return () => window.cancelAnimationFrame(id);
    }

    const swirlTimer = window.setTimeout(() => setSwirling(true), 2500);
    // Guarantee intro closes within 4 seconds even if anything fails
    const closeTimer = window.setTimeout(() => {
      setOpen(false);
      onComplete();
    }, 3550);

    return () => {
      window.clearTimeout(swirlTimer);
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
          key="colour-burst-intro"
          initial={{ opacity: 1 }}
          animate={
            swirling
              ? { scale: 1.08, opacity: 0 }
              : { scale: 1, opacity: 1 }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: swirling ? 0.95 : 0.35, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#05050A]"
          role="dialog"
          aria-label="Welcome intro animation"
        >
          {/* Skip button */}
          <button
            type="button"
            onClick={handleSkip}
            className="fixed top-5 right-5 z-[110] rounded-full border border-white/35 bg-black/50 px-5 py-2 text-xs sm:text-sm font-bold tracking-wider uppercase text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black"
          >
            Skip
          </button>

          {/* 1. Paint splashes bursting from all sides */}
          <motion.div
            aria-hidden="true"
            animate={
              swirling
                ? { rotate: 160, scale: 0.2, opacity: 0.2 }
                : { rotate: 0, scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.95, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-0"
          >
            {SPLASHES.map((s, idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0.1, opacity: 0 }}
                animate={{
                  scale: [0.1, 1.35, 1.15],
                  opacity: [0, 0.92, 0.85],
                  x: s.tx,
                  y: s.ty,
                }}
                transition={{
                  duration: 0.95,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  position: "absolute",
                  top: s.top,
                  bottom: s.bottom,
                  left: s.left,
                  right: s.right,
                  width: s.size,
                  height: s.size,
                  background: `radial-gradient(circle, ${s.color} 0%, ${s.color}cc 45%, transparent 72%)`,
                  borderRadius: "48% 52% 45% 55% / 52% 44% 56% 48%",
                  filter: "blur(18px)",
                }}
              />
            ))}
          </motion.div>

          {/* 2. Confetti, balloons and ribbons */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {CONFETTI.map((c, idx) => (
              <motion.span
                key={`cf-${idx}`}
                style={{ left: c.left, backgroundColor: c.color }}
                className={`absolute -top-6 h-3.5 w-2.5 rounded-[2px] ${
                  c.mobile ? "block" : "hidden md:block"
                }`}
                initial={{ y: -20, rotate: 0, opacity: 1 }}
                animate={{ y: "110vh", rotate: c.rot * 2, opacity: [1, 1, 0.3] }}
                transition={{
                  duration: 2.3,
                  delay: c.delay,
                  ease: "easeIn",
                }}
              />
            ))}

            {BALLOONS.map((b, idx) => (
              <motion.div
                key={`bl-${idx}`}
                style={{ left: b.left }}
                className={`absolute -bottom-28 ${
                  b.mobile ? "block" : "hidden md:block"
                }`}
                initial={{ y: 0, opacity: 0.95 }}
                animate={{ y: "-125vh", x: idx % 2 === 0 ? 22 : -22 }}
                transition={{
                  duration: 2.8,
                  delay: b.delay,
                  ease: "easeOut",
                }}
              >
                <svg width="42" height="72" viewBox="0 0 42 72" fill="none">
                  <ellipse cx="21" cy="22" rx="18" ry="22" fill={b.color} />
                  <ellipse cx="15" cy="14" rx="4" ry="7" fill="rgba(255,255,255,0.35)" />
                  <path d="M21 44 C18 52, 24 60, 20 70" stroke="rgba(255,255,255,0.75)" strokeWidth="1.5" />
                </svg>
              </motion.div>
            ))}

            {/* Sweeping ribbons */}
            <motion.svg
              viewBox="0 0 600 80"
              className="hidden sm:block absolute top-[22%] -left-10 w-[55vw] opacity-80"
              initial={{ x: "-100%" }}
              animate={{ x: "180%" }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
            >
              <path
                d="M0 40 Q150 0, 300 40 T600 40"
                fill="none"
                stroke="#FACC15"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </motion.svg>
            <motion.svg
              viewBox="0 0 600 80"
              className="hidden sm:block absolute bottom-[22%] -right-10 w-[55vw] opacity-80"
              initial={{ x: "100%" }}
              animate={{ x: "-180%" }}
              transition={{ duration: 2.2, delay: 0.15, ease: "easeInOut" }}
            >
              <path
                d="M0 40 Q150 80, 300 40 T600 40"
                fill="none"
                stroke="#06B6D4"
                strokeWidth="8"
                strokeLinecap="round"
              />
            </motion.svg>
          </div>

          {/* 3. Big bouncing "WELCOME" letters + "to my Portfolio" */}
          <div className="relative z-10 px-4 text-center">
            <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2">
              {WELCOME_LETTERS.map((item, idx) => (
                <motion.span
                  key={`${item.char}-${idx}`}
                  initial={{ scale: 0, y: 40, opacity: 0 }}
                  animate={{ scale: [0, 1.25, 1], y: [40, -14, 0], opacity: 1 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.45 + idx * 0.08,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                  className="font-bricolage font-extrabold text-[clamp(3rem,10vw,6.8rem)] leading-none drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)]"
                  style={{ color: item.color }}
                >
                  {item.char}
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 1.25, ease: "easeOut" }}
              className="mt-4 text-[clamp(1.3rem,3vw,2.2rem)] font-bold tracking-wide text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.55)]"
            >
              to my Portfolio
            </motion.p>
          </div>

          {/* 4. Expanding circle reveal from center */}
          {swirling && (
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 30, opacity: 1 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-24 w-24 rounded-full bg-[#05050A]"
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
