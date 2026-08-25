"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMarquee } from "@/components/home/brand-marquee";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { COLLECTION_SPOTLIGHTS, COMPACT_CATEGORIES, type CollectionTile } from "@/lib/collections";

function ViewMore({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="ff-btn-editorial inline-flex h-9 shrink-0 items-center gap-1 border border-black/25 px-4 text-[12px] font-medium tracking-wide text-ff-ink hover:border-black hover:bg-black hover:text-white"
    >
      view more
      <ArrowUpRight className="ff-btn-editorial__arrow size-3.5" strokeWidth={2} />
    </Link>
  );
}

function CollectionCard({ tile, sizes }: { tile: CollectionTile; sizes: string }) {
  return (
    <Link href={tile.href} className="ff-hover-card group relative block aspect-[3/4] overflow-hidden bg-[#d4d4d4] sm:aspect-[4/5]">
      <Image
        src={tile.image}
        alt={tile.title}
        fill
        sizes={sizes}
        className="ff-hover-card__media object-cover object-center"
      />
      <div className="ff-hover-card__overlay pointer-events-none absolute inset-0 bg-black/[0.08]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/70 via-black/35 to-transparent ff-hover-card__gradient sm:h-40" />
      <div className="ff-hover-card__content absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-4 pb-4 sm:px-5 sm:pb-5">
        <div className="min-w-0 pr-2">
          <h3 className="text-[1.55rem] font-semibold leading-[1.08] tracking-tight text-white sm:text-[1.85rem] lg:text-[2rem]">
            {tile.title}
          </h3>
          {tile.subtitle ? (
            <p className="mt-2 max-w-[24ch] text-[14px] font-medium leading-snug text-white/90 sm:text-[15px] lg:text-base">
              {tile.subtitle}
            </p>
          ) : null}
          {tile.meta ? (
            <p className="mt-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/70 sm:text-[13px]">
              {tile.meta}
            </p>
          ) : null}
        </div>
        <span
          className="ff-hover-card__arrow grid size-10 shrink-0 place-items-center rounded-full bg-white text-ff-ink group-hover:bg-ff-ink group-hover:text-white sm:size-11"
          aria-hidden
        >
          <ArrowUpRight className="size-[18px] sm:size-5" strokeWidth={2.4} />
        </span>
      </div>
    </Link>
  );
}

export function CollectionsBoard({ viewAllHref = "/collections" }: { viewAllHref?: string }) {
  return (
    <div>
      <Reveal variant="fade-in" y={12}>
        <BrandMarquee />
      </Reveal>

      <Reveal variant="blur-up" y={20} delay={0.05}>
        <div className="relative mb-5 flex flex-col gap-4 border-b border-black/10 pb-5 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-[1.55rem] font-extrabold leading-none tracking-tight text-ff-ink sm:text-[2.25rem] lg:text-[2.5rem]">
            Today&apos;s trends
          </h2>
          <ViewMore href={viewAllHref} />
        </div>
      </Reveal>

      <StaggerGroup className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5" stagger={0.12}>
        {COLLECTION_SPOTLIGHTS.map((tile) => (
          <StaggerItem key={tile.title} variant="scale-up">
            <CollectionCard tile={tile} sizes="(max-width: 640px) 100vw, 33vw" />
          </StaggerItem>
        ))}
      </StaggerGroup>

      <StaggerGroup className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-2.5 lg:grid-cols-4" stagger={0.07} delay={0.1}>
        {COMPACT_CATEGORIES.map((category) => (
          <StaggerItem key={category.title} variant="slide-right">
            <Link
              href={category.href}
              className="ff-hover-compact group flex items-start gap-3 border border-black/8 bg-white px-3 py-3 hover:border-black/20 hover:bg-[#fafafa]"
            >
              <span className="relative size-[58px] shrink-0 overflow-hidden bg-[#e8e8e8]">
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="58px"
                  className="ff-hover-compact__thumb object-cover"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="truncate text-[13px] font-semibold tracking-tight text-ff-ink">{category.title}</span>
                  <span className="shrink-0 border border-black/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-ff-muted">
                    {category.tag}
                  </span>
                </span>
                <span className="mt-1 block text-[11px] font-medium text-ff-muted">{category.count}</span>
                <span className="mt-1 block text-[11px] leading-snug text-ff-soft">{category.detail}</span>
              </span>
              <ArrowUpRight className="ff-hover-compact__arrow mt-0.5 size-3.5 shrink-0 text-ff-muted group-hover:text-ff-ink" />
            </Link>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}
