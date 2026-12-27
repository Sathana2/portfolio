"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { resumeData } from "../../data/resume";

/* ─────────────────────────────────────────────────────────
   1. ABOUT — Code Editor Window (about.md only) + big highlights
   ───────────────────────────────────────────────────────── */
const ABOUT_HIGHLIGHTS = [
  "3 Live Projects",
  "MCA CGPA 8.6",
  "React & Next.js",
];

export function AboutEditor() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-6">
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.16 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="glass-card overflow-hidden rounded-2xl border border-white/15"
      >
        {/* Editor top bar with only about.md tab */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/35 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-violet/80" />
            <span className="h-3 w-3 rounded-full bg-blue/80" />
            <span className="h-3 w-3 rounded-full bg-white/30" />
          </div>

          <div className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet/30 to-blue/30 px-3.5 py-1.5 text-sm font-semibold text-white border border-violet/40">
            <FileCode2 className="h-4 w-4 text-violet" />
            <span>about.md</span>
          </div>
        </div>

        {/* Editor body */}
        <div className="p-6 sm:p-10">
          <div className="space-y-5">
            {resumeData.about.paragraphs.map((paragraph, idx) => (
              <motion.div
                key={idx}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.16 }}
                transition={{ duration: 0.4, delay: idx * 0.08, ease: "easeOut" }}
                className="flex items-start gap-4"
              >
                <span
                  aria-hidden="true"
                  className="hidden sm:inline-block w-7 shrink-0 select-none text-right font-mono text-sm pt-2 text-muted/50"
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="min-w-0 whitespace-normal break-words font-sans text-[1.05rem] sm:text-[1.35rem] leading-[1.8] text-ink/95">
                  {paragraph}
                  {idx === resumeData.about.paragraphs.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`ml-1.5 inline-block h-[1.15em] w-[3px] align-middle bg-gradient-to-b from-violet to-blue ${
                        shouldReduceMotion ? "" : "animate-pulse"
                      }`}
                    />
                  )}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Bigger highlight boxes (1.5rem on desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {ABOUT_HIGHLIGHTS.map((item, idx) => (
          <motion.div
            key={item}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.16 }}
            transition={{ duration: 0.4, delay: 0.08 + idx * 0.08, ease: "easeOut" }}
            className="glass-card rounded-2xl px-6 py-5 text-center text-[1.2rem] sm:text-[1.5rem] font-extrabold text-ink border-t-2 border-t-violet"
          >
            {item}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   2. PROJECTS — Alternating Laptop Mockups (2rem title, 1.2rem desc)
   ───────────────────────────────────────────────────────── */
export function ProjectsLaptops() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-14 lg:space-y-20">
      {resumeData.projects.map((project, index) => {
        const reverse = index % 2 === 1;
        return (
          <motion.div
            key={project.id}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className={`flex flex-col ${
              reverse ? "lg:flex-row-reverse" : "lg:flex-row"
            } items-center gap-8 lg:gap-14`}
          >
            {/* Laptop Mockup */}
            <div className="w-full lg:w-[56%] group">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
                className="block"
              >
                <div className="relative rounded-t-2xl border border-white/20 bg-[#0B0D1F] p-2.5 sm:p-4 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
                  <div className="mb-2 flex items-center justify-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                  </div>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-void">
                    <Image
                      src={project.screenshot}
                      alt={`${project.title} screenshot`}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 92vw, 55vw"
                      className="object-cover object-top transition-[object-position] duration-[1800ms] ease-in-out group-hover:object-bottom"
                    />
                  </div>
                </div>
                <div className="mx-auto h-3.5 w-[104%] -ml-[2%] rounded-b-xl bg-gradient-to-b from-white/25 to-white/10 border border-t-0 border-white/15">
                  <div className="mx-auto h-1.5 w-20 rounded-b-md bg-void/60" />
                </div>
              </a>
            </div>

            {/* Project Details */}
            <div className="w-full lg:w-[44%] space-y-5">
              <span className="inline-block rounded-full bg-gradient-to-r from-violet/25 to-blue/25 border border-violet/35 px-3.5 py-1 text-xs font-bold tracking-wider uppercase text-white">
                Project 0{index + 1}
              </span>
              <h3 className="text-[1.5rem] sm:text-[2rem] font-bold text-ink leading-snug">
                {project.title}
              </h3>
              <p className="text-[1rem] sm:text-[1.2rem] leading-[1.7] text-muted">
                {project.description}
              </p>
              <ul className="flex flex-wrap gap-2.5" aria-label="Tech stack">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-sm font-medium text-ink"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-blue px-7 py-3 text-base font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition-opacity hover:opacity-90"
                >
                  <span>Visit Website</span>
                  <ArrowUpRight className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   3. SKILLS — Wide full 2x2 Phone Folders, 80px icons, 1.1rem labels
   ───────────────────────────────────────────────────────── */
function getSkillIcon(name: string) {
  const key = name.toLowerCase();
  if (key.includes("html") || key.includes("css") || key.includes("javascript")) {
    return <Code2 className="h-8 w-8 sm:h-9 sm:w-9" />;
  }
  if (key.includes("next")) return <Layers className="h-8 w-8 sm:h-9 sm:w-9" />;
  if (key.includes("responsive")) return <Globe className="h-8 w-8 sm:h-9 sm:w-9" />;
  if (key.includes("rest")) return <Server className="h-8 w-8 sm:h-9 sm:w-9" />;
  if (key.includes("mysql") || key.includes("supabase")) {
    return <Database className="h-8 w-8 sm:h-9 sm:w-9" />;
  }
  if (key.includes("git")) return <GitBranch className="h-8 w-8 sm:h-9 sm:w-9" />;
  if (key.includes("seo")) return <Search className="h-8 w-8 sm:h-9 sm:w-9" />;
  if (key.includes("testing")) return <Wrench className="h-8 w-8 sm:h-9 sm:w-9" />;
  if (key.includes("claude") || key.includes("chatgpt") || key.includes("antigravity") || key.includes("cursor")) {
    return <Sparkles className="h-8 w-8 sm:h-9 sm:w-9" />;
  }
  return <Cpu className="h-8 w-8 sm:h-9 sm:w-9" />;
}

export function SkillsPhone() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="w-full rounded-[2rem] border border-white/20 bg-black/45 p-4 sm:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)] backdrop-blur-xl"
    >
      {/* Phone notch bar */}
      <div className="mb-5 flex items-center justify-between px-3 pt-1 text-sm font-medium text-muted">
        <span>Skills OS</span>
        <span className="h-4 w-24 rounded-full bg-void border border-white/10" />
        <span className="inline-flex items-center gap-1.5">
          <Terminal className="h-4 w-4 text-violet" />
          <span>100%</span>
        </span>
      </div>

      {/* Wide 2x2 folders grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resumeData.skills.map((folder, fIdx) => (
          <div
            key={folder.group}
            className="glass-card rounded-3xl p-6 sm:p-7"
          >
            <h3 className="mb-6 text-lg sm:text-xl font-extrabold tracking-wide uppercase bg-gradient-to-r from-violet to-blue bg-clip-text text-transparent">
              {folder.group}
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-6">
              {folder.items.map((skill, sIdx) => (
                <motion.div
                  key={skill}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.72 }
                  }
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { rotate: [-4, 4, -3, 3, 0], scale: 1.06 }
                  }
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: fIdx * 0.06 + sIdx * 0.04,
                    ease: "easeOut",
                  }}
                  className="flex flex-col items-center gap-3 text-center cursor-default"
                >
                  <span
                    className={`inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl sm:rounded-3xl border border-white/15 shadow-lg text-white ${
                      (fIdx + sIdx) % 2 === 0
                        ? "bg-gradient-to-br from-violet/80 to-navy/90"
                        : "bg-gradient-to-br from-blue/80 to-navy/90"
                    }`}
                  >
                    {getSkillIcon(skill)}
                  </span>
                  <span className="text-[0.95rem] sm:text-[1.1rem] font-semibold leading-snug text-ink">
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Phone home bar */}
      <div className="mt-6 flex justify-center">
        <span className="h-1.5 w-32 rounded-full bg-white/25" />
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────
   4. INTERNSHIP — Bigger ID Card (2rem role, 1.25rem text)
   ───────────────────────────────────────────────────────── */
export function InternshipIdCard() {
  const shouldReduceMotion = useReducedMotion();
  const exp = resumeData.experience[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[410px_1fr] gap-10 lg:gap-14 items-center">
      {/* Bigger Hanging ID Card */}
      <div className="flex flex-col items-center">
        <motion.div
          initial={shouldReduceMotion ? { rotate: 0 } : { rotate: 10 }}
          whileInView={
            shouldReduceMotion
              ? { rotate: 0 }
              : { rotate: [10, -7, 4, -2, 0] }
          }
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          style={{ transformOrigin: "top center" }}
          className="flex flex-col items-center w-full max-w-[380px]"
        >
          <div className="h-14 w-3.5 bg-gradient-to-b from-violet via-blue to-violet rounded-b-sm shadow-md" />
          <div className="h-3.5 w-8 rounded-sm border border-white/25 bg-white/15" />

          <div className="glass-card mt-1 w-full overflow-hidden rounded-3xl border border-white/20 p-8 text-center">
            <div className="mx-auto mb-5 h-2 w-20 rounded-full bg-gradient-to-r from-violet to-blue" />
            <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-violet to-blue text-white shadow-lg">
              <Briefcase className="h-7 w-7" />
            </span>
            <p className="mt-4 text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-muted">
              Internship ID
            </p>
            <h3 className="mt-3 text-[1.5rem] sm:text-[2rem] font-extrabold text-ink leading-snug">
              {exp.role}
            </h3>
            <p className="mt-3 text-base sm:text-lg font-bold bg-gradient-to-r from-violet to-blue bg-clip-text text-transparent">
              {exp.company}
            </p>
            <p className="mt-1 text-sm sm:text-base text-muted">{exp.location}</p>
            <div className="mt-6 rounded-full bg-gradient-to-r from-violet to-blue px-5 py-2 text-sm sm:text-base font-bold text-white">
              {exp.period}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Responsibilities beside it (1.25rem) */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="glass-card rounded-3xl p-7 sm:p-10 space-y-6"
      >
        <p className="text-[1.05rem] sm:text-[1.25rem] leading-[1.75] text-ink">
          {exp.summary}
        </p>

        <div>
          <p className="text-[1.05rem] sm:text-[1.25rem] font-bold text-white">
            Key Responsibilities:
          </p>
          <ul className="mt-4 space-y-3.5 text-[1rem] sm:text-[1.25rem] leading-[1.7] text-muted list-disc pl-6">
            {exp.responsibilities.map((item, idx) => (
              <motion.li
                key={item}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.07, ease: "easeOut" }}
              >
                {item}
              </motion.li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   5. EDUCATION — Metro Route Track with Sleepers & Colourful Train
   ───────────────────────────────────────────────────────── */
function ColourfulTrain({ active }: { active: boolean }) {
  const wheelSpin = active
    ? { rotate: 360 }
    : undefined;

  return (
    <svg
      width="220"
      height="66"
      viewBox="0 0 220 66"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_6px_14px_rgba(0,0,0,0.65)]"
    >
      {/* Rising smoke puffs from chimney */}
      <motion.circle
        cx="196"
        cy="18"
        r="5"
        fill="rgba(255,255,255,0.65)"
        animate={active ? { cy: [18, 4], cx: [196, 186], opacity: [0.7, 0], scale: [0.8, 1.8] } : undefined}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeOut" }}
      />
      <motion.circle
        cx="194"
        cy="18"
        r="4"
        fill="rgba(220,230,255,0.55)"
        animate={active ? { cy: [18, 6], cx: [194, 180], opacity: [0.6, 0], scale: [0.7, 1.6] } : undefined}
        transition={{ duration: 1.4, delay: 0.55, repeat: Infinity, ease: "easeOut" }}
      />

      {/* Connectors */}
      <rect x="46" y="42" width="10" height="4" fill="#94A3B8" />
      <rect x="98" y="42" width="10" height="4" fill="#94A3B8" />
      <rect x="150" y="42" width="10" height="4" fill="#94A3B8" />

      {/* Coach 3: Blue */}
      <rect x="4" y="24" width="44" height="26" rx="4" fill="#3B82F6" />
      <rect x="4" y="21" width="44" height="4" rx="2" fill="#1D4ED8" />
      <rect x="10" y="29" width="10" height="9" rx="1.5" fill="#DBEAFE" />
      <rect x="24" y="29" width="10" height="9" rx="1.5" fill="#DBEAFE" />
      <motion.g style={{ transformOrigin: "14px 52px" }} animate={wheelSpin} transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}>
        <circle cx="14" cy="52" r="5" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.5" />
        <line x1="14" y1="47" x2="14" y2="57" stroke="#E2E8F0" strokeWidth="1" />
      </motion.g>
      <motion.g style={{ transformOrigin: "38px 52px" }} animate={wheelSpin} transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}>
        <circle cx="38" cy="52" r="5" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.5" />
        <line x1="38" y1="47" x2="38" y2="57" stroke="#E2E8F0" strokeWidth="1" />
      </motion.g>

      {/* Coach 2: Green */}
      <rect x="56" y="24" width="44" height="26" rx="4" fill="#22C55E" />
      <rect x="56" y="21" width="44" height="4" rx="2" fill="#15803D" />
      <rect x="62" y="29" width="10" height="9" rx="1.5" fill="#DCFCE7" />
      <rect x="76" y="29" width="10" height="9" rx="1.5" fill="#DCFCE7" />
      <motion.g style={{ transformOrigin: "66px 52px" }} animate={wheelSpin} transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}>
        <circle cx="66" cy="52" r="5" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.5" />
        <line x1="66" y1="47" x2="66" y2="57" stroke="#E2E8F0" strokeWidth="1" />
      </motion.g>
      <motion.g style={{ transformOrigin: "90px 52px" }} animate={wheelSpin} transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}>
        <circle cx="90" cy="52" r="5" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.5" />
        <line x1="90" y1="47" x2="90" y2="57" stroke="#E2E8F0" strokeWidth="1" />
      </motion.g>

      {/* Coach 1: Yellow */}
      <rect x="108" y="24" width="44" height="26" rx="4" fill="#FACC15" />
      <rect x="108" y="21" width="44" height="4" rx="2" fill="#CA8A04" />
      <rect x="114" y="29" width="10" height="9" rx="1.5" fill="#FEF9C3" />
      <rect x="128" y="29" width="10" height="9" rx="1.5" fill="#FEF9C3" />
      <motion.g style={{ transformOrigin: "118px 52px" }} animate={wheelSpin} transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}>
        <circle cx="118" cy="52" r="5" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.5" />
        <line x1="118" y1="47" x2="118" y2="57" stroke="#E2E8F0" strokeWidth="1" />
      </motion.g>
      <motion.g style={{ transformOrigin: "142px 52px" }} animate={wheelSpin} transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}>
        <circle cx="142" cy="52" r="5" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.5" />
        <line x1="142" y1="47" x2="142" y2="57" stroke="#E2E8F0" strokeWidth="1" />
      </motion.g>

      {/* Engine: Red */}
      <rect x="160" y="20" width="24" height="30" rx="4" fill="#EF4444" />
      <rect x="158" y="17" width="28" height="4" rx="2" fill="#B91C1C" />
      <rect x="180" y="28" width="28" height="22" rx="4" fill="#DC2626" />
      <rect x="192" y="17" width="8" height="12" rx="1.5" fill="#334155" />
      <rect x="165" y="25" width="12" height="10" rx="1.5" fill="#FEE2E2" />
      <circle cx="206" cy="39" r="3" fill="#FEF08A" />
      <polygon points="208,43 216,50 208,50" fill="#94A3B8" />
      <motion.g style={{ transformOrigin: "172px 52px" }} animate={wheelSpin} transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}>
        <circle cx="172" cy="52" r="5.5" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.5" />
        <line x1="172" y1="46.5" x2="172" y2="57.5" stroke="#E2E8F0" strokeWidth="1" />
      </motion.g>
      <motion.g style={{ transformOrigin: "198px 52px" }} animate={wheelSpin} transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}>
        <circle cx="198" cy="52" r="5.5" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.5" />
        <line x1="198" y1="46.5" x2="198" y2="57.5" stroke="#E2E8F0" strokeWidth="1" />
      </motion.g>
    </svg>
  );
}

