"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { resumeData } from "../../data/resume";
import { CursorGlow } from "./CursorGlow";
import { MagazineHero } from "./MagazineHero";
import { RibbonIntro } from "./RibbonIntro";
import {
  AboutConstellationBg,
  ContactRipplesBg,
  EducationPlanesBg,
  InternshipStreamsBg,
  ProjectsGridBg,
  SkillsGalaxyBg,
} from "./SectionBackgrounds";
import {
  AboutEditor,
  ContactChat,
  EducationMetro,
  InternshipIdCard,
  ProjectsLaptops,
  SkillsPhone,
} from "./SectionRedesigns";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "internship", label: "Internship" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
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

export function PortfolioClient() {
  const shouldReduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState("hero");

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
          initial: { opacity: 0, x: -32, filter: "blur(5px)" },
          whileInView: { opacity: 1, x: 0, filter: "blur(0px)" },
          viewport: vp,
          transition: { duration: 0.45, delay, ease: "easeOut" as const },
        };

  return (
    <div className="relative min-h-screen bg-void text-ink">
      <TopScrollProgress />
      <RibbonIntro />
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
        {/* 2. HERO (unchanged magazine cover) */}
        <MagazineHero
          name={resumeData.name}
          headline={resumeData.headline}
          photoSrc={resumeData.photo.src}
          photoAlt={resumeData.photo.alt}
          viewProjectsLabel={resumeData.buttons.viewProjects}
          downloadResumeLabel={resumeData.buttons.downloadResume}
        />

        {/* 3. ABOUT — Code editor window */}
        <section
          id="about"
          className="relative scroll-mt-20 min-h-screen flex flex-col justify-center py-16 sm:py-20 overflow-x-clip"
        >
          <AboutConstellationBg />
          <div className="relative z-10 mx-auto w-[90%] max-w-[1400px]">
            <motion.div {...slideLeft(0)} className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-violet">
                01 / Profile
              </p>
              <h2 className="mt-2 text-[clamp(3rem,4.5vw,4.5rem)] font-extrabold leading-[1.06] heading-gradient">
                {resumeData.about.heading}
              </h2>
              <div className="mt-3 h-1.5 w-24 rounded-full bg-gradient-to-r from-violet to-blue" />
            </motion.div>

            <AboutEditor />
          </div>
        </section>

        {/* 4. PROJECTS — Alternating laptop mockups */}
        <section
          id="projects"
          className="relative scroll-mt-20 min-h-screen flex flex-col justify-center py-16 sm:py-24 overflow-x-clip"
        >
          <ProjectsGridBg />
          <div className="relative z-10 mx-auto w-[90%] max-w-[1400px]">
            <motion.div {...slideLeft(0)} className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue">
                02 / Work
              </p>
              <h2 className="mt-2 text-[clamp(3rem,4.5vw,4.5rem)] font-extrabold leading-[1.06] heading-gradient">
                Projects
              </h2>
              <div className="mt-3 h-1.5 w-24 rounded-full bg-gradient-to-r from-violet to-blue" />
            </motion.div>

            <ProjectsLaptops />
          </div>
        </section>

        {/* 5. SKILLS — Phone-style app icons in folders */}
        <section
          id="skills"
          className="relative scroll-mt-20 min-h-screen flex flex-col justify-center py-16 sm:py-20 overflow-x-clip"
        >
          <SkillsGalaxyBg />
          <div className="relative z-10 mx-auto w-[90%] max-w-[1400px]">
            <motion.div {...slideLeft(0)} className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-violet">
                03 / Capabilities
              </p>
              <h2 className="mt-2 text-[clamp(3rem,4.5vw,4.5rem)] font-extrabold leading-[1.06] heading-gradient">
                Skills
              </h2>
              <div className="mt-3 h-1.5 w-24 rounded-full bg-gradient-to-r from-violet to-blue" />
            </motion.div>

            <SkillsPhone />
          </div>
        </section>

        {/* 6. INTERNSHIP — Company ID card on swinging lanyard */}
        <section
          id="internship"
          className="relative scroll-mt-20 min-h-screen flex flex-col justify-center py-16 sm:py-20 overflow-x-clip"
        >
          <InternshipStreamsBg />
          <div className="relative z-10 mx-auto w-[90%] max-w-[1400px]">
            <motion.div {...slideLeft(0)} className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue">
                04 / Experience
              </p>
              <h2 className="mt-2 text-[clamp(3rem,4.5vw,4.5rem)] font-extrabold leading-[1.06] heading-gradient">
                Internship
              </h2>
              <div className="mt-3 h-1.5 w-24 rounded-full bg-gradient-to-r from-violet to-blue" />
            </motion.div>

            <InternshipIdCard />
          </div>
        </section>

        {/* 7. EDUCATION — Metro route line with train */}
        <section
          id="education"
          className="relative scroll-mt-20 min-h-screen flex flex-col justify-center py-16 sm:py-20 overflow-x-clip"
        >
          <EducationPlanesBg />
          <div className="relative z-10 mx-auto w-[90%] max-w-[1400px]">
            <motion.div {...slideLeft(0)} className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-violet">
                05 / Academics
              </p>
              <h2 className="mt-2 text-[clamp(3rem,4.5vw,4.5rem)] font-extrabold leading-[1.06] heading-gradient">
                Education
              </h2>
              <div className="mt-3 h-1.5 w-24 rounded-full bg-gradient-to-r from-violet to-blue" />
            </motion.div>

            <EducationMetro />
          </div>
        </section>

        {/* 8. CONTACT — Chat window with tappable replies */}
        <footer
          id="contact"
          className="relative scroll-mt-20 min-h-screen flex flex-col justify-center py-16 sm:py-20 overflow-x-clip"
        >
          <ContactRipplesBg />
          <div className="relative z-10 mx-auto w-[90%] max-w-[1400px]">
            <motion.div {...slideLeft(0)} className="mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue">
                06 / Contact
              </p>
              <h2 className="mt-2 text-[clamp(3rem,4.5vw,4.5rem)] font-extrabold leading-[1.06] heading-gradient">
                Contact
              </h2>
              <div className="mt-3 h-1.5 w-24 rounded-full bg-gradient-to-r from-violet to-blue" />
            </motion.div>

            <ContactChat />
          </div>
        </footer>
      </main>
    </div>
  );
}
