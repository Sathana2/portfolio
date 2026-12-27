"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const BLEND_MASK =
  "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)";

function useIsVisible(ref: React.RefObject<HTMLDivElement | null>) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return visible;
}

/* 1. ABOUT — Constellation dots connecting with lines near the mouse */
export function AboutConstellationBg() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const visible = useIsVisible(wrapRef);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let isMobile = window.innerWidth < 768;
    const mouse = { x: -9999, y: -9999 };
    let dots: { x: number; y: number; vx: number; vy: number; r: number }[] = [];

    function init() {
      if (!canvas || !wrap) return;
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      isMobile = window.innerWidth < 768;
      canvas.width = width;
      canvas.height = height;
      const count = isMobile ? 22 : 48;
      dots = Array.from({ length: count }, (_, i) => ({
        x: ((i * 73) % 100) * 0.01 * width,
        y: ((i * 41) % 100) * 0.01 * height,
        vx: (Math.sin(i * 1.7) * 0.28),
        vy: (Math.cos(i * 2.1) * 0.28),
        r: (i % 3) + 1.2,
      }));
    }

    function drawFrame(advance: boolean) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (const d of dots) {
        if (advance) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0 || d.x > width) d.vx *= -1;
          if (d.y < 0 || d.y > height) d.vy *= -1;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(167, 139, 250, 0.42)";
        ctx.fill();
      }

      const maxDist = isMobile ? 110 : 140;
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(37, 99, 235, ${(1 - dist / maxDist) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
        const mdx = dots[i].x - mouse.x;
        const mdy = dots[i].y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 180) {
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(124, 58, 237, ${(1 - mdist / 180) * 0.45})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }
    }

    function onPointerMove(e: PointerEvent) {
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    }

    init();
    drawFrame(false);
    window.addEventListener("resize", init);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    function tick() {
      drawFrame(true);
      rafId = requestAnimationFrame(tick);
    }

    if (visible && !shouldReduceMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", init);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [visible, shouldReduceMotion]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{ maskImage: BLEND_MASK, WebkitMaskImage: BLEND_MASK }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 25% 45%, rgba(124,58,237,0.12), transparent 70%)",
        }}
      />
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

