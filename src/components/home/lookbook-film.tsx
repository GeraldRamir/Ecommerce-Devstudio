"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Play, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

export function LookbookFilm() {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const mediaY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const mediaScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1.1, 1.14]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    void video.play().catch(() => undefined);
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-[360px] overflow-hidden sm:min-h-[420px] lg:min-h-[580px]">
      <motion.div
        className="absolute inset-0 will-change-transform"
        style={reduce ? undefined : { y: mediaY, scale: mediaScale }}
      >
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/lookbook-poster.jpg"
          aria-label="Fashion Forge lookbook film"
        >
          <source src="/videos/lookbook.mp4?v=streetwear" type="video/mp4" />
        </video>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent" />

      <div className="ff-lookbook-copy absolute inset-0 flex flex-col justify-end p-5 sm:p-8 lg:max-w-xl lg:justify-center lg:p-16">
        <Reveal variant="fade-up" y={16} delay={0.05}>
          <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80 sm:text-[11px]">
            <Sparkles className="size-3.5 text-ff-orange" />
            Lookbook 08
          </p>
        </Reveal>
        <Reveal variant="blur-up" y={28} delay={0.12}>
          <h2 className="mt-3 text-[1.75rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-6xl">
            Crafted for comfort. Built to last.
          </h2>
        </Reveal>
        <Reveal variant="fade-up" y={20} delay={0.2}>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/78">
            A muted capsule of oversized hoodies, washed caps and utility cargos made for everyday city wear.
          </p>
        </Reveal>
        <Reveal variant="scale-up" y={16} delay={0.28}>
          <span className="ff-lookbook-play mt-7 inline-flex w-fit cursor-default items-center gap-3 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ff-ink">
            <span className="relative grid size-8 place-items-center">
              <span className="absolute inset-0 rounded-full bg-ff-orange/30 ff-pulse-ring" />
              <span className="relative grid size-8 place-items-center rounded-full bg-ff-ink text-white">
                <Play className="size-3 fill-white" />
              </span>
            </span>
            Watch Lookbook
          </span>
        </Reveal>
      </div>
    </div>
  );
}
