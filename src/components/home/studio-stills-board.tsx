"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { formatMoney, type Product } from "@/lib/products";

type StillTile = {
  product: Product;
  index: string;
  layout: "hero" | "tall" | "wide" | "square";
};

function buildLayout(products: Product[]): StillTile[] {
  const layouts: StillTile["layout"][] = ["hero", "square", "square", "tall", "square", "wide", "square"];
  return products.map((product, i) => ({
    product,
    index: String(i + 1).padStart(2, "0"),
    layout: layouts[i] ?? "square",
  }));
}

const layoutClass: Record<StillTile["layout"], string> = {
  hero: "col-span-2 row-span-2 min-h-[220px] sm:min-h-[360px] lg:min-h-[420px]",
  tall: "col-span-1 row-span-2 min-h-[220px] sm:min-h-[320px]",
  wide: "col-span-2 min-h-[160px] sm:min-h-[220px]",
  square: "col-span-1 min-h-[150px] sm:min-h-[200px]",
};

function StillCard({ tile, className }: { tile: StillTile; className: string }) {
  const { product, index, layout } = tile;

  return (
    <Link
      href={`/shop/${product.slug}`}
      className={`ff-still-card group relative block h-full overflow-hidden border border-black/10 bg-[#d6d6d6] ${className}`}
    >
      <Image
        src={product.image}
        alt={product.name}
        fill
        sizes={
          layout === "hero"
            ? "(max-width: 640px) 100vw, 50vw"
            : layout === "wide"
              ? "(max-width: 640px) 100vw, 66vw"
              : "(max-width: 640px) 50vw, 25vw"
        }
        className="ff-still-card__image object-cover object-center grayscale contrast-[1.05] brightness-[0.94] saturate-0 transition duration-700 ease-out group-hover:scale-[1.05] group-hover:brightness-100"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/5 opacity-80 transition duration-500 group-hover:opacity-95" />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3 sm:p-4">
        <span className="border border-white/25 bg-black/35 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm sm:text-[10px]">
          Frame {index}
        </span>
        <span className="grid size-8 place-items-center border border-white/20 bg-white/10 text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100 sm:size-9">
          <ArrowUpRight className="size-3.5 sm:size-4" strokeWidth={2.2} />
        </span>
      </div>

      <div className="absolute inset-x-0 bottom-0 translate-y-2 p-3 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">{product.category}</p>
        <p className="mt-1 text-sm font-semibold tracking-tight text-white sm:text-base">{product.name}</p>
        <p className="mt-1 text-[11px] font-medium text-white/70">{formatMoney(product.price)}</p>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-3 transition duration-500 group-hover:opacity-0 sm:p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/80">{product.category}</p>
        <p className="mt-1 text-[13px] font-semibold text-white sm:text-sm">{product.name}</p>
      </div>
    </Link>
  );
}

export function StudioStillsBoard({ products }: { products: Product[] }) {
  const tiles = buildLayout(products);

  return (
    <section className="border-t border-black/10 bg-[#f3f3f3] px-4 py-12 sm:px-6 lg:px-10 lg:py-14">
      <Reveal variant="blur-up" y={24}>
        <div className="mb-5 flex flex-col gap-4 border-b border-black/10 pb-5 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ff-muted">On film</p>
            <h2 className="mt-2 text-[1.55rem] font-extrabold leading-none tracking-tight text-ff-ink sm:text-[2.25rem] lg:text-[2.5rem]">
              Studio stills
            </h2>
            <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-ff-muted sm:text-sm">
              A contact sheet from the Forge studio — every piece shot in washed neutrals, natural light and zero noise.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ff-muted">@fashionforge</p>
            <Link
              href="/lookbook"
              className="ff-btn-editorial inline-flex h-9 items-center gap-1 border border-black/25 px-4 text-[12px] font-medium tracking-wide text-ff-ink hover:border-black hover:bg-black hover:text-white"
            >
              View lookbook
              <ArrowUpRight className="ff-btn-editorial__arrow size-3.5" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </Reveal>

      <StaggerGroup
        className="grid grid-cols-2 gap-2 auto-rows-fr sm:gap-2.5 lg:grid-cols-4 lg:gap-3"
        stagger={0.06}
      >
        {tiles.map((tile) => (
          <StaggerItem key={tile.product.slug} variant="scale-up" className={layoutClass[tile.layout]}>
            <StillCard tile={tile} className="h-full min-h-[inherit]" />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