export function EducationMetro() {
  const shouldReduceMotion = useReducedMotion();
  const routeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: routeRef,
    offset: ["start 85%", "end 30%"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    restDelta: 0.001,
  });

  // Steps pause smoothly at each of the 4 stations as you scroll
  const trainLeft = useTransform(
    smooth,
    [0, 0.16, 0.28, 0.44, 0.56, 0.72, 0.84, 1],
    ["0%", "2%", "26%", "28%", "52%", "54%", "76%", "78%"]
  );
  const trainTop = useTransform(smooth, [0, 1], ["4%", "92%"]);

  return (
    <div ref={routeRef} className="relative">
      {/* Desktop: Real track with sleepers + colourful train */}
      <div className="hidden lg:block relative mb-12 pt-14 pb-4">
        {/* Track sleepers */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-2 h-3 flex justify-between px-1"
        >
          {Array.from({ length: 46 }).map((_, i) => (
            <span
              key={i}
              className="h-3 w-1.5 rounded-[1px] bg-amber-900/70"
            />
          ))}
        </div>
        {/* Rails */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[18px] h-[2px] bg-slate-400/70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[12px] h-[2px] bg-slate-500/50"
        />
        <motion.div
          aria-hidden="true"
          className="absolute left-0 bottom-[18px] h-[3px] w-full origin-left bg-gradient-to-r from-violet to-blue"
          style={{ scaleX: shouldReduceMotion ? 1 : smooth }}
        />

        {/* Colourful moving train */}
        <motion.div
          style={{ left: shouldReduceMotion ? "28%" : trainLeft }}
          className="absolute bottom-[10px] z-10"
        >
          <ColourfulTrain active={!shouldReduceMotion} />
        </motion.div>
      </div>

      {/* Mobile: vertical track with moving marker */}
      <div className="lg:hidden absolute top-4 bottom-4 left-4 w-1.5 rounded-full bg-white/15">
        <motion.div
          aria-hidden="true"
          style={{ top: shouldReduceMotion ? "40%" : trainTop }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-gradient-to-r from-red-500 via-yellow-400 to-blue-500 ring-2 ring-white shadow-lg"
        />
      </div>

      {/* Bigger Station Cards (1.5rem title, 1.15rem details) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 pl-12 lg:pl-0">
        {resumeData.education.map((edu, idx) => (
          <motion.div
            key={`${edu.degree}-${edu.period}`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.08, ease: "easeOut" }}
            className="glass-card relative flex flex-col justify-between rounded-2xl p-6 sm:p-7"
          >
            {/* Station dot */}
            <span
              aria-hidden="true"
              className="hidden lg:block mx-auto -mt-10 mb-5 h-5 w-5 rounded-full bg-gradient-to-r from-violet to-blue ring-4 ring-void"
            />
            <span
              aria-hidden="true"
              className="lg:hidden absolute -left-[38px] top-8 h-3.5 w-3.5 rounded-full bg-gradient-to-r from-violet to-blue ring-4 ring-void"
            />

            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-violet">
                <GraduationCap className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-[1.25rem] sm:text-[1.5rem] font-bold text-ink leading-snug">
                {edu.degree}
              </h3>
              <p className="mt-2 text-[0.98rem] sm:text-[1.15rem] leading-relaxed text-muted">
                {edu.institution}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[0.95rem] sm:text-[1.15rem]">
              <span className="font-medium text-muted">{edu.period}</span>
              <span className="rounded-full bg-gradient-to-r from-violet to-blue px-3.5 py-1 text-sm font-bold text-white">
                {edu.grade}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   6. CONTACT — Bigger Chat Window (max 1000px), 1.3rem messages
   ───────────────────────────────────────────────────────── */
export function ContactChat() {
  const shouldReduceMotion = useReducedMotion();

  const replyLinks = [
    {
      label: resumeData.contact.email,
      sub: "Email",
      href: `mailto:${resumeData.contact.email}`,
      external: false,
      icon: <Mail className="h-5 w-5" />,
    },
    {
      label: resumeData.contact.phone,
      sub: "Phone",
      href: resumeData.contact.phoneHref,
      external: false,
      icon: <Phone className="h-5 w-5" />,
    },
    {
      label: "linkedin.com/in/sathana28",
      sub: "LinkedIn",
      href: resumeData.contact.linkedin,
      external: true,
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      ),
    },
    {
      label: "github.com/Sathana2",
      sub: "GitHub",
      href: resumeData.contact.github,
      external: true,
      icon: (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="h-5 w-5"
        >
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      ),
    },
  ];

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="glass-card mx-auto w-full max-w-[1000px] overflow-hidden rounded-3xl border border-white/15"
    >
      {/* Chat header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-black/35 px-6 py-5">
        <div className="flex items-center gap-4">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-violet to-blue text-sm font-extrabold text-white">
            {resumeData.initials}
          </span>
          <div>
            <p className="text-base sm:text-xl font-bold text-ink">
              {resumeData.name}
            </p>
            <p className="text-xs sm:text-sm text-muted flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-violet" />
              <span>{resumeData.contact.location}</span>
            </p>
          </div>
        </div>
        <MessageSquare className="h-6 w-6 text-violet" />
      </div>

      {/* Messages area (1.3rem) */}
      <div className="space-y-5 p-6 sm:p-10">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/10 px-5 py-4 text-[1.05rem] sm:text-[1.3rem] leading-relaxed text-ink"
        >
          {resumeData.name} — {resumeData.headline}
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.12, ease: "easeOut" }}
          className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/10 px-5 py-4 text-[1.05rem] sm:text-[1.3rem] leading-relaxed text-muted"
        >
          Languages: {resumeData.languages.join(", ")}
        </motion.div>

        {/* Large tappable reply buttons */}
        <div className="pt-3 flex flex-col items-end gap-3">
          {replyLinks.map((item, idx) => (
            <motion.a
              key={item.sub}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.22 + idx * 0.08, ease: "easeOut" }}
              className="group inline-flex max-w-full items-center gap-3.5 rounded-2xl rounded-tr-sm bg-gradient-to-r from-violet/85 to-blue/85 px-6 py-3.5 text-[1rem] sm:text-[1.2rem] font-semibold text-white shadow-lg transition-opacity hover:opacity-90"
            >
              <span className="shrink-0">{item.icon}</span>
              <span className="truncate">{item.label}</span>
              <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
