"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec2 u_resolution;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform float u_scroll;
  uniform float u_mobile;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      if (u_mobile > 0.5 && i >= 2) break;
      v += a * noise(p);
      p = rot * p * 1.9 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution.xy;
    vec2 p = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / min(u_resolution.x, u_resolution.y);

    // Gentle drift + mouse/touch swirl + scroll offset
    vec2 m = (u_mouse - 0.5) * vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0);
    vec2 diff = p - m;
    float dist = length(diff);
    float swirl = exp(-dist * 2.2) * 0.5;
    float s = sin(swirl);
    float c = cos(swirl);
    p = m + mat2(c, -s, s, c) * diff;
    p.y += u_scroll * 0.45;

    float t = u_time * 0.13;
    vec2 q = vec2(fbm(p * 1.2 + vec2(t, -t * 0.6)), fbm(p * 1.2 + vec2(-t * 0.7, t * 0.8)));
    vec2 r = vec2(fbm(p * 1.35 + 1.4 * q + vec2(1.7, 9.2) + t * 0.45),
                  fbm(p * 1.35 + 1.4 * q + vec2(8.3, 2.8) - t * 0.38));
    float f = fbm(p * 1.3 + 1.5 * r);

    vec3 baseBlack = vec3(0.020, 0.020, 0.039); // #05050A
    vec3 navyBlue  = vec3(0.118, 0.227, 0.541); // #1E3A8A
    vec3 brightBlue = vec3(0.145, 0.388, 0.922); // #2563EB
    vec3 violet    = vec3(0.486, 0.227, 0.929); // #7C3AED

    vec3 col = baseBlack;
    col = mix(col, navyBlue * 0.85, smoothstep(0.22, 0.68, f));
    col = mix(col, violet * 0.68, smoothstep(0.42, 0.85, q.x * 0.7 + r.y * 0.5));
    col = mix(col, brightBlue * 0.58, smoothstep(0.52, 0.92, r.x * 0.75 + f * 0.35));

    float softMask = smoothstep(1.3, 0.2, length(uv - 0.5));
    col = mix(baseBlack, col, 0.52 + 0.3 * softMask);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function SilkShaderBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return;

    function compile(type: number, source: string) {
      const shader = gl!.createShader(type);
      if (!shader) return null;
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
        gl!.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, "u_resolution");
    const timeLoc = gl.getUniformLocation(program, "u_time");
    const mouseLoc = gl.getUniformLocation(program, "u_mouse");
    const scrollLoc = gl.getUniformLocation(program, "u_scroll");
    const mobileLoc = gl.getUniformLocation(program, "u_mobile");

    let targetX = 0.5;
    let targetY = 0.5;
    let currentX = 0.5;
    let currentY = 0.5;
    let targetScroll = 0;
    let currentScroll = 0;

    function resize() {
      if (!canvas || !gl) return;
      const isMobile = window.innerWidth < 768;
      const dpr = isMobile ? 0.75 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(mobileLoc, isMobile ? 1.0 : 0.0);
    }

    function onPointerMove(e: PointerEvent) {
      targetX = e.clientX / window.innerWidth;
      targetY = 1.0 - e.clientY / window.innerHeight;
    }

    function onTouchMove(e: TouchEvent) {
      const touch = e.touches[0];
      if (!touch) return;
      targetX = touch.clientX / window.innerWidth;
      targetY = 1.0 - touch.clientY / window.innerHeight;
    }

    function onScroll() {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      targetScroll = window.scrollY / maxScroll;
    }

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    let rafId = 0;
    const start = performance.now();

    function render(now: number) {
      if (!gl) return;
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;
      currentScroll += (targetScroll - currentScroll) * 0.06;
      const elapsed = shouldReduceMotion ? 0 : (now - start) * 0.001;
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, currentX, currentY);
      gl.uniform1f(scrollLoc, shouldReduceMotion ? 0 : currentScroll);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!shouldReduceMotion) {
        rafId = requestAnimationFrame(render);
      }
    }

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-void"
    >
      <canvas ref={canvasRef} className="h-full w-full block" />
      <div className="absolute inset-0 bg-void/30" />
    </div>
  );
}
