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
  TrainFront,
  Wrench,
} from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { resumeData } from "../../data/resume";

/* ─────────────────────────────────────────────────────────
   1. ABOUT — Code Editor Window with tabs & typing cursor
   ───────────────────────────────────────────────────────── */
const ABOUT_HIGHLIGHTS = [
  "3 Live Projects",
  "MCA CGPA 8.6",
  "React & Next.js",
];

const EDITOR_TABS = [
  { id: "about.md", label: "about.md" },
  { id: "stack.txt", label: "stack.txt" },
  { id: "role.txt", label: "role.txt" },
] as const;

export function AboutEditor() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<(typeof EDITOR_TABS)[number]["id"]>("about.md");

  return (
    <div className="space-y-6">
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.16 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="glass-card overflow-hidden rounded-2xl border border-white/15"
      >
        {/* Editor top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-black/35 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-violet/80" />
            <span className="h-3 w-3 rounded-full bg-blue/80" />
            <span className="h-3 w-3 rounded-full bg-white/30" />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto">
            {EDITOR_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-gradient-to-r from-violet/30 to-blue/30 text-white border border-violet/40"
                      : "text-muted hover:text-white border border-transparent"
                  }`}
                >
                  <FileCode2 className="h-3.5 w-3.5 text-violet" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Editor body */}
        <div className="p-5 sm:p-8 font-mono text-sm sm:text-base leading-[1.75] text-ink">
          <div className="space-y-4">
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
                  className="hidden sm:inline-block w-6 shrink-0 select-none text-right text-xs pt-1 text-muted/50"
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="min-w-0 whitespace-normal break-words font-sans text-[1rem] sm:text-[1.12rem] leading-[1.75] text-ink/95">
                  {paragraph}
                  {idx === resumeData.about.paragraphs.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`ml-1 inline-block h-[1.15em] w-[2px] align-middle bg-gradient-to-b from-violet to-blue ${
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

      {/* Highlight boxes below */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {ABOUT_HIGHLIGHTS.map((item, idx) => (
          <motion.div
            key={item}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.16 }}
            transition={{ duration: 0.4, delay: 0.08 + idx * 0.08, ease: "easeOut" }}
            className="glass-card rounded-2xl px-6 py-4 text-center text-[1.05rem] font-bold text-ink border-t-2 border-t-violet"
          >
            {item}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   2. PROJECTS — Alternating Laptop Mockups with scroll-on-hover screenshot
   ───────────────────────────────────────────────────────── */
export function ProjectsLaptops() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="space-y-12 lg:space-y-16">
      {resumeData.projects.map((project, index) => {
        const reverse = index % 2 === 1;
        return (
          <motion.div
            key={project.id}
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 30 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className={`flex flex-col ${
              reverse ? "lg:flex-row-reverse" : "lg:flex-row"
            } items-center gap-8 lg:gap-12`}
          >
            {/* Laptop Mockup */}
            <div className="w-full lg:w-[58%] group">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
                className="block"
              >
                {/* Lid / Screen bezel */}
                <div className="relative rounded-t-2xl border border-white/20 bg-[#0B0D1F] p-2.5 sm:p-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.6)]">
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
                {/* Laptop base */}
                <div className="mx-auto h-3.5 w-[104%] -ml-[2%] rounded-b-xl bg-gradient-to-b from-white/25 to-white/10 border border-t-0 border-white/15">
                  <div className="mx-auto h-1.5 w-20 rounded-b-md bg-void/60" />
                </div>
              </a>
            </div>

            {/* Project Details */}
            <div className="w-full lg:w-[42%] space-y-4">
              <span className="inline-block rounded-full bg-gradient-to-r from-violet/25 to-blue/25 border border-violet/35 px-3 py-1 text-xs font-bold tracking-wider uppercase text-white">
                Project 0{index + 1}
              </span>
              <h3 className="text-[1.6rem] sm:text-[1.9rem] font-bold text-ink leading-snug">
                {project.title}
              </h3>
              <p className="text-[1rem] sm:text-[1.1rem] leading-[1.65] text-muted">
                {project.description}
              </p>
              <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs sm:text-sm font-medium text-ink"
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
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-blue px-6 py-2.5 text-sm sm:text-base font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.35)] transition-opacity hover:opacity-90"
                >
                  <span>Visit Website</span>
                  <ArrowUpRight className="h-4 w-4" />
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
   3. SKILLS — Phone-style Screen with App Icons in Folders
   ───────────────────────────────────────────────────────── */
function getSkillIcon(name: string) {
  const key = name.toLowerCase();
  if (key.includes("html") || key.includes("css") || key.includes("javascript")) {
    return <Code2 className="h-5 w-5" />;
  }
  if (key.includes("next")) return <Layers className="h-5 w-5" />;
  if (key.includes("responsive")) return <Globe className="h-5 w-5" />;
  if (key.includes("rest")) return <Server className="h-5 w-5" />;
  if (key.includes("mysql") || key.includes("supabase")) {
    return <Database className="h-5 w-5" />;
  }
  if (key.includes("git")) return <GitBranch className="h-5 w-5" />;
  if (key.includes("seo")) return <Search className="h-5 w-5" />;
  if (key.includes("testing")) return <Wrench className="h-5 w-5" />;
  if (key.includes("claude") || key.includes("chatgpt") || key.includes("antigravity") || key.includes("cursor")) {
    return <Sparkles className="h-5 w-5" />;
  }
  return <Cpu className="h-5 w-5" />;
}

export function SkillsPhone() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="mx-auto w-full max-w-[960px] rounded-[2.2rem] border border-white/20 bg-black/45 p-3 sm:p-4 shadow-[0_24px_70px_rgba(0,0,0,0.65)] backdrop-blur-xl"
    >
      {/* Phone notch bar */}
      <div className="mb-4 flex items-center justify-between px-4 pt-1 text-xs font-medium text-muted">
        <span>Skills OS</span>
        <span className="h-4 w-20 rounded-full bg-void border border-white/10" />
        <span className="inline-flex items-center gap-1">
          <Terminal className="h-3.5 w-3.5 text-violet" />
          <span>100%</span>
        </span>
      </div>

      {/* App folders grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {resumeData.skills.map((folder, fIdx) => (
          <div
            key={folder.group}
            className="glass-card rounded-3xl p-5"
          >
            <h3 className="mb-4 text-sm sm:text-base font-bold tracking-wide uppercase bg-gradient-to-r from-violet to-blue bg-clip-text text-transparent">
              {folder.group}
            </h3>

            <div className="grid grid-cols-3 gap-3">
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
                  className="flex flex-col items-center gap-2 text-center cursor-default"
                >
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 shadow-md text-white ${
                      (fIdx + sIdx) % 2 === 0
                        ? "bg-gradient-to-br from-violet/75 to-navy/85"
                        : "bg-gradient-to-br from-blue/75 to-navy/85"
                    }`}
                  >
                    {getSkillIcon(skill)}
                  </span>
                  <span className="text-[0.72rem] sm:text-xs font-medium leading-tight text-ink/90">
                    {skill}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Phone home bar */}
      <div className="mt-5 flex justify-center">
        <span className="h-1.5 w-28 rounded-full bg-white/25" />
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────
   4. INTERNSHIP — Company ID Card on Lanyard swinging once
   ───────────────────────────────────────────────────────── */