/* 2. PROJECTS — 3D perspective grid floor moving slowly forward */
export function ProjectsGridBg() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const visible = useIsVisible(wrapRef);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let offset = 0;

    function resize() {
      if (!canvas || !wrap) return;
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = width;
      canvas.height = height;
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const horizonY = height * 0.36;
      const vanishX = width * 0.5;
      const cols = window.innerWidth < 768 ? 10 : 18;

      // Vertical perspective rays
      for (let i = -cols; i <= cols; i++) {
        const bottomX = vanishX + i * (width / cols) * 1.15;
        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY);
        ctx.lineTo(bottomX, height);
        ctx.strokeStyle = "rgba(37, 99, 235, 0.16)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Horizontal rows moving forward
      const rows = 14;
      for (let r = 0; r < rows; r++) {
        const t = ((r + offset) % rows) / rows;
        const y = horizonY + Math.pow(t, 2.15) * (height - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.strokeStyle = `rgba(124, 58, 237, ${t * 0.28})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    resize();
    draw();
    window.addEventListener("resize", resize);

    let rafId = 0;
    function tick() {
      offset = (offset + 0.012) % 1;
      draw();
      rafId = requestAnimationFrame(tick);
    }

    if (visible && !shouldReduceMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [visible, shouldReduceMotion]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{ maskImage: BLEND_MASK, WebkitMaskImage: BLEND_MASK }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% 36%, rgba(30,58,138,0.18), transparent 70%)",
        }}
      />
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

/* 3. SKILLS — Galaxy with faint rotating orbits and small planets */
export function SkillsGalaxyBg() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const visible = useIsVisible(wrapRef);
  const shouldReduceMotion = useReducedMotion();
  const active = visible && !shouldReduceMotion;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden flex items-center justify-center"
      style={{ maskImage: BLEND_MASK, WebkitMaskImage: BLEND_MASK }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(124,58,237,0.14) 0%, rgba(30,58,138,0.08) 40%, transparent 72%)",
        }}
      />
      <svg
        viewBox="0 0 800 800"
        className="h-[115%] w-[115%] max-w-[960px] max-h-[960px] opacity-55"
      >
        {/* Orbit 1 */}
        <motion.g
          style={{ transformOrigin: "400px 400px" }}
          animate={active ? { rotate: 360 } : undefined}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
        >
          <ellipse
            cx="400"
            cy="400"
            rx="180"
            ry="110"
            fill="none"
            stroke="rgba(124,58,237,0.28)"
            strokeWidth="1.2"
            transform="rotate(-18 400 400)"
          />
          <circle cx="572" cy="365" r="5" fill="#A78BFA" />
        </motion.g>

        {/* Orbit 2 */}
        <motion.g
          style={{ transformOrigin: "400px 400px" }}
          animate={active ? { rotate: -360 } : undefined}
          transition={{ duration: 64, repeat: Infinity, ease: "linear" }}
        >
          <ellipse
            cx="400"
            cy="400"
            rx="275"
            ry="165"
            fill="none"
            stroke="rgba(37,99,235,0.24)"
            strokeWidth="1.2"
            transform="rotate(22 400 400)"
          />
          <circle cx="145" cy="465" r="6" fill="#60A5FA" />
        </motion.g>

        {/* Orbit 3 (desktop) */}
        <motion.g
          className="hidden md:block"
          style={{ transformOrigin: "400px 400px" }}
          animate={active ? { rotate: 360 } : undefined}
          transition={{ duration: 84, repeat: Infinity, ease: "linear" }}
        >
          <ellipse
            cx="400"
            cy="400"
            rx="355"
            ry="220"
            fill="none"
            stroke="rgba(167,139,250,0.16)"
            strokeWidth="1"
            strokeDasharray="6 8"
            transform="rotate(-8 400 400)"
          />
          <circle cx="745" cy="370" r="4" fill="#93C5FD" />
        </motion.g>

        <circle cx="400" cy="400" r="8" fill="rgba(167,139,250,0.5)" />
      </svg>
    </div>
  );
}

/* 4. INTERNSHIP — Flowing data streams of dots along curved lines */
export function InternshipStreamsBg() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const visible = useIsVisible(wrapRef);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let phase = 0;
    let isMobile = window.innerWidth < 768;

    function resize() {
      if (!canvas || !wrap) return;
      const rect = wrap.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      isMobile = window.innerWidth < 768;
      canvas.width = width;
      canvas.height = height;
    }

    function bezierPoint(t: number, yBase: number, amp: number) {
      const x = t * width;
      const y = yBase + Math.sin(t * Math.PI * 2 + phase * 0.4) * amp;
      return { x, y };
    }

    function draw() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const streamCount = isMobile ? 4 : 7;

      for (let s = 0; s < streamCount; s++) {
        const yBase = ((s + 1) / (streamCount + 1)) * height;
        const amp = 28 + (s % 3) * 18;

        // Faint curve line
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const p = bezierPoint(i / 40, yBase, amp);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle =
          s % 2 === 0
            ? "rgba(124, 58, 237, 0.14)"
            : "rgba(37, 99, 235, 0.14)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Flowing dots along the curve
        const dotCount = isMobile ? 4 : 7;
        for (let d = 0; d < dotCount; d++) {
          const t = ((d / dotCount) + phase * (0.045 + s * 0.008)) % 1;
          const p = bezierPoint(t, yBase, amp);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
          ctx.fillStyle =
            s % 2 === 0
              ? "rgba(167, 139, 250, 0.55)"
              : "rgba(96, 165, 250, 0.55)";
          ctx.fill();
        }
      }
    }

    resize();
    draw();
    window.addEventListener("resize", resize);

    let rafId = 0;
    function tick() {
      phase += 0.025;
      draw();
      rafId = requestAnimationFrame(tick);
    }

    if (visible && !shouldReduceMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [visible, shouldReduceMotion]);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{ maskImage: BLEND_MASK, WebkitMaskImage: BLEND_MASK }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}

/* 5. EDUCATION — Small paper planes drifting upward with dotted trails */
const PLANES = [
  { id: "p1", left: "10%", delay: 0, duration: 15, mobile: true },
  { id: "p2", left: "32%", delay: 4, duration: 18, mobile: false },
  { id: "p3", left: "62%", delay: 2, duration: 16, mobile: true },
  { id: "p4", left: "84%", delay: 7, duration: 17, mobile: false },
  { id: "p5", left: "48%", delay: 9, duration: 20, mobile: false },
];

export function EducationPlanesBg() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const visible = useIsVisible(wrapRef);
  const shouldReduceMotion = useReducedMotion();
  const active = visible && !shouldReduceMotion;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{ maskImage: BLEND_MASK, WebkitMaskImage: BLEND_MASK }}
    >
      {PLANES.map((plane) => (
        <motion.div
          key={plane.id}
          style={{ left: plane.left }}
          className={`absolute -bottom-24 ${plane.mobile ? "block" : "hidden md:block"}`}
          animate={
            active
              ? {
                  y: ["0%", "-115vh"],
                  x: [0, 26, -10, 18],
                }
              : { y: "-35vh" }
          }
          transition={
            active
              ? {
                  duration: plane.duration,
                  delay: plane.delay,
                  repeat: Infinity,
                  ease: "linear",
                }
              : undefined
          }
        >
          <svg
            width="42"
            height="110"
            viewBox="0 0 42 110"
            fill="none"
            className="opacity-35"
          >
            <path
              d="M21 26 C18 52, 26 78, 18 108"
              stroke="rgba(167,139,250,0.65)"
              strokeWidth="1.5"
              strokeDasharray="3 6"
              strokeLinecap="round"
            />
            <path
              d="M21 4 L34 26 L21 21 L8 26 Z"
              fill="rgba(167,139,250,0.55)"
              stroke="rgba(96,165,250,0.8)"
              strokeWidth="1"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

/* 6. CONTACT — Soft ripple waves spreading from the centre */
export function ContactRipplesBg() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const visible = useIsVisible(wrapRef);
  const shouldReduceMotion = useReducedMotion();
  const active = visible && !shouldReduceMotion;

  const rings = [0, 1, 2, 3];

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden flex items-center justify-center"
      style={{ maskImage: BLEND_MASK, WebkitMaskImage: BLEND_MASK }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(37,99,235,0.14) 0%, rgba(124,58,237,0.08) 38%, transparent 70%)",
        }}
      />
      {rings.map((ring) => (
        <motion.span
          key={ring}
          className="absolute h-[260px] w-[260px] sm:h-[360px] sm:w-[360px] rounded-full border border-violet/30"
          initial={{ scale: 0.4, opacity: 0.35 }}
          animate={
            active
              ? {
                  scale: [0.4, 2.8],
                  opacity: [0.35, 0],
                }
              : { scale: 0.8 + ring * 0.45, opacity: 0.14 }
          }
          transition={
            active
              ? {
                  duration: 6,
                  delay: ring * 1.5,
                  repeat: Infinity,
                  ease: "easeOut",
                }
              : undefined
          }
        />
      ))}
    </div>
  );
}
