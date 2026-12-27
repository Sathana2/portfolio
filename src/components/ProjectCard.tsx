"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export interface ProjectItem {
  id: string;
  title: string;
  url: string;
  description: string;
  tags: string[];
  screenshot: string;
}

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: index * 0.08,
        ease: "easeOut",
      }}
      className="glass-card group flex h-full flex-col justify-between overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:border-blue/50"
    >
      <div>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${project.title}`}
          className="block relative aspect-[16/10] w-full overflow-hidden border-b border-white/10"
        >
          <Image
            src={project.screenshot}
            alt={`${project.title} screenshot`}
            fill
            unoptimized
            sizes="(max-width: 1024px) 90vw, 30vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        </a>

        <div className="p-5">
          <h3 className="text-[1.25rem] font-bold text-ink leading-snug">
            {project.title}
          </h3>

          <p className="mt-2.5 text-[0.95rem] leading-[1.6] text-muted">
            {project.description}
          </p>

          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech stack">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/15 bg-white/8 px-2.5 py-1 text-xs font-medium text-ink"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-5 pb-5">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-violet to-blue px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition-opacity hover:opacity-90"
        >
          <span>Visit Website</span>
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </motion.article>
  );
}