export function InternshipIdCard() {
  const shouldReduceMotion = useReducedMotion();
  const exp = resumeData.experience[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8 lg:gap-12 items-center">
      {/* Hanging ID Card */}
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
          className="flex flex-col items-center w-full max-w-[300px]"
        >
          {/* Lanyard strap */}
          <div className="h-12 w-3 bg-gradient-to-b from-violet via-blue to-violet rounded-b-sm shadow-md" />
          <div className="h-3 w-7 rounded-sm border border-white/25 bg-white/15" />

          {/* ID Card Body */}
          <div className="glass-card mt-1 w-full overflow-hidden rounded-2xl border border-white/20 p-6 text-center">
            <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r from-violet to-blue" />
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-violet to-blue text-white shadow-lg">
              <Briefcase className="h-5 w-5" />
            </span>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-muted">
              Internship ID
            </p>
            <h3 className="mt-2 text-xl font-bold text-ink leading-snug">
              {exp.role}
            </h3>
            <p className="mt-2 text-sm font-semibold bg-gradient-to-r from-violet to-blue bg-clip-text text-transparent">
              {exp.company}
            </p>
            <p className="mt-1 text-xs text-muted">{exp.location}</p>
            <div className="mt-5 rounded-full bg-gradient-to-r from-violet to-blue px-4 py-1.5 text-xs font-bold text-white">
              {exp.period}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Responsibilities beside it */}
      <motion.div
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="glass-card rounded-3xl p-6 sm:p-8 space-y-5"
      >
        <p className="text-[1.05rem] sm:text-[1.15rem] leading-[1.7] text-ink">
          {exp.summary}
        </p>

        <div>
          <p className="text-sm sm:text-base font-bold text-white">
            Key Responsibilities:
          </p>
          <ul className="mt-3 space-y-2.5 text-[0.98rem] sm:text-[1.05rem] leading-[1.65] text-muted list-disc pl-5">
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
   5. EDUCATION — Metro Route Line with scrolling Train
   ───────────────────────────────────────────────────────── */
export function EducationMetro() {
  const shouldReduceMotion = useReducedMotion();
  const routeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: routeRef,
    offset: ["start 80%", "end 35%"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });
  const trainLeft = useTransform(smooth, [0, 1], ["4%", "92%"]);
  const trainTop = useTransform(smooth, [0, 1], ["2%", "92%"]);

  return (
    <div ref={routeRef} className="relative">
      {/* Desktop horizontal metro line */}
      <div className="hidden lg:block relative mb-10 h-10">
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/15" />
        <motion.div
          className="absolute left-0 top-1/2 h-1 w-full -translate-y-1/2 origin-left rounded-full bg-gradient-to-r from-violet to-blue"
          style={{ scaleX: shouldReduceMotion ? 1 : smooth }}
        />
        {/* Moving metro train marker */}
        <motion.div
          aria-hidden="true"
          style={{ left: shouldReduceMotion ? "50%" : trainLeft }}
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-violet to-blue text-white shadow-[0_0_20px_rgba(37,99,235,0.85)]"
        >
          <TrainFront className="h-4 w-4" />
        </motion.div>
      </div>

      {/* Mobile vertical metro line */}
      <div className="lg:hidden absolute top-4 bottom-4 left-4 w-1 rounded-full bg-white/15">
        <motion.div
          aria-hidden="true"
          style={{ top: shouldReduceMotion ? "50%" : trainTop }}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-violet to-blue text-white shadow-[0_0_16px_rgba(37,99,235,0.8)]"
        >
          <TrainFront className="h-4 w-4" />
        </motion.div>
      </div>

      {/* Station Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 pl-12 lg:pl-0">
        {resumeData.education.map((edu, idx) => (
          <motion.div
            key={`${edu.degree}-${edu.period}`}
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.4, delay: idx * 0.08, ease: "easeOut" }}
            className="glass-card relative flex flex-col justify-between rounded-2xl p-5"
          >
            {/* Station dot */}
            <span
              aria-hidden="true"
              className="hidden lg:block mx-auto -mt-8 mb-4 h-4 w-4 rounded-full bg-gradient-to-r from-violet to-blue ring-4 ring-void"
            />
            <span
              aria-hidden="true"
              className="lg:hidden absolute -left-[39px] top-7 h-3.5 w-3.5 rounded-full bg-gradient-to-r from-violet to-blue ring-4 ring-void"
            />

            <div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-violet">
                <GraduationCap className="h-4 w-4" />
              </span>
              <h3 className="mt-3 text-lg font-bold text-ink leading-snug">
                {edu.degree}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {edu.institution}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs sm:text-sm">
              <span className="font-medium text-muted">{edu.period}</span>
              <span className="rounded-full bg-gradient-to-r from-violet to-blue px-3 py-1 text-xs font-bold text-white">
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
   6. CONTACT — Chat Window with tappable replies
   ───────────────────────────────────────────────────────── */
export function ContactChat() {
  const shouldReduceMotion = useReducedMotion();

  const replyLinks = [
    {
      label: resumeData.contact.email,
      sub: "Email",
      href: `mailto:${resumeData.contact.email}`,
      external: false,
      icon: <Mail className="h-4 w-4" />,
    },
    {
      label: resumeData.contact.phone,
      sub: "Phone",
      href: resumeData.contact.phoneHref,
      external: false,
      icon: <Phone className="h-4 w-4" />,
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
          className="h-4 w-4"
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
          className="h-4 w-4"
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
      className="glass-card mx-auto w-full max-w-[780px] overflow-hidden rounded-3xl border border-white/15"
    >
      {/* Chat header */}
      <div className="flex items-center justify-between border-b border-white/10 bg-black/35 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-violet to-blue text-xs font-extrabold text-white">
            {resumeData.initials}
          </span>
          <div>
            <p className="text-sm sm:text-base font-bold text-ink">
              {resumeData.name}
            </p>
            <p className="text-xs text-muted flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-violet" />
              <span>{resumeData.contact.location}</span>
            </p>
          </div>
        </div>
        <MessageSquare className="h-5 w-5 text-violet" />
      </div>

      {/* Messages area */}
      <div className="space-y-4 p-5 sm:p-7">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/10 px-4 py-3 text-sm sm:text-base text-ink"
        >
          {resumeData.name} — {resumeData.headline}
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.12, ease: "easeOut" }}
          className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white/10 px-4 py-3 text-sm sm:text-base text-muted"
        >
          Languages: {resumeData.languages.join(", ")}
        </motion.div>

        {/* Tappable replies */}
        <div className="pt-2 flex flex-col items-end gap-2.5">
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
              className="group inline-flex max-w-full items-center gap-3 rounded-2xl rounded-tr-sm bg-gradient-to-r from-violet/85 to-blue/85 px-4 py-2.5 text-sm sm:text-base font-semibold text-white shadow-md transition-opacity hover:opacity-90"
            >
              <span className="shrink-0">{item.icon}</span>
              <span className="truncate">{item.label}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
