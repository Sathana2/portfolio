"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import Image from "next/image";
import { useEffect } from "react";

interface MagazineHeroProps {
  name: string;
  headline: string;
  photoSrc: string;
  photoAlt: string;
  viewProjectsLabel: string;
  downloadResumeLabel: string;
  startAnimation?: boolean;
}

const GIANT_WORD = "SATHANA";

export function MagazineHero({
  name,
  headline,
  photoSrc,
  photoAlt,
  viewProjectsLabel,
  downloadResumeLabel,
  startAnimation = true,
}: MagazineHeroProps) {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 22 });

  const wordX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const wordY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const photoX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const photoY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (typeof window === "undefined" || window.innerWidth < 768) return;

    function onMove(e: PointerEvent) {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mouseX, mouseY, shouldReduceMotion]);

  return (
    <section
      id="hero"
      className="relative overflow-hidden min-h-[calc(100vh-65px)] lg:h-[calc(100vh-65px)] flex flex-col items-center justify-end pb-8 sm:pb-10 lg:pb-8 pt-6 px-5 sm:px-8 text-center"
    >
      {/* Subtle hero ambient glow blending seamlessly into #05050A */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 42%, rgba(124,58,237,0.18) 0%, rgba(30,58,138,0.14) 45%, rgba(5,5,10,0) 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-void to-transparent z-0"
      />

      {/* Giant "SATHANA" behind the photo */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { x: wordX, y: wordY }}
        className="pointer-events-none absolute inset-x-0 top-[24%] sm:top-[20%] lg:top-[16%] z-0 flex justify-center select-none"
      >
        <div className="relative inline-flex items-center justify-center font-bricolage font-extrabold text-[19vw] sm:text-[18vw] leading-[0.88] tracking-[-0.03em] whitespace-nowrap">
          {/* Outline layer: letters rise one by one */}
          <span className="inline-flex">
            {Array.from(GIANT_WORD).map((letter, idx) => (
              <motion.span
                key={`out-${letter}-${idx}`}
                initial={
                  shouldReduceMotion ? { opacity: 0.45, y: 0 } : { opacity: 0, y: 56 }
                }
                animate={
                  startAnimation
                    ? { opacity: 0.45, y: 0 }
                    : { opacity: 0, y: 56 }
                }
                transition={{
                  duration: 0.55,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
                style={{
                  color: "transparent",
                  WebkitTextStroke: "2px rgba(124, 58, 237, 0.65)",
                }}
              >
                {letter}
              </motion.span>
            ))}
          </span>

          {/* Slow left-to-right gradient fill layer */}
          <motion.span
            initial={
              shouldReduceMotion
                ? { clipPath: "inset(0 0% 0 0)" }
                : { clipPath: "inset(0 100% 0 0)" }
            }
            animate={
              startAnimation
                ? { clipPath: "inset(0 0% 0 0)" }
                : { clipPath: "inset(0 100% 0 0)" }
            }
            transition={{
              duration: 2.8,
              delay: shouldReduceMotion ? 0 : 0.45,
              ease: "easeInOut",
            }}
            className="absolute inset-0 inline-flex items-center justify-center opacity-35"
            style={{
              backgroundImage:
                "linear-gradient(95deg, #7C3AED 0%, #3B82F6 55%, #2563EB 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {GIANT_WORD}
          </motion.span>
        </div>
      </motion.div>

      {/* Center Photo in front of the giant word */}
      <motion.div
        style={shouldReduceMotion ? undefined : { x: photoX, y: photoY }}
        initial={
          shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 42 }
        }
        animate={
          startAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 42 }
        }
        transition={{
          duration: 0.65,
          delay: shouldReduceMotion ? 0 : 0.25,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-10 flex h-[48vh] sm:h-[56vh] lg:h-[64vh] max-h-[68vh] w-full items-end justify-center"
      >
        <Image
          src={photoSrc}
          alt={photoAlt}
          width={464}
          height={613}
          priority
          unoptimized
          className="h-full w-auto max-w-full object-contain object-bottom select-none"
          style={{
            maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 80%, transparent 100%)",
          }}
        />
      </motion.div>

      {/* Foreground centered text and buttons */}
      <div className="relative z-20 -mt-3 sm:-mt-5 flex flex-col items-center">
        <motion.h1
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
          }
          animate={
            startAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
          }
          transition={{
            duration: 0.5,
            delay: shouldReduceMotion ? 0 : 0.55,
            ease: "easeOut",
          }}
          className="font-bricolage font-extrabold text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] tracking-tight name-silk-gradient lg:whitespace-nowrap"
        >
          Hi, I&apos;m {name}
        </motion.h1>

        <motion.p
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
          }
          animate={
            startAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
          }
          transition={{
            duration: 0.45,
            delay: shouldReduceMotion ? 0 : 0.7,
            ease: "easeOut",
          }}
          className="mt-2 text-[clamp(1.15rem,1.4vw,1.5rem)] leading-[1.4] font-semibold text-ink/90"
        >
          {headline}
        </motion.p>

        <motion.div
          initial={
            shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
          }
          animate={
            startAnimation ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
          }
          transition={{
            duration: 0.45,
            delay: shouldReduceMotion ? 0 : 0.85,
            ease: "easeOut",
          }}
          className="mt-5 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-blue px-7 py-3 text-[1.05rem] font-semibold text-white shadow-[0_12px_30px_rgba(37,99,235,0.38)] transition-opacity hover:opacity-90"
          >
            <span>{viewProjectsLabel}</span>
            <ArrowDownRight className="h-5 w-5" />
          </a>

          <a
            href="/resume.pdf"
            download="Sathana_Sri_R_Resume.pdf"
            className="glass-card inline-flex items-center gap-2 rounded-full px-7 py-3 text-[1.05rem] font-semibold text-ink transition-colors hover:border-blue/60"
          >
            <Download className="h-5 w-5 text-violet" />
            <span>{downloadResumeLabel}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
