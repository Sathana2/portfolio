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
  const [ringsDone, setRingsDone] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setTimeout(() => setRingsDone(true), 2200);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <div className="relative mx-auto flex h-[48vh] sm:h-[54vh] lg:h-[62vh] w-full max-w-[520px] items-end justify-center">
      {/* Photo first: no box, no background, no border, no drop-shadow */}
      <motion.div
        initial={
          shouldReduceMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }
        }
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.55,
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
          }}
        />
      </motion.div>

      {/* Two curved tilted orbit rings crossing in an X, drawn AFTER photo appears, then fade out */}
      {!shouldReduceMotion && !ringsDone && (
        <svg
          aria-hidden="true"
          viewBox="0 0 520 520"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
        >
          <defs>
            <linearGradient id="orbit-grad-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="50%" stopColor="#FFF6D6" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
            <linearGradient id="orbit-grad-2" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="50%" stopColor="#FFF6D6" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>

          {/* Orbit Ring 1 (tilted -28deg) */}
          <g transform="translate(260, 270) rotate(-28)">
            <motion.ellipse
              cx="0"
              cy="0"
              rx="235"
              ry="78"
              fill="none"
              stroke="url(#orbit-grad-1)"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1],
                opacity: [0, 0.95, 0],
              }}
              transition={{
                duration: 1.45,
                delay: 0.45,
                times: [0, 0.78, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
            />
            <motion.circle
              r="5"
              fill="#FFF6D6"
              initial={{ cx: 235, cy: 0, opacity: 0 }}
              animate={{
                cx: [235, 0, -235, 0, 235],
                cy: [0, 78, 0, -78, 0],
                opacity: [0, 1, 1, 1, 0],
              }}
              transition={{
                duration: 1.25,
                delay: 0.45,
                ease: "easeInOut",
              }}
            />
          </g>

          {/* Orbit Ring 2 (tilted +28deg) */}
          <g transform="translate(260, 270) rotate(28)">
            <motion.ellipse
              cx="0"
              cy="0"
              rx="235"
              ry="78"
              fill="none"
              stroke="url(#orbit-grad-2)"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: [0, 1, 1],
                opacity: [0, 0.95, 0],
              }}
              transition={{
                duration: 1.45,
                delay: 0.52,
                times: [0, 0.78, 1],
                ease: [0.22, 1, 0.36, 1],
              }}
            />
            <motion.circle
              r="5"
              fill="#FFF6D6"
              initial={{ cx: -235, cy: 0, opacity: 0 }}
              animate={{
                cx: [-235, 0, 235, 0, -235],
                cy: [0, -78, 0, 78, 0],
                opacity: [0, 1, 1, 1, 0],
              }}
              transition={{
                duration: 1.25,
                delay: 0.52,
                ease: "easeInOut",
              }}
            />
          </g>
        </svg>
      )}
    </div>
  );
}
