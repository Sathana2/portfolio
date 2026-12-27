"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Briefcase,
  Download,
  GraduationCap,
  Languages,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { resumeData } from "../../data/resume";
import { ArchPhoto } from "./ArchPhoto";
import { CursorGlow } from "./CursorGlow";
import { HangingCelestials } from "./HangingCelestials";
import { ProjectCard } from "./ProjectCard";
import { RibbonIntro } from "./RibbonIntro";
import { SilkShaderBackground } from "./SilkShaderBackground";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "internship", label: "Internship" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const ABOUT_HIGHLIGHTS = [
  "3 Live Projects",
  "MCA CGPA 8.6",
  "React & Next.js",
];

function TopScrollProgress() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-gradient-to-r from-violet to-blue"
    />
  );
}

function GlowingScrollPath({
  targetRef,
}: {
  targetRef: React.RefObject<HTMLElement | null>;
}) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 80%", "end 65%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-1 bottom-1 left-0 w-3"
    >
      <svg
        className="h-full w-full overflow-visible"
        viewBox="0 0 12 300"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="vb-path-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <line
          x1="6"
          y1="0"
          x2="6"
          y2="300"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="2"
        />
        <motion.line
          x1="6"
          y1="0"
          x2="6"
          y2="300"
          stroke="url(#vb-path-grad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{
            pathLength: shouldReduceMotion ? 1 : smoothProgress,
            filter: "drop-shadow(0 0 8px rgba(124, 58, 237, 0.7))",
          }}
        />
      </svg>
    </div>
  );
}

