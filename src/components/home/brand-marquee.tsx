"use client";

import type { ReactNode } from "react";
import { Marquee } from "@/components/motion/marquee";
import { FASHION_BRANDS } from "@/lib/brands";

function NikeLogo() {
  return (
    <svg viewBox="0 0 96 36" className="h-9 w-[96px]" aria-hidden>
      <path
        fill="currentColor"
        d="M91 5.5C74 14 49 24 30 29c-11.5 2.6-20 3.6-27 3.1 16.8-7.2 33-15 48-23 11.7-6.4 23-13 33-19 2.4-1.4 4.8-2.4 7.2-3.5-2.9 4.8-6.4 10.4-10.2 18.4Z"
      />
    </svg>
  );
}

function AdidasLogo() {
  return (
    <svg viewBox="0 0 112 40" className="h-9 w-[112px]" aria-hidden>
      <path fill="currentColor" d="M6 10h24l-8 16H6l8-16Zm30 0h24l-8 16H36l8-16Zm30 0h24l-8 16H66l8-16Z" />
      <text x="0" y="36" fill="currentColor" fontSize="11" fontWeight="900" letterSpacing="0.06em">
        adidas
      </text>
    </svg>
  );
}

function NorthFaceLogo() {
  return (
    <svg viewBox="0 0 156 40" className="h-9 w-[156px]" aria-hidden>
      <path fill="currentColor" d="M10 30 24 6h8l14 24h-8l-3.5-7h-13l-3.5 7H10Zm17-12h8.5L24 11.5 27 18Z" />
      <text x="44" y="24" fill="currentColor" fontSize="10" fontWeight="900" letterSpacing="0.16em">
        THE NORTH FACE
      </text>
    </svg>
  );
}

function SupremeLogo() {
  return (
    <svg viewBox="0 0 120 40" className="h-9 w-[120px]" aria-hidden>
      <text x="0" y="28" fill="currentColor" fontSize="22" fontWeight="900" fontStyle="italic">
        Supreme
      </text>
    </svg>
  );
}

function NewBalanceLogo() {
  return (
    <svg viewBox="0 0 140 40" className="h-9 w-[140px]" aria-hidden>
      <text x="0" y="26" fill="currentColor" fontSize="15" fontWeight="900" letterSpacing="0.02em">
        new balance
      </text>
    </svg>
  );
}

function TextLogo({ label, width, className }: { label: string; width: number; className?: string }) {
  return (
    <svg viewBox={`0 0 ${width} 40`} style={{ width }} className={`h-9 ${className ?? ""}`} aria-hidden>
      <text x="0" y="26" fill="currentColor" fontSize="15" fontWeight="900" letterSpacing="0.12em">
        {label}
      </text>
    </svg>
  );
}

const LOGO_MAP: Record<string, () => ReactNode> = {
  nike: NikeLogo,
  adidas: AdidasLogo,
  "north-face": NorthFaceLogo,
  supreme: SupremeLogo,
  "new-balance": NewBalanceLogo,
  stussy: () => <TextLogo label="STÜSSY" width={108} />,
  carhartt: () => <TextLogo label="carhartt" width={116} className="[&_text]:normal-case [&_text]:tracking-[0.04em]" />,
  patagonia: () => <TextLogo label="patagonia" width={128} className="[&_text]:normal-case [&_text]:tracking-[0.04em]" />,
  "off-white": () => <TextLogo label="OFF-WHITE" width={130} />,
  balenciaga: () => <TextLogo label="BALENCIAGA" width={148} />,
};

export function BrandMarquee() {
  return (
    <div className="mb-6 border-b border-black/10 pb-7 sm:mb-8">
      <p className="mb-5 text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-ff-muted">
        Carried labels
      </p>
      <div className="ff-marquee-fade-light relative h-10 overflow-hidden py-1 sm:h-12 md:h-14">
        <Marquee slow className="flex h-10 items-center py-0 sm:h-12 md:h-14">
          {FASHION_BRANDS.map((brand) => {
            const Logo = LOGO_MAP[brand.id];
            return (
              <span
                key={brand.id}
                className="mx-6 inline-flex h-10 shrink-0 items-center justify-center text-ff-ink sm:mx-10 sm:h-12 md:mx-14 md:h-14"
                aria-label={brand.label}
              >
                <span className="inline-flex origin-center scale-[1.25] sm:scale-[1.55] md:scale-[1.7]">
                  {Logo ? <Logo /> : <span className="text-xl font-black">{brand.label}</span>}
                </span>
              </span>
            );
          })}
        </Marquee>
      </div>
    </div>
  );
}
