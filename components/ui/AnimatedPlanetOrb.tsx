"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedPlanetOrbProps {
  variant?: "hero" | "cta";
  className?: string;
}

export function AnimatedPlanetOrb({
  variant = "hero",
  className,
}: AnimatedPlanetOrbProps) {
  const isHero = variant === "hero";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative select-none overflow-hidden",
        isHero ? "mx-auto h-[210px] w-full max-w-[1280px] sm:h-[320px] lg:h-[380px] xl:h-[420px]" : "h-[220px] w-[300px] sm:h-[240px] sm:w-[420px]",
        className
      )}
    >
      {/* Breathing atmospheric corona glow */}
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.75, 1, 0.75],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={cn(
          "absolute left-1/2 -translate-x-1/2 rounded-full blur-[55px]",
          isHero
            ? "top-10 h-[420px] w-[980px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.65)_0%,rgba(22,119,255,0.75)_35%,rgba(22,119,255,0)_72%)]"
            : "top-6 h-[240px] w-[420px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.6)_0%,rgba(22,119,255,0.75)_40%,rgba(22,119,255,0)_72%)]"
        )}
      />

      {/* Main glowing half-planet sphere */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "absolute left-1/2 -translate-x-1/2 overflow-hidden rounded-full border border-sky-200/40",
          "bg-[radial-gradient(ellipse_at_50%_12%,#6cb4ff_0%,#1677ff_28%,#0a3d9c_62%,#091224_88%,#181815_100%)]",
          "shadow-[0_-18px_80px_rgba(22,119,255,0.7),inset_0_8px_32px_rgba(255,255,255,0.55)]",
          isHero
            ? "top-10 h-[480px] w-[480px] sm:top-20 sm:h-[920px] sm:w-[920px] lg:h-[1120px] lg:w-[1120px]"
            : "top-12 h-[340px] w-[340px] sm:h-[440px] sm:w-[440px]"
        )}
      >
        {/* Rotating orbital longitude/latitude surface texture */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.45) 0%, transparent 45%), repeating-radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 28px)",
          }}
        />

        {/* Shimmering light sweep across the planet horizon */}
        <motion.div
          animate={{ x: ["-40%", "140%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.5 }}
          className="absolute -top-10 h-60 w-48 rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent blur-2xl"
        />

        {/* Real Codex SVG watermark emblem on the planet dome */}
        <div
          className={cn(
            "absolute inset-x-0 flex items-center justify-center",
            isHero ? "top-10 sm:top-20" : "top-14"
          )}
        >
          <Image
            src="/images/brand/codex-white.svg"
            alt=""
            width={274}
            height={83}
            unoptimized
            className={cn(
              "h-auto opacity-20 select-none",
              isHero ? "w-36 sm:w-64 lg:w-80" : "w-32 sm:w-44"
            )}
          />
        </div>

        {/* Bottom seamless fade into Matte Black */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-brand-black via-brand-black/80 to-transparent" />
      </motion.div>

      {/* Orbiting glowing satellite dot along the upper rim */}
      {/* Orbiting glowing satellite dot along the upper rim */}
      {isHero && (
        <motion.div
          animate={{ rotate: [-24, 24, -24] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "50% 250px" }}
          className="absolute left-1/2 top-9 -ml-1.5 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_16px_4px_rgba(22,119,255,0.95)] sm:top-16 sm:h-3 sm:w-3 sm:[transform-origin:50%_540px]"
        />
      )}

      {/* Horizon vignette mask so bottom edge blends cleanly */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-brand-black via-brand-black/75 to-transparent" />
    </div>
  );
}
