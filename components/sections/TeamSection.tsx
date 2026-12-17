"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PillButton } from "@/components/ui/PillButton";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { SITE_CONFIG } from "@/constants/site";

const SWIPE_THRESHOLD = 42;

export function TeamSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const sliderRef = useRef<HTMLDivElement>(null);
  const didDragRef = useRef(false);

  const total = SITE_CONFIG.team.length;
  const activeMember = SITE_CONFIG.team[selectedIndex];

  const scrollThumbnailIntoView = (index: number) => {
    const container = sliderRef.current;
    if (!container) return;
    const child = container.children[index] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  const goToMember = (nextIndex: number, dir: 1 | -1) => {
    const wrapped = (nextIndex + total) % total;
    setDirection(dir);
    setSelectedIndex(wrapped);
    scrollThumbnailIntoView(wrapped);
  };

  const handlePrev = () => goToMember(selectedIndex - 1, -1);
  const handleNext = () => goToMember(selectedIndex + 1, 1);

  const handleSwipeEnd = (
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

  return (
    <section id="team" className="section-padding overflow-x-clip bg-brand-black">
      <Container>
        <FadeUp>
          <h2 className="text-2xl font-bold uppercase leading-[1.08] tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="text-outline-dark">MEET </span>
            <span className="text-brand-white">OUR EXPERTS</span>
          </h2>
        </FadeUp>

        {/* Interactive Team Showcase Card with Swipeable Thumbnail Slider */}
        <FadeUp delay={0.1}>
          <div className="relative mt-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#17181c] via-[#151822] to-[#1677ff]/25 p-6 sm:p-8 lg:p-10">
            <div className="grid items-end gap-8 lg:grid-cols-12">
              {/* Vertical "EXPERTISE" label + Swipeable Featured Portrait */}
              <div className="flex items-stretch gap-4 lg:col-span-5">
                <div className="hidden items-center justify-center sm:flex">
                  <span
                    style={{ writingMode: "vertical-rl" }}
                    className="rotate-180 text-xs font-semibold tracking-[0.28em] text-white/65 uppercase"
                  >
                    EXPERTISE
                  </span>
                </div>

                <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] overflow-hidden rounded-[24px] border border-white/15 bg-brand-deep lg:max-w-none">
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={activeMember.id}
                      custom={direction}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.18}
                      onDragEnd={handleSwipeEnd}
                      initial={{ opacity: 0, x: direction * 28, scale: 0.98 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: direction * -28, scale: 0.98 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 cursor-grab active:cursor-grabbing select-none touch-pan-y"
                    >
                      <Image
                        src={activeMember.photo}
                        alt={activeMember.name}
                        fill
                        unoptimized
                        draggable={false}
                        className="pointer-events-none object-cover select-none"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Active Member Bio + Swipeable Horizontal Thumbnail Slider */}
              <div className="flex h-full flex-col justify-between gap-8 lg:col-span-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMember.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28 }}
                  >
                    <p className="text-xs font-semibold uppercase tracking-widest text-brand-blue sm:text-sm">
                      {activeMember.role}
                    </p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                      {activeMember.name}
                    </h3>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/80 sm:text-lg">
                      {activeMember.bio}
                    </p>
                    <div className="mt-6">
                      <PillButton href="#contact" variant="white" size="sm">
                        View More About Team
                      </PillButton>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Slider Controls + Swipeable Thumbnail Carousel */}
                <div className="space-y-4">
                  {/* Counter + Hint + Prev / Next Arrow Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-medium tracking-widest text-white/55">
                        <span className="font-bold text-white">
                          {String(selectedIndex + 1).padStart(2, "0")}
                        </span>{" "}
                        / {String(total).padStart(2, "0")}
                      </span>
                      <span className="hidden text-[11px] text-white/35 sm:inline">
                        Drag or swipe to explore
                      </span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous team member"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white backdrop-blur-md transition-all hover:border-brand-blue hover:bg-brand-blue active:scale-95 cursor-pointer"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next team member"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-brand-blue text-white shadow-[0_6px_20px_rgba(22,119,255,0.4)] transition-all hover:bg-brand-blue/90 active:scale-95 cursor-pointer"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  {/* Drag / Swipe Enabled Thumbnail Strip */}
                  <motion.div
                    ref={sliderRef}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.16}
                    onDragEnd={handleSwipeEnd}
                    className="flex cursor-grab active:cursor-grabbing gap-3.5 overflow-x-auto pb-2 select-none touch-pan-y [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                  >
                    {SITE_CONFIG.team.map((member, index) => {
                      const isActive = index === selectedIndex;
                      return (
                        <button
                          key={member.id}
                          type="button"
                          onClick={() => {
                            if (didDragRef.current) return;
                            goToMember(
                              index,
                              index >= selectedIndex ? 1 : -1
                            );
                          }}
                          className={`group relative aspect-[3/4] w-[42%] shrink-0 overflow-hidden rounded-2xl border bg-brand-deep transition-all duration-300 sm:w-[24%] md:w-[22%] lg:w-[19%] cursor-pointer ${
                            isActive
                              ? "border-brand-blue ring-2 ring-brand-blue/75 opacity-100"
                              : "border-white/10 opacity-60 hover:opacity-95"
                          }`}
                        >
                          <Image
                            src={member.photo}
                            alt={member.name}
                            fill
                            unoptimized
                            draggable={false}
                            className="pointer-events-none object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                          {!isActive && (
                            <div className="absolute inset-0 bg-brand-black/30" />
                          )}
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-2.5 pb-2 pt-6 text-left">
                            <p className="truncate text-[11px] font-semibold text-white">
                              {member.name.split(" ")[0]}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </Container>
    </section>
  );
}
