"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
  driftPhase: number;
  driftSpeed: number;
}

const COLORS = [
  "22, 119, 255",   // Electric Blue (#1677FF)
  "96, 165, 250",   // Sky Blue
  "186, 230, 253",  // Ice Blue
  "254, 254, 254",  // Pure White
];

export function HeroParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isTouchOrMobile =
      window.innerWidth < 768 ||
      window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isTouchOrMobile) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let rafId = 0;
    let isVisible = true;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const initParticles = () => {
      const isMobile = width < 640;
      const count = isMobile ? 32 : Math.min(95, Math.floor((width * height) / 14000));
      particles = Array.from({ length: count }, () => {
        const x = Math.random() * width;
        const y = Math.random() * height * 0.88;
        return {
          x,
          y,
          baseX: x,
          baseY: y,
          vx: 0,
          vy: 0,
          size: 1.2 + Math.random() * 2.1,
          alpha: 0.25 + Math.random() * 0.55,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          driftPhase: Math.random() * Math.PI * 2,
          driftSpeed: 0.004 + Math.random() * 0.008,
        };
      });
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    resize();
    window.addEventListener("resize", resize);

    const parent = canvas.parentElement;

    const handlePointerMove = (e: PointerEvent) => {
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    parent?.addEventListener("pointermove", handlePointerMove, { passive: true });
    parent?.addEventListener("pointerleave", handlePointerLeave, { passive: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    if (parent) observer.observe(parent);

    const INTERACTION_RADIUS = 165;

    const render = () => {
      rafId = requestAnimationFrame(render);
      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);

      // Subtle Electric Blue radial cursor glow inside the hero banner
      if (pointer.active) {
        const glow = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          210
        );
        glow.addColorStop(0, "rgba(22, 119, 255, 0.16)");
        glow.addColorStop(0.45, "rgba(56, 152, 255, 0.06)");
        glow.addColorStop(1, "rgba(22, 119, 255, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 210, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.driftPhase += p.driftSpeed;

        // Gentle organic antigravity float around home position
        const targetX = p.baseX + Math.cos(p.driftPhase) * 14;
        const targetY = p.baseY + Math.sin(p.driftPhase * 0.85) * 12;

        // Spring return force toward floating target
        p.vx += (targetX - p.x) * 0.025;
        p.vy += (targetY - p.y) * 0.025;

        let boost = 0;

        // Antigravity cursor repulsion + subtle swirl
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < INTERACTION_RADIUS && dist > 0.5) {
            const force = (1 - dist / INTERACTION_RADIUS) ** 2;
            const nx = dx / dist;
            const ny = dy / dist;

            // Repel + slight tangential swirl for Antigravity feel
            p.vx += (nx * 1.45 - ny * 0.35) * force * 2.4;
            p.vy += (ny * 1.45 + nx * 0.35) * force * 2.4;
            boost = force;

            // Delicate luminous filament to cursor for closest particles
            if (dist < 115) {
              ctx.strokeStyle = `rgba(96, 165, 250, ${(1 - dist / 115) * 0.22})`;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.stroke();
            }
          }
        }

        // Smooth damping
        p.vx *= 0.86;
        p.vy *= 0.86;
        p.x += p.vx;
        p.y += p.vy;

        // Draw crisp glowing particle (subtle capsule stretch when moving fast)
        const speed = Math.hypot(p.vx, p.vy);
        const radius = p.size + boost * 1.3;
        const alpha = Math.min(1, p.alpha + boost * 0.45);

        ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
        ctx.beginPath();
        if (speed > 1.2) {
          const angle = Math.atan2(p.vy, p.vx);
          ctx.ellipse(
            p.x,
            p.y,
            radius + Math.min(speed * 1.6, 7),
            radius * 0.78,
            angle,
            0,
            Math.PI * 2
          );
        } else {
          ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        }
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", handlePointerMove);
      parent?.removeEventListener("pointerleave", handlePointerLeave);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] h-full w-full [mask-image:linear-gradient(to_bottom,black_0%,black_78%,transparent_100%)]"
    />
  );
}
