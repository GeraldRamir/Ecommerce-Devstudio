"use client";

import Image from "next/image";
import { BadgeCheck, Star } from "lucide-react";
import { Marquee } from "@/components/motion/marquee";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { cn } from "@/lib/utils";

type Review = {
  name: string;
  city: string;
  role: string;
  product: string;
  productImage: string;
  size: string;
  quote: string;
  detail: string;
  rating: number;
  date: string;
  initials: string;
};

const REVIEWS: Review[] = [
  {
    name: "Maya Reyes",
    city: "Santo Domingo",
    role: "Stylist",
    product: "Louthies Hoodie",
    productImage: "/images/hero-model.png",
    size: "M · Oversized fit",
    quote: "The hoodie feels expensive in the best way. Soft, heavy, zero pills after a month of wear.",
    detail: "Ordered in stone. Fabric weight is closer to premium street labels than fast fashion.",
    rating: 5,
    date: "Mar 12, 2026",
    initials: "MR",
  },
  {
    name: "Leo Andrade",
    city: "Miami",
    role: "Creative director",
    product: "Utility Cargo",
    productImage: "/images/product-cargo.png",
    size: "32 · Relaxed taper",
    quote: "Quiet streetwear. I wore the cargos three days straight and they still looked pressed.",
    detail: "Pockets sit flat, the cuff holds shape, and the wash reads neutral under daylight.",
    rating: 5,
    date: "Feb 28, 2026",
    initials: "LA",
  },
  {
    name: "Noa Kim",
    city: "Madrid",
    role: "Photographer",
    product: "Atelier Cap",
    productImage: "/images/product-cap.png",
    size: "One size · Low profile",
    quote: "Finally a cap that sits right and does not scream logo. The washed cotton is perfect.",
    detail: "Brim curve stays clean after travel. The crown does not collapse on longer wear.",
    rating: 5,
    date: "Feb 19, 2026",
    initials: "NK",
  },
  {
    name: "Ivy Santos",
    city: "CDMX",
    role: "Buyer",
    product: "Studio Overshirt",
    productImage: "/images/product-overshirt.png",
    size: "L · Layering fit",
    quote: "The drop feels edited. Nothing extra, everything useful. I already reordered the overshirt.",
    detail: "Canvas has structure without stiffness. Works open over a tee or buttoned for evening.",
    rating: 4,
    date: "Jan 30, 2026",
    initials: "IS",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star
          key={index}
          className={cn("size-3", index < count ? "fill-ff-star text-ff-star" : "text-black/12")}
        />
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="ff-hover-review group relative w-[min(92vw,420px)] shrink-0 border border-black/10 bg-white sm:w-[400px]">
      <div className="grid grid-cols-[88px_1fr] gap-0 border-b border-black/8">
        <div className="relative aspect-square overflow-hidden bg-[#ececec]">
          <Image
            src={review.productImage}
            alt={review.product}
            fill
            sizes="88px"
            className="object-cover transition duration-700 ease-out group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col justify-center px-4 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ff-orange">Verified purchase</p>
          <p className="mt-1 text-sm font-semibold tracking-tight text-ff-ink">{review.product}</p>
          <p className="mt-0.5 text-[11px] text-ff-muted">{review.size}</p>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <Stars count={review.rating} />
          <span className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.12em] text-ff-muted">
            <BadgeCheck className="size-3 text-ff-orange" />
            Verified
          </span>
        </div>

        <blockquote className="mt-3 text-[14px] leading-[1.65] text-ff-ink">&ldquo;{review.quote}&rdquo;</blockquote>
        <p className="mt-2.5 text-[12px] leading-relaxed text-ff-muted">{review.detail}</p>

        <figcaption className="mt-4 flex items-center gap-3 border-t border-black/8 pt-4">
          <span className="grid size-8 shrink-0 place-items-center bg-ff-ink text-[10px] font-bold text-white">
            {review.initials}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[13px] font-semibold text-ff-ink">{review.name}</span>
            <span className="block text-[11px] text-ff-muted">
              {review.role} · {review.city}
            </span>
          </span>
          <time className="shrink-0 text-[10px] font-medium uppercase tracking-[0.1em] text-ff-muted">{review.date}</time>
        </figcaption>
      </div>
    </figure>
  );
}

export function ReviewsBoard() {
  return (
    <section className="border-t border-black/10 px-4 py-10 sm:px-6 sm:py-12 lg:px-10">
      <Reveal variant="blur-up" y={28}>
        <div className="mb-6 flex flex-col gap-5 lg:mb-7 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ff-orange">Client reviews</p>
            <h2 className="mt-2 text-[1.55rem] font-extrabold leading-tight tracking-tight text-ff-ink sm:text-3xl">
              Worn in the city. Reviewed after wear.
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-ff-muted">
              Real fit notes, fabric feedback and repeat purchases from the current drop.
            </p>
          </div>
          <StaggerGroup className="grid grid-cols-3 border border-black/10 bg-white sm:max-w-md lg:min-w-[360px] lg:max-w-none" stagger={0.08}>
            {[
              { label: "Rating", value: "4.9" },
              { label: "Verified", value: "2.4k" },
              { label: "Repurchase", value: "96%" },
            ].map((stat, index) => (
              <StaggerItem key={stat.label} variant="fade-up">
                <div className={cn("px-2.5 py-2.5 sm:px-4 sm:py-3", index < 2 && "border-r border-black/10")}>
                  <dt className="text-[8px] font-semibold uppercase tracking-[0.14em] text-ff-muted sm:text-[9px] sm:tracking-[0.16em]">{stat.label}</dt>
                  <dd className="mt-1 text-lg font-extrabold text-ff-ink sm:text-xl">{stat.value}</dd>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </Reveal>

      <Reveal variant="fade-up" y={32} delay={0.1}>
        <div className="ff-marquee-fade relative overflow-hidden border-y border-black/10 bg-[#f3f3f3] py-4">
          <Marquee slow className="py-1">
            {REVIEWS.map((review) => (
              <div key={review.name} className="mx-2">
                <ReviewCard review={review} />
              </div>
            ))}
          </Marquee>
        </div>
      </Reveal>
    </section>
  );
}
