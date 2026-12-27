"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

interface ArchPhotoProps {
  src: string;
  alt: string;
}

export function ArchPhoto({ src, alt }: ArchPhotoProps) {
  const shouldReduceMotion = useReducedMotion();
  const [starsDone, setStarsDone] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setTimeout(() => setStarsDone(true), 1050);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <div className="relative mx-auto flex h-[48vh] sm:h-[54vh] lg:h-[62vh] w-full max-w-[460px] items-end justify-center">
      {/* SVG Star-Trail "X" Intro Animation (removed after finishing) */}
      {!shouldReduceMotion && !starsDone && (
        <svg
          aria-hidden="true"
          viewBox="0 0 400 500"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="star-trail-a" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7C3AED" stopOpacity="0" />
              <stop offset="65%" stopColor="#A78BFA" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="star-trail-b" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0" />
              <stop offset="65%" stopColor="#60A5FA" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
            </linearGradient>
            <filter id="star-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Trail 1: Top-Left -> Bottom-Right */}
          <motion.path
            d="M 16 16 L 384 484"
            fill="none"
            stroke="url(#star-trail-a)"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#star-glow)"
            initial={{ pathLength: 0, opacity: 0.95 }}
            animate={{ pathLength: [0, 0.45, 1], opacity: [0.95, 1, 0] }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Trail 2: Top-Right -> Bottom-Left */}
          <motion.path
            d="M 384 16 L 16 484"
            fill="none"
            stroke="url(#star-trail-b)"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#star-glow)"
            initial={{ pathLength: 0, opacity: 0.95 }}
            animate={{ pathLength: [0, 0.45, 1], opacity: [0.95, 1, 0] }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Star 1 flying diagonally */}
          <motion.circle
            r="5.5"
            fill="#FFFFFF"
            filter="url(#star-glow)"
            initial={{ cx: 16, cy: 16, opacity: 1, scale: 1 }}
            animate={{
              cx: [16, 200, 384],
              cy: [16, 250, 484],
              opacity: [1, 1, 0],
              scale: [0.9, 1.35, 0.4],
            }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Star 2 flying diagonally */}
          <motion.circle
            r="5.5"
            fill="#FFFFFF"
            filter="url(#star-glow)"
            initial={{ cx: 384, cy: 16, opacity: 1, scale: 1 }}
            animate={{
              cx: [384, 200, 16],
              cy: [16, 250, 484],
              opacity: [1, 1, 0],
              scale: [0.9, 1.35, 0.4],
            }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Sparkle burst at crossing point (200, 250) */}
          <motion.g
            transform="translate(200, 250)"
            initial={{ opacity: 0, scale: 0.2 }}
            animate={{ opacity: [0, 1, 0], scale: [0.2, 1.4, 2.0] }}
            transition={{ duration: 0.55, delay: 0.26, ease: "easeOut" }}
          >
            <path
              d="M 0 -22 L 4 -4 L 22 0 L 4 4 L 0 22 L -4 4 L -22 0 L -4 -4 Z"
              fill="#FFFFFF"
              filter="url(#star-glow)"
            />
          </motion.g>
        </svg>
      )}

      {/* Photo: smooth zoom + subtle glow, always visible on fallback/reduced-motion */}
      <motion.div
        initial={
          shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.7,
          delay: shouldReduceMotion ? 0 : 0.48,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 flex h-full w-full items-end justify-center"
      >
        <Image
          src={src}
          alt={alt}
          width={464}
          height={613}
          priority
          unoptimized
          className="h-full w-auto max-w-full object-contain object-bottom select-none"
          style={{
            maskImage: "linear-gradient(to bottom, black 82%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 82%, transparent 100%)",
            filter: "drop-shadow(0 0 28px rgba(124, 58, 237, 0.28))",
          }}
        />
      </motion.div>
    </div>
  );
}
