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
        "pointer-events-none relative select-none",
        isHero
          ? "w-full h-[230px] sm:h-[310px] md:h-[360px] lg:h-[400px] xl:h-[430px]"
          : "h-[220px] w-[300px] sm:h-[240px] sm:w-[420px] overflow-hidden",
        className
      )}
    >
      {/* Free upward-dispersing atmospheric blue corona (NOT clipped at the top, zero flat line!) */}
      <motion.div
        animate={{
          scale: [1, 1.04, 1],
          opacity: [0.75, 1, 0.75],
        }}
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className={cn(
          "absolute left-1/2 -translate-x-1/2 rounded-full will-change-transform",
          isHero
            ? "-top-24 h-[440px] w-[96%] max-w-[1560px] bg-[radial-gradient(ellipse_at_50%_62%,rgba(147,197,253,0.42)_0%,rgba(22,119,255,0.52)_28%,rgba(22,119,255,0.16)_52%,transparent_74%)]"
            : "top-6 h-[240px] w-[420px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.5)_0%,rgba(22,119,255,0.65)_38%,rgba(22,119,255,0)_72%)]"
        )}
      />

      {/* Clipped container strictly for the bottom half-sphere, orbital ring & dot */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Thin luminous outer orbital ring hovering just above the planet horizon */}
        {isHero && (
          <div className="absolute left-1/2 top-7 h-[620px] w-[620px] -translate-x-1/2 rounded-full border border-sky-300/20 sm:top-11 sm:h-[1260px] sm:w-[1260px] lg:top-12 lg:h-[1880px] lg:w-[1880px] xl:h-[2260px] xl:w-[2260px]" />
        )}

        {/* Main wide glowing half-planet sphere */}
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          className={cn(
            "absolute left-1/2 -translate-x-1/2 overflow-hidden rounded-full border border-sky-100/55 will-change-transform",
            "bg-[radial-gradient(ellipse_at_50%_7%,#9ad0ff_0%,#2b8aff_18%,#1677ff_34%,#0a3d9c_60%,#091224_86%,#181815_100%)]",
            "shadow-[0_-6px_32px_rgba(22,119,255,0.65),0_-2px_16px_rgba(186,230,253,0.45),inset_0_10px_40px_rgba(255,255,255,0.6)]",
            isHero
              ? "top-12 h-[560px] w-[560px] sm:top-16 sm:h-[1200px] sm:w-[1200px] lg:top-[72px] lg:h-[1800px] lg:w-[1800px] xl:h-[2180px] xl:w-[2180px]"
              : "top-12 h-[340px] w-[340px] sm:h-[440px] sm:w-[440px]"
          )}
        >
          {/* Top-center bright atmospheric horizon specular flare */}
          <div className="absolute left-1/2 top-0 h-16 w-[480px] -translate-x-1/2 rounded-full bg-white/45 blur-2xl sm:w-[760px]" />

          {/* Rotating orbital longitude/latitude surface texture (desktop only for 60fps mobile) */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 56, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 hidden opacity-30 will-change-transform sm:block"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 18%, rgba(255,255,255,0.4) 0%, transparent 40%), repeating-radial-gradient(circle at 50% 50%, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, transparent 1px, transparent 34px)",
            }}
          />

          {/* Shimmering light sweep across the planet horizon */}
          <motion.div
            animate={{ x: ["-35%", "135%"] }}
            transition={{
              duration: 8.5,
              repeat: Infinity,
              ease: "easeInOut",
              repeatDelay: 2,
            }}
            className="absolute -top-12 h-72 w-64 rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent blur-2xl will-change-transform"
          />

          {/* Real Codex SVG watermark emblem on the planet dome */}
          <div
            className={cn(
              "absolute inset-x-0 flex items-center justify-center",
              isHero ? "top-12 sm:top-20 lg:top-24" : "top-14"
            )}
          >
            <Image
              src="/images/brand/codex-white.svg"
              alt=""
              width={274}
              height={83}
              unoptimized
              className={cn(
                "h-auto opacity-[0.18] select-none",
                isHero ? "w-36 sm:w-64 lg:w-80 xl:w-96" : "w-32 sm:w-44"
              )}
            />
          </div>

          {/* Bottom seamless fade into Matte Black */}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-brand-black via-brand-black/80 to-transparent" />
        </motion.div>

        {/* Orbiting glowing satellite dot gliding smoothly along the outer ring */}
        {isHero && (
          <motion.div
            animate={{ rotate: [-14, 14, -14] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 top-7 -ml-1.5 h-3 w-3 rounded-full bg-white shadow-[0_0_18px_5px_rgba(22,119,255,0.95)] [transform-origin:50%_310px] sm:top-11 sm:[transform-origin:50%_630px] lg:top-12 lg:[transform-origin:50%_940px] xl:[transform-origin:50%_1130px]"
          />
        )}

        {/* Horizon bottom vignette mask so bottom edge blends cleanly */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-brand-black via-brand-black/80 to-transparent" />
      </div>
    </div>
  );
}
