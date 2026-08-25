"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { formatMoney, type Product } from "@/lib/products";

function ShopAllLink({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className="ff-btn-editorial inline-flex h-9 shrink-0 items-center gap-1 border border-black/25 px-4 text-[12px] font-medium tracking-wide text-ff-ink hover:border-black hover:bg-black hover:text-white"
    >
      View drop
      <ArrowUpRight className="ff-btn-editorial__arrow size-3.5" strokeWidth={2} />
    </Link>
  );
}

function FeatureProduct({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="ff-drop-feature group grid overflow-hidden border border-black/10 bg-white sm:grid-cols-[1.05fr_0.95fr]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#dcdcdc] sm:aspect-auto sm:min-h-[360px]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, 55vw"
          className="ff-drop-feature__image object-cover object-center transition duration-700 ease-out group-hover:scale-[1.04]"
        />
        {product.badge ? (
          <span className="absolute left-0 top-0 bg-ff-ink px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-white sm:text-[10px]">
            {product.badge}
          </span>
        ) : null}
      </div>

      <div className="flex flex-col justify-between px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ff-muted">Featured piece</p>
          <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ff-orange">{product.category}</p>
          <h3 className="mt-3 text-[1.65rem] font-extrabold leading-tight tracking-tight text-ff-ink sm:text-[2rem]">
            {product.name}
          </h3>
          {product.description ? (
            <p className="mt-4 max-w-md text-[13px] leading-relaxed text-ff-muted sm:text-sm">{product.description}</p>
          ) : null}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-ff-ink">
              <Star className="size-3.5 fill-ff-star text-ff-star" />
              {product.rating.toFixed(1)}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ff-soft">
              {product.colors.length} colours available
            </span>
          </div>
        </div>

        <div className="mt-8 flex items-end justify-between gap-4 border-t border-black/10 pt-5">
          <p className="text-[1.35rem] font-semibold tabular-nums tracking-tight text-ff-ink sm:text-[1.5rem]">
            {formatMoney(product.price)}
          </p>
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.14em] text-ff-ink transition duration-300 group-hover:gap-2">
            Shop piece
            <ArrowUpRight className="size-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function CompactDropCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/shop/${product.slug}`}
      className="ff-drop-compact group flex h-full flex-col overflow-hidden border border-black/10 bg-white"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#d8d8d8]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover object-center transition duration-700 ease-out group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-black/0 transition duration-500 group-hover:bg-black/[0.08]" />
        {product.badge ? (
          <span className="absolute left-0 top-0 bg-ff-ink/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-white">
            {product.badge}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col justify-between px-4 py-4 sm:px-5 sm:py-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ff-muted">{product.category}</p>
          <h3 className="mt-1.5 text-base font-semibold tracking-tight text-ff-ink sm:text-[17px]">{product.name}</h3>
          {product.description ? (
            <p className="mt-2 line-clamp-2 text-[12px] leading-relaxed text-ff-muted">{product.description}</p>
          ) : null}
        </div>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-sm font-semibold tabular-nums text-ff-ink sm:text-base">{formatMoney(product.price)}</p>
          <span className="grid size-8 place-items-center border border-black/15 text-ff-ink transition duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
            <ArrowUpRight className="size-3.5" strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function MoreFromDropBoard({
  products,
  shopHref = "/shop",
}: {
  products: Product[];
  shopHref?: string;
}) {
  if (products.length === 0) return null;

  const [featured, ...rest] = products;

  return (
    <div>
      <Reveal variant="blur-up" y={24}>
        <div className="mb-5 flex flex-col gap-4 border-b border-black/10 pb-5 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ff-muted">Extended edit</p>
            <h2 className="mt-2 text-[1.55rem] font-extrabold leading-none tracking-tight text-ff-ink sm:text-[2.25rem] lg:text-[2.5rem]">
              More from the drop
            </h2>
            <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-ff-muted sm:text-sm">
              Layering pieces, runners and accessories that complete the capsule — cut with the same washed palette and heavyweight hand-feel.
            </p>
          </div>
          <ShopAllLink href={shopHref} />
        </div>
      </Reveal>

      <StaggerGroup className="space-y-2.5" stagger={0.1}>
        {featured ? (
          <StaggerItem variant="scale-up">
            <FeatureProduct product={featured} />
          </StaggerItem>
        ) : null}

        {rest.length > 0 ? (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {rest.map((product) => (
              <StaggerItem key={product.slug} variant="fade-up">
                <CompactDropCard product={product} />
              </StaggerItem>
            ))}
          </div>
        ) : null}
      </StaggerGroup>
    </div>
  );
}
