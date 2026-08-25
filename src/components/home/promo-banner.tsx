"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion/reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

const PERKS = ["Free returns", "Limited colours", "Drop 01 only"];

export function PromoBanner() {
  const reduce = useReducedMotion();

  return (
    <Reveal variant="blur-up" y={36}>
      <div className="overflow-hidden rounded-[1.75rem] sm:rounded-[2rem] lg:rounded-[2.25rem]">
        <div className="grid min-h-0 grid-rows-[auto_1fr] sm:min-h-[440px] sm:grid-cols-2 sm:grid-rows-1 lg:min-h-[480px]">
          <div className="relative flex flex-col justify-center bg-[#FDF5EB] px-5 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-12">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="mb-4 flex flex-wrap items-center gap-2"
            >
              <span className="inline-flex items-center rounded-full border border-[#003D29]/15 bg-[#003D29]/[0.06] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#003D29]">
                Limited offer
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#003D29]/55">
                Ends Sunday · Selected styles
              </span>
            </motion.div>

            <motion.p
              className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#003D29]/70"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.55, ease: EASE, delay: 0.04 }}
            >
              Urban Atelier · Spring edit
            </motion.p>

            <motion.h2
              className="mt-3 max-w-[15ch] text-[1.65rem] font-extrabold leading-[1.08] tracking-tight text-[#003D29] sm:max-w-[16ch] sm:text-[2.25rem] lg:text-[2.75rem]"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.08 }}
            >
              Grab up to 50% off on selected essentials
            </motion.h2>

            <motion.p
              className="mt-4 max-w-md text-[13px] leading-relaxed text-[#003D29]/72 sm:text-sm"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.65, ease: EASE, delay: 0.12 }}
            >
              Hoodies, cargos, caps and washed neutrals from the current Forge drop — built for everyday rotation with premium fabric weight and a relaxed city fit.
            </motion.p>

            <motion.ul
              className="mt-5 flex flex-wrap gap-2"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.16 }}
            >
              {PERKS.map((perk) => (
                <li
                  key={perk}
                  className="rounded-full border border-[#003D29]/12 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#003D29]/80"
                >
                  {perk}
                </li>
              ))}
            </motion.ul>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-4 sm:mt-9"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.65, ease: EASE, delay: 0.2 }}
            >
              <Link
                href="/shop"
                className="ff-promo-btn inline-flex items-center gap-2 rounded-full bg-[#003D29] px-9 py-3.5 text-sm font-semibold text-white sm:px-10 sm:py-4 sm:text-[15px]"
              >
                Buy Now
                <ArrowUpRight className="size-4" strokeWidth={2.2} />
              </Link>
              <p className="text-[11px] font-medium leading-snug text-[#003D29]/60">
                From <span className="font-bold text-[#003D29]">$16</span> · While stock lasts
              </p>
            </motion.div>
          </div>

          <motion.div
            className="relative min-h-[280px] overflow-hidden bg-[#FDF5EB] sm:min-h-0"
            initial={reduce ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_65%_85%,rgba(0,61,41,0.08),transparent_60%)]" />
            <div className="pointer-events-none absolute bottom-2 left-1/2 h-20 w-[80%] -translate-x-1/2 rounded-[100%] bg-[#003D29]/[0.08] blur-2xl" />

            <div className="absolute inset-0 flex items-end justify-center overflow-hidden sm:items-center sm:justify-end sm:pr-1">
              <motion.div
                className="ff-promo-figure group relative h-[115%] w-[120%] max-w-none sm:-mr-2 sm:h-[132%] sm:w-[155%] lg:h-[138%] lg:w-[162%]"
                initial={reduce ? false : { opacity: 0, rotate: -2, y: 32 }}
                whileInView={{ opacity: 1, rotate: -4, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.95, ease: EASE, delay: 0.14 }}
              >
                <Image
                  src="/images/promo-model-cutout.png?v=2"
                  alt="Model in Urban Atelier streetwear"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  quality={100}
                  className="object-contain object-bottom contrast-[1.08] brightness-[1.02] drop-shadow-[0_28px_44px_rgba(0,61,41,0.18)] transition duration-700 group-hover:scale-[1.03] group-hover:contrast-[1.14] sm:object-center"
                  priority={false}
                />
              </motion.div>
            </div>

            <div className="absolute right-4 top-4 rounded-full border border-[#003D29]/12 bg-white/70 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#003D29] backdrop-blur-sm sm:right-5 sm:top-5">
              Up to 50% off
            </div>
          </motion.div>
        </div>
      </div>
    </Reveal>
  );
}