export function PortfolioClient() {
  const shouldReduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState("hero");
  const respRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ids = ["hero", ...NAV_ITEMS.map((item) => item.id)];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const vp = { once: false, amount: 0.16 } as const;

  const slideLeft = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, x: -36, filter: "blur(6px)" },
          whileInView: { opacity: 1, x: 0, filter: "blur(0px)" },
          viewport: vp,
          transition: { duration: 0.45, delay, ease: "easeOut" as const },
        };

  const slideRight = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, x: 36, filter: "blur(6px)" },
          whileInView: { opacity: 1, x: 0, filter: "blur(0px)" },
          viewport: vp,
          transition: { duration: 0.45, delay, ease: "easeOut" as const },
        };

  const sweepUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 22, filter: "blur(5px)" },
          whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
          viewport: vp,
          transition: { duration: 0.45, delay, ease: "easeOut" as const },
        };

  const popIn = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, scale: 0.85, filter: "blur(5px)" },
          whileInView: { opacity: 1, scale: 1, filter: "blur(0px)" },
          viewport: vp,
          transition: {
            duration: 0.45,
            delay,
            ease: [0.22, 1.2, 0.36, 1] as const,
          },
        };

  const zoomAlternate = (idx: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: {
            opacity: 0,
            x: idx % 2 === 0 ? -36 : 36,
            scale: 0.9,
            filter: "blur(6px)",
          },
          whileInView: {
            opacity: 1,
            x: 0,
            scale: 1,
            filter: "blur(0px)",
          },
          viewport: vp,
          transition: {
            duration: 0.45,
            delay: idx * 0.08,
            ease: "easeOut" as const,
          },
        };

  const zoomIn = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, scale: 0.88, filter: "blur(6px)" },
          whileInView: { opacity: 1, scale: 1, filter: "blur(0px)" },
          viewport: vp,
          transition: { duration: 0.45, delay, ease: "easeOut" as const },
        };

  const bounceUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 40, filter: "blur(5px)" },
          whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
          viewport: vp,
          transition: {
            duration: 0.45,
            delay,
            ease: [0.34, 1.45, 0.64, 1] as const,
          },
        };

  return (
    <div className="relative min-h-screen bg-void text-ink">
      <TopScrollProgress />
      <RibbonIntro />
      <SilkShaderBackground />
      <CursorGlow />

      {/* 1. NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-void/75 backdrop-blur-xl">
        <div className="mx-auto flex w-[90%] max-w-[1500px] items-center justify-between py-4">
          <a
            href="#hero"
            className="flex items-center gap-3 text-[1.1rem] font-bold text-ink"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-violet to-blue text-xs font-extrabold tracking-wider text-white shadow-[0_0_18px_rgba(124,58,237,0.5)]">
              {resumeData.initials}
            </span>
            <span className="hidden sm:inline">{resumeData.name}</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-4 sm:gap-7 text-sm sm:text-[1.1rem] font-semibold"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-1 transition-colors ${
                    item.id === "internship"
                      ? "hidden sm:inline-block"
                      : item.id === "education"
                        ? "hidden md:inline-block"
                        : "inline-block"
                  } ${
                    isActive
                      ? "bg-gradient-to-r from-violet to-blue bg-clip-text text-transparent"
                      : "text-muted hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-violet to-blue" />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="relative z-10 overflow-x-clip">
        {/* 2. HERO (centered, fits one screen) */}
        <section
          id="hero"
          className="relative overflow-hidden min-h-[calc(100vh-65px)] flex flex-col items-center justify-center py-6 px-5 sm:px-8 text-center"
        >
          <HangingCelestials />

          <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center justify-center">
            <ArchPhoto
              src={resumeData.photo.src}
              alt={resumeData.photo.alt}
            />

            <motion.h1
              initial={
                shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: shouldReduceMotion ? 0 : 1.02,
                ease: "easeOut",
              }}
              className="mt-4 font-bricolage font-extrabold text-[clamp(2rem,4vw,3.5rem)] leading-[1.1] tracking-tight name-silk-gradient lg:whitespace-nowrap"
            >
              Hi, I&apos;m {resumeData.name}
            </motion.h1>

            <motion.p
              initial={
                shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : 1.22,
                ease: "easeOut",
              }}
              className="mt-2.5 text-[clamp(1.15rem,1.4vw,1.5rem)] leading-[1.5] font-semibold text-muted"
            >
              {resumeData.headline}
            </motion.p>

            <motion.div
              initial={
                shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: shouldReduceMotion ? 0 : 1.42,
                ease: "easeOut",
              }}
              className="mt-6 flex flex-wrap items-center justify-center gap-4"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet to-blue px-7 py-3 text-[1.05rem] font-semibold text-white shadow-[0_12px_30px_rgba(37,99,235,0.38)] transition-opacity hover:opacity-90"
              >
                <span>{resumeData.buttons.viewProjects}</span>
                <ArrowDownRight className="h-5 w-5" />
              </a>

              <a
                href="/resume.pdf"
                download="Sathana_Sri_R_Resume.pdf"
                className="glass-card inline-flex items-center gap-2 rounded-full px-7 py-3 text-[1.05rem] font-semibold text-ink transition-colors hover:border-blue/60"
              >
                <Download className="h-5 w-5 text-violet" />
                <span>{resumeData.buttons.downloadResume}</span>
              </a>
            </motion.div>
          </div>
        </section>

        {/* 3. ABOUT */}
        <section
          id="about"
          className="min-h-screen flex flex-col justify-center py-20 sm:py-24 overflow-x-clip"
        >
          <div className="mx-auto w-[90%] max-w-[1500px]">
            <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-start">
              <div className="w-full lg:w-[35%] space-y-6">
                <motion.div {...slideLeft(0)}>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-violet">
                    01 / Profile
                  </p>
                  <h2 className="mt-2 text-[clamp(3rem,5vw,5rem)] font-extrabold leading-[1.05] heading-gradient">
                    {resumeData.about.heading}
                  </h2>
                </motion.div>

                <div className="grid grid-cols-1 gap-4">
                  {ABOUT_HIGHLIGHTS.map((item, idx) => (
                    <motion.div
                      key={item}
                      {...popIn(0.08 + idx * 0.08)}
                      className="glass-card rounded-2xl px-6 py-4 text-[1.1rem] font-bold text-ink border-l-4 border-l-violet"
                    >
                      {item}
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                {...slideRight(0.08)}
                className="glass-card w-full lg:w-[65%] rounded-3xl p-8 sm:p-10 space-y-5"
              >
                {resumeData.about.paragraphs.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    {...sweepUp(0.12 + idx * 0.08)}
                    className="text-[clamp(1.15rem,1.4vw,1.5rem)] leading-[1.7] text-ink"
                  >
                    {paragraph}
                  </motion.p>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* 4. PROJECTS */}
        <section
          id="projects"
          className="scroll-mt-20 min-h-[calc(100vh-80px)] flex flex-col justify-center py-12 sm:py-16 overflow-x-clip"
        >
          <div className="mx-auto w-[90%] max-w-[1500px]">
            <motion.div {...slideLeft(0)}>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue">
                02 / Work
              </p>
              <h2 className="mt-1.5 text-[2.5rem] font-extrabold leading-[1.1] heading-gradient">
                Projects
              </h2>
            </motion.div>

            <div className="mt-7 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {resumeData.projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 5. SKILLS */}
        <section
          id="skills"
          className="min-h-screen flex flex-col justify-center py-20 sm:py-24 overflow-x-clip"
        >
          <div className="mx-auto w-[90%] max-w-[1500px]">
            <motion.div {...slideLeft(0)}>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-violet">
                03 / Capabilities
              </p>
              <h2 className="mt-2 text-[clamp(3rem,5vw,5rem)] font-extrabold leading-[1.05] heading-gradient">
                Skills
              </h2>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">
              {resumeData.skills.map((category, idx) => (
                <motion.div
                  key={category.group}
                  {...slideRight(idx * 0.08)}
                  className="glass-card rounded-3xl p-7 sm:p-9"
                >
                  <h3 className="text-[1.8rem] font-bold leading-snug bg-gradient-to-r from-violet to-blue bg-clip-text text-transparent">
                    {category.group}
                  </h3>
                  <ul className="mt-6 flex flex-wrap gap-3">
                    {category.items.map((item, chipIdx) => (
                      <motion.li
                        key={item}
                        {...(shouldReduceMotion
                          ? {}
                          : {
                              initial: { opacity: 0, scale: 0.72 },
                              whileInView: { opacity: 1, scale: 1 },
                              viewport: vp,
                              transition: {
                                duration: 0.35,
                                delay: idx * 0.08 + chipIdx * 0.04,
                                ease: [0.22, 1.2, 0.36, 1] as const,
                              },
                            })}
                        className="rounded-full border border-white/15 bg-white/8 px-4 py-2 text-[1.1rem] font-medium text-ink"
                      >
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. INTERNSHIP */}
        <section
          id="internship"
          className="min-h-screen flex flex-col justify-center py-20 sm:py-24 overflow-x-clip"
        >
          <div className="mx-auto w-[90%] max-w-[1500px]">
            <motion.div {...slideLeft(0)}>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue">
                04 / Experience
              </p>
              <h2 className="mt-2 text-[clamp(3rem,5vw,5rem)] font-extrabold leading-[1.05] heading-gradient">
                Internship
              </h2>
            </motion.div>

            <div className="mt-10 space-y-6">
              {resumeData.experience.map((exp, idx) => (
                <motion.div
                  key={`${exp.company}-${exp.period}`}
                  {...slideRight(idx * 0.08)}
                  className="glass-card relative rounded-3xl p-7 sm:p-10"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-[36%_64%] gap-8 items-start">
                    {/* Left: Title, Company, Dates */}
                    <div className="space-y-4">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-violet">
                        <Briefcase className="h-5 w-5" />
                      </span>

                      <h3 className="text-[1.8rem] font-bold text-ink leading-snug">
                        {exp.role}
                      </h3>

                      <p className="text-[clamp(1.15rem,1.4vw,1.5rem)] leading-[1.7] font-semibold text-muted">
                        {exp.company} | {exp.location}
                      </p>

                      <span className="inline-block rounded-full bg-gradient-to-r from-violet to-blue px-4 py-1.5 text-[1.1rem] font-semibold text-white">
                        {exp.period}
                      </span>
                    </div>

                    {/* Right: Summary & Responsibilities with drawing line beside points */}
                    <div className="space-y-5 lg:border-l lg:border-white/12 lg:pl-8">
                      <p className="text-[clamp(1.15rem,1.4vw,1.5rem)] leading-[1.7] text-ink">
                        {exp.summary}
                      </p>

                      <div>
                        <p className="text-[1.1rem] font-bold text-ink">
                          Key Responsibilities:
                        </p>
                        <div ref={respRef} className="relative mt-4 pl-7">
                          <GlowingScrollPath targetRef={respRef} />
                          <ul className="space-y-3 text-[clamp(1.15rem,1.4vw,1.5rem)] leading-[1.7] text-muted">
                            {exp.responsibilities.map((item, rIdx) => (
                              <motion.li
                                key={item}
                                {...slideRight(0.08 + rIdx * 0.08)}
                                className="relative"
                              >
                                <span
                                  aria-hidden="true"
                                  className="absolute -left-[25px] top-3 h-2.5 w-2.5 rounded-full bg-gradient-to-r from-violet to-blue shadow-[0_0_10px_rgba(37,99,235,0.8)]"
                                />
                                {item}
                              </motion.li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. EDUCATION */}
        <section
          id="education"
          className="min-h-screen flex flex-col justify-center py-20 sm:py-24 overflow-x-clip"
        >
          <div className="mx-auto w-[90%] max-w-[1500px]">
            <motion.div {...slideLeft(0)}>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-violet">
                05 / Academics
              </p>
              <h2 className="mt-2 text-[clamp(3rem,5vw,5rem)] font-extrabold leading-[1.05] heading-gradient">
                Education
              </h2>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">
              {resumeData.education.map((edu, idx) => (
                <motion.div
                  key={`${edu.degree}-${edu.period}`}
                  {...zoomAlternate(idx)}
                  className="glass-card flex flex-col justify-between rounded-3xl p-7 sm:p-9"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-violet">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-[1.8rem] font-bold text-ink leading-snug">
                        {edu.degree}
                      </h3>
                      <p className="mt-2 text-[clamp(1.15rem,1.4vw,1.5rem)] leading-[1.7] text-muted">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-[1.1rem] font-medium text-muted">
                      {edu.period}
                    </span>
                    <span className="rounded-full bg-gradient-to-r from-violet to-blue px-4 py-1.5 text-[1.1rem] font-bold text-white">
                      {edu.grade}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. CONTACT */}
        <footer
          id="contact"
          className="min-h-screen flex flex-col justify-center py-20 sm:py-24 overflow-x-clip"
        >
          <div className="mx-auto w-[90%] max-w-[1500px]">
            <motion.div {...zoomIn(0)}>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue">
                06 / Contact
              </p>
              <h2 className="mt-2 text-[clamp(3rem,5vw,5rem)] font-extrabold leading-[1.05] heading-gradient">
                Contact
              </h2>
              <div className="mt-4 flex flex-wrap items-center gap-6 text-[clamp(1.15rem,1.4vw,1.5rem)] leading-[1.7] text-muted">
                <span className="inline-flex items-center gap-2.5">
                  <MapPin className="h-5 w-5 text-violet" />
                  <span>{resumeData.contact.location}</span>
                </span>
                <span className="inline-flex items-center gap-2.5">
                  <Languages className="h-5 w-5 text-blue" />
                  <span>Languages: {resumeData.languages.join(", ")}</span>
                </span>
              </div>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email Card */}
              <motion.a
                {...bounceUp(0)}
                href={`mailto:${resumeData.contact.email}`}
                className="glass-card group flex items-center justify-between gap-4 rounded-3xl p-7 sm:p-9 transition-colors hover:border-violet/60"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-3 text-[1.1rem] font-semibold text-muted">
                    <Mail className="h-5 w-5 text-violet" />
                    <span>Email</span>
                  </div>
                  <p className="mt-3 text-[1.8rem] font-bold text-ink leading-snug truncate">
                    {resumeData.contact.email}
                  </p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </motion.a>

              {/* Phone Card */}
              <motion.a
                {...bounceUp(0.08)}
                href={resumeData.contact.phoneHref}
                className="glass-card group flex items-center justify-between gap-4 rounded-3xl p-7 sm:p-9 transition-colors hover:border-blue/60"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-3 text-[1.1rem] font-semibold text-muted">
                    <Phone className="h-5 w-5 text-blue" />
                    <span>Phone</span>
                  </div>
                  <p className="mt-3 text-[1.8rem] font-bold text-ink leading-snug">
                    {resumeData.contact.phone}
                  </p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </motion.a>

              {/* LinkedIn Card */}
              <motion.a
                {...bounceUp(0.16)}
                href={resumeData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group flex items-center justify-between gap-4 rounded-3xl p-7 sm:p-9 transition-colors hover:border-violet/60"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-3 text-[1.1rem] font-semibold text-muted">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5 text-violet"
                    >
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                    </svg>
                    <span>LinkedIn</span>
                  </div>
                  <p className="mt-3 text-[1.8rem] font-bold text-ink leading-snug truncate">
                    linkedin.com/in/sathana28
                  </p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </motion.a>

              {/* GitHub Card */}
              <motion.a
                {...bounceUp(0.24)}
                href={resumeData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card group flex items-center justify-between gap-4 rounded-3xl p-7 sm:p-9 transition-colors hover:border-blue/60"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-3 text-[1.1rem] font-semibold text-muted">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-5 w-5 text-blue"
                    >
                      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                    </svg>
                    <span>GitHub</span>
                  </div>
                  <p className="mt-3 text-[1.8rem] font-bold text-ink leading-snug truncate">
                    github.com/Sathana2
                  </p>
                </div>
                <ArrowUpRight className="h-6 w-6 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
              </motion.a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
