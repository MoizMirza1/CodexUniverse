"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { SITE_CONFIG } from "@/constants/site";

const SWIPE_THRESHOLD = 40;

export function TeamSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const didDragRef = useRef(false);
  const mobileSliderRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const team = SITE_CONFIG.team;
  const total = team.length;
  const activeMember = team[selectedIndex];

  // 1 member on far-left under "EXPERTISE" (previous), 3 members on bottom-right (next 3)
  const leftMemberIndex = (selectedIndex - 1 + total) % total;
  const leftMember = team[leftMemberIndex];
  const rightMemberIndices = [1, 2, 3].map(
    (offset) => (selectedIndex + offset) % total
  );

  const scrollMobileThumb = (index: number) => {
    const container = mobileSliderRef.current;
    if (!container) return;
    const child = container.children[index] as HTMLElement | undefined;
    if (!child) return;

    const targetLeft =
      child.offsetLeft - (container.clientWidth - child.offsetWidth) / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  };

  const goToMember = (nextIndex: number, dir: 1 | -1) => {
    const wrapped = (nextIndex + total) % total;
    setDirection(dir);
    setSelectedIndex(wrapped);
    scrollMobileThumb(wrapped);
  };

  const handlePrev = () => goToMember(selectedIndex - 1, -1);
  const handleNext = () => goToMember(selectedIndex + 1, 1);

  // Desktop mouse drag handler for the 3-card row & featured portrait
  const handleDesktopDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    const { offset, velocity } = info;
    if (Math.abs(offset.x) > 10) {
      didDragRef.current = true;
      setTimeout(() => {
        didDragRef.current = false;
      }, 60);
    }

    if (offset.x < -SWIPE_THRESHOLD || velocity.x < -300) {
      handleNext();
    } else if (offset.x > SWIPE_THRESHOLD || velocity.x > 300) {
      handlePrev();
    }
  };

  // Native mobile touch swipe on the featured portrait (never blocks vertical page scroll)
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStartRef.current;
    const touch = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    // Only trigger horizontal swipe when clearly horizontal (prevents vertical scroll hijack)
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  return (
    <section id="team" className="section-padding overflow-x-clip bg-brand-black">
      <Container>
        {/* Massive Editorial Heading matching Figma */}
        <FadeUp>
          <h2 className="text-3xl font-bold uppercase leading-[1.02] tracking-tight sm:text-5xl md:text-7xl lg:text-[86px] xl:text-[104px]">
            <span className="text-outline-dark">MEET </span>
            <span className="text-brand-white">OUR EXPERTS</span>
          </h2>
        </FadeUp>

        {/* Exact Figma 1085:77 Asymmetric Team Showcase Card */}
        <FadeUp delay={0.1}>
          <div className="relative mt-10 overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#151513] p-5 sm:p-8 lg:mt-12 lg:p-10">
            {/* 5 Concentric Translucent Electric Blue Bottom-Glow Rings (Figma 1085:86) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -bottom-24 flex items-center justify-center"
            >
              <div className="absolute h-[540px] w-[1400px] rounded-full bg-gradient-to-b from-brand-blue/0 to-brand-blue/15" />
              <div className="absolute h-[420px] w-[1160px] rounded-full bg-gradient-to-b from-brand-blue/0 to-brand-blue/18" />
              <div className="absolute h-[310px] w-[920px] rounded-full bg-gradient-to-b from-brand-blue/0 to-brand-blue/22" />
              <div className="absolute h-[210px] w-[680px] rounded-full bg-gradient-to-b from-brand-blue/0 to-brand-blue/28" />
              <div className="absolute h-[130px] w-[440px] rounded-full bg-brand-blue/35" />
            </div>

            {/* Desktop 3-Zone Asymmetric Grid: [Left: EXPERTISE + 1 Thumb] | [Center: Big Portrait] | [Right: Bio + 3 Thumbs] */}
            <div className="relative z-10 grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-7">
              {/* ZONE 1 (Left, 2 cols on lg): Vertical EXPERTISE + 1 Bottom-Aligned Thumbnail */}
              <div className="hidden flex-col justify-between lg:col-span-2 lg:flex">
                <div className="flex flex-1 items-center justify-center py-6">
                  <span
                    style={{ writingMode: "vertical-rl" }}
                    className="text-2xl font-semibold tracking-[0.16em] text-white uppercase xl:text-3xl"
                  >
                    EXPERTISE
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => goToMember(leftMemberIndex, -1)}
                  className="group relative aspect-[3/4] w-full overflow-hidden rounded-[22px] border border-white/10 bg-brand-deep transition-all duration-300 hover:border-brand-blue hover:scale-[1.02] cursor-pointer"
                >
                  <Image
                    src={leftMember.photo}
                    alt={leftMember.name}
                    fill
                    sizes="220px"
                    draggable={false}
                    className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-brand-black/25 transition-opacity group-hover:opacity-0" />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent px-3 pb-2.5 pt-6 text-left">
                    <p className="truncate text-xs font-semibold text-white">
                      {leftMember.name.split(" ")[0]}
                    </p>
                  </div>
                </button>
              </div>

              {/* ZONE 2 (Center-Left, 4 cols on lg): Tall Touch-Swipeable Featured Portrait */}
              <div className="min-w-0 lg:col-span-4">
                <div
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  className="relative mx-auto aspect-[3/4] w-full max-w-[360px] overflow-hidden rounded-[24px] border border-white/15 bg-brand-deep shadow-2xl touch-pan-y lg:aspect-auto lg:h-full lg:min-h-[520px] lg:max-w-none xl:min-h-[560px]"
                >
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={activeMember.id}
                      custom={direction}
                      initial={{ opacity: 0, x: direction * 28, scale: 0.98 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: direction * -28, scale: 0.98 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 select-none"
                    >
                      <Image
                        src={activeMember.photo}
                        alt={activeMember.name}
                        fill
                        sizes="(max-width: 1024px) 360px, 34vw"
                        draggable={false}
                        className="pointer-events-none object-cover select-none"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* ZONE 3 (Right, 6 cols on lg): Bio + CTA + Arrows on Top, Thumbnails on Bottom */}
              <div className="flex min-w-0 flex-col justify-between gap-7 lg:col-span-6 lg:gap-8 lg:pt-4">
                <div className="space-y-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeMember.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.26 }}
                    >
                      <p className="text-xs font-semibold uppercase tracking-widest text-brand-blue sm:text-sm">
                        {activeMember.role}
                      </p>
                      <h3 className="mt-2 text-2xl font-bold uppercase tracking-tight text-white sm:text-4xl">
                        {activeMember.name}
                      </h3>
                      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-lg">
                        {activeMember.bio}
                      </p>
                    </motion.div>
                  </AnimatePresence>

                  {/* CTA + Slider Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <PillButton href="/about" variant="white" size="md">
                      View More About Team
                    </PillButton>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium tracking-widest text-white/55">
                        <span className="font-bold text-white">
                          {String(selectedIndex + 1).padStart(2, "0")}
                        </span>{" "}
                        / {String(total).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous team member"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-all hover:border-brand-blue hover:bg-brand-blue active:scale-95 cursor-pointer"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next team member"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-brand-blue text-white shadow-[0_6px_20px_rgba(22,119,255,0.4)] transition-all hover:bg-brand-blue/90 active:scale-95 cursor-pointer"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Desktop: 3 Bottom-Right Thumbnails (Mouse-Draggable & Clickable) */}
                <motion.div
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.14}
                  onDragEnd={handleDesktopDragEnd}
                  className="hidden cursor-grab active:cursor-grabbing grid-cols-3 gap-5 select-none lg:grid"
                >
                  {rightMemberIndices.map((memberIdx) => {
                    const member = team[memberIdx];
                    return (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() => {
                          if (didDragRef.current) return;
                          goToMember(memberIdx, 1);
                        }}
                        className="group relative aspect-[3/4] w-full overflow-hidden rounded-[22px] border border-white/10 bg-brand-deep transition-all duration-300 hover:border-brand-blue hover:scale-[1.02] cursor-pointer"
                      >
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          sizes="220px"
                          draggable={false}
                          className="pointer-events-none object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-brand-black/20 transition-opacity group-hover:opacity-0" />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent px-3 pb-2.5 pt-6 text-left">
                          <p className="truncate text-xs font-semibold text-white">
                            {member.name.split(" ")[0]}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </motion.div>

                {/* Mobile & Tablet: Native Silky Horizontal Snap Slider (no drag conflict!) */}
                <div
                  ref={mobileSliderRef}
                  className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 scroll-smooth lg:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {team.map((member, index) => {
                    const isActive = index === selectedIndex;
                    return (
                      <button
                        key={member.id}
                        type="button"
                        onClick={() =>
                          goToMember(index, index >= selectedIndex ? 1 : -1)
                        }
                        className={`relative aspect-[3/4] w-[34%] shrink-0 snap-center overflow-hidden rounded-2xl border bg-brand-deep transition-all duration-200 sm:w-[22%] cursor-pointer ${
                          isActive
                            ? "border-brand-blue ring-2 ring-brand-blue/80 opacity-100"
                            : "border-white/10 opacity-65"
                        }`}
                      >
                        <Image
                          src={member.photo}
                          alt={member.name}
                          fill
                          sizes="160px"
                          draggable={false}
                          className="pointer-events-none object-cover"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent px-2.5 pb-2 pt-5 text-left">
                          <p className="truncate text-xs font-semibold text-white">
                            {member.name.split(" ")[0]}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
