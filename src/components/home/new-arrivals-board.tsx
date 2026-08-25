"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProductCard } from "@/components/home/product-card";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import type { Product } from "@/lib/products";

function ShopAllLink({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="ff-btn-editorial inline-flex h-9 shrink-0 items-center gap-1 border border-black/25 px-4 text-[12px] font-medium tracking-wide text-ff-ink hover:border-black hover:bg-black hover:text-white"
    >
      Shop all
      <ArrowUpRight className="ff-btn-editorial__arrow size-3.5" strokeWidth={2} />
    </Link>
  );
}

export function NewArrivalsBoard({
  products,
  shopHref = "/shop",
}: {
  products: Product[];
  shopHref?: string;
}) {
  return (
    <div>
      <Reveal variant="blur-up" y={24}>
        <div className="mb-5 flex flex-col gap-4 border-b border-black/10 pb-5 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ff-muted">
              Drop 01 · Spring capsule
            </p>
            <h2 className="mt-2 text-[1.55rem] font-extrabold leading-none tracking-tight text-ff-ink sm:text-[2.25rem] lg:text-[2.5rem]">
              New arrivals
            </h2>
            <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-ff-muted sm:text-sm">
              Six pieces in washed neutrals — engineered for rotation from weekday layers to weekend ease.
            </p>
          </div>
          <ShopAllLink href={shopHref} />
        </div>
      </Reveal>

      <StaggerGroup className="grid grid-cols-2 gap-2 sm:gap-2.5 md:grid-cols-3 lg:grid-cols-4" stagger={0.08}>
        {products.map((product, index) => (
          <StaggerItem key={product.slug} variant="fade-up">
            <ProductCard product={product} priority={index < 2} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}
