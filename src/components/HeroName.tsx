"use client";

import { motion, useReducedMotion } from "framer-motion";

interface HeroNameProps {
  name: string;
}

export function HeroName({ name }: HeroNameProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = name.split(" ");

  if (shouldReduceMotion) {
    return (
      <h1 className="font-bricolage font-extrabold text-[clamp(2.5rem,10vw,3.75rem)] lg:text-[min(5vw,6rem)] leading-[1.02] tracking-tight lg:whitespace-nowrap">
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block whitespace-nowrap name-silk-gradient"
          >
            {word}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </h1>
    );
  }

  return (
    <h1
      aria-label={name}
      className="font-bricolage font-extrabold text-[clamp(2.5rem,10vw,3.75rem)] lg:text-[min(5vw,6rem)] leading-[1.02] tracking-tight lg:whitespace-nowrap"
    >
      <motion.span
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.035,
              delayChildren: 0.08,
            },
          },
        }}
        className="inline"
      >
        {words.map((word, wordIdx) => (
          <span
            key={`${word}-${wordIdx}`}
            className="inline-block whitespace-nowrap"
          >
            {Array.from(word).map((char, charIdx) => (
              <motion.span
                key={`${char}-${wordIdx}-${charIdx}`}
                aria-hidden="true"
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
                className="inline-block name-silk-gradient"
              >
                {char}
              </motion.span>
            ))}
            {wordIdx < words.length - 1 && (
              <span aria-hidden="true" className="inline-block">
                {"\u00A0"}
              </span>
            )}
          </span>
        ))}
      </motion.span>
    </h1>
  );
}
