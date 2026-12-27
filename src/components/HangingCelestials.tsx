"use client";

import { motion, useReducedMotion } from "framer-motion";

interface HangingItem {
  id: string;
  side: "left" | "right";
  offsetClass: string;
  length: number;
  kind: "star" | "moon";
  size: number;
  delay: number;
  duration: number;
  angle: number;
  mobileVisible: boolean;
}

const HANGING_ITEMS: HangingItem[] = [
  // Left side
  {
    id: "l1",
    side: "left",
    offsetClass: "left-[3%] sm:left-[4%]",
    length: 110,
    kind: "moon",
    size: 24,
    delay: 0.1,
    duration: 5.2,
    angle: 3.5,
    mobileVisible: true,
  },
  {
    id: "l2",
    side: "left",
    offsetClass: "left-[10%] sm:left-[9%]",
    length: 175,
    kind: "star",
    size: 18,
    delay: 0.25,
    duration: 4.6,
    angle: 4.2,
    mobileVisible: true,
  },
  {
    id: "l3",
    side: "left",
    offsetClass: "left-[14%]",
    length: 92,
    kind: "star",
    size: 14,
    delay: 0.35,
    duration: 5.8,
    angle: 2.8,
    mobileVisible: false,
  },
  {
    id: "l4",
    side: "left",
    offsetClass: "left-[19%]",
    length: 215,
    kind: "moon",
    size: 20,
    delay: 0.45,
    duration: 6.1,
    angle: 3.0,
    mobileVisible: false,
  },
  // Right side
  {
    id: "r1",
    side: "right",
    offsetClass: "right-[3%] sm:right-[4%]",
    length: 130,
    kind: "star",
    size: 20,
    delay: 0.15,
    duration: 5.4,
    angle: 3.6,
    mobileVisible: true,
  },
  {
    id: "r2",
    side: "right",
    offsetClass: "right-[10%] sm:right-[9%]",
    length: 84,
    kind: "moon",
    size: 22,
    delay: 0.3,
    duration: 4.9,
    angle: 3.8,
    mobileVisible: true,
  },
  {
    id: "r3",
    side: "right",
    offsetClass: "right-[14%]",
    length: 195,
    kind: "star",
    size: 16,
    delay: 0.4,
    duration: 6.0,
    angle: 3.2,
    mobileVisible: false,
  },
  {
    id: "r4",
    side: "right",
    offsetClass: "right-[19%]",
    length: 118,
    kind: "star",
    size: 14,
    delay: 0.5,
    duration: 5.0,
    angle: 2.6,
    mobileVisible: false,
  },
];

function StarShape({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="#FFF6D6"
      aria-hidden="true"
      style={{
        filter: "drop-shadow(0 0 8px rgba(255, 240, 190, 0.9))",
      }}
    >
      <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" />
    </svg>
  );
}

function MoonShape({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="#FFF6D6"
      aria-hidden="true"
      style={{
        filter: "drop-shadow(0 0 9px rgba(255, 238, 180, 0.9))",
      }}
    >
      <path d="M17.5 14.8 A7.8 7.8 0 0 1 9.2 3.2 A8.5 8.5 0 1 0 20.8 14.8 A7.7 7.7 0 0 1 17.5 14.8 Z" />
    </svg>
  );
}

export function HangingCelestials() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-10 overflow-hidden h-[280px] sm:h-[320px]"
    >
      {HANGING_ITEMS.map((item) => (
        <motion.div
          key={item.id}
          initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: -item.length - 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.9,
            delay: item.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`absolute top-0 ${item.offsetClass} ${
            item.mobileVisible ? "block" : "hidden md:block"
          }`}
        >
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { rotate: [-item.angle, item.angle, -item.angle] }
            }
            transition={{
              duration: item.duration,
              delay: item.delay + 0.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "top center" }}
            className="flex flex-col items-center"
          >
            <div
              className="w-px bg-gradient-to-b from-white/15 via-[#FFF6D6]/55 to-[#FFF6D6]/85"
              style={{ height: item.mobileVisible ? Math.round(item.length * 0.78) : item.length }}
            />
            <div className="-mt-0.5">
              {item.kind === "star" ? (
                <StarShape size={item.size} />
              ) : (
                <MoonShape size={item.size} />
              )}
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
