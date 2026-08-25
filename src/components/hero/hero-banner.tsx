import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Play, ShoppingCart, Star } from "lucide-react";
import { HeroNav } from "@/components/hero/hero-nav";

const PRODUCT_STATS = [
  { value: "15+", label: "Stores" },
  { value: "60+", label: "Colours" },
  { value: "150m", label: "Sold out" },
];

const BRAND_STATS = [
  { value: "122+", label: "Active Stores" },
  { value: "100k", label: "App Downloads" },
  { value: "20k+", label: "Active Users" },
];

function Stars({ size = "size-3.5" }: { size?: string }) {
  return (
    <span className="flex items-center gap-0.5 text-ff-star" aria-hidden>
      {Array.from({ length: 4 }).map((_, index) => (
        <Star key={index} className={`${size} fill-current`} />
      ))}
    </span>
  );
}

function ProductCardPanel({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-[1.15rem] font-extrabold leading-none tracking-tight text-ff-ink sm:text-[1.2rem]">
        Louthies Hoddie!
      </h2>
      <p className="mt-2 text-[11px] font-medium leading-relaxed text-ff-soft sm:text-[11.5px]">
        Soft heavyweight fleece cut in a relaxed oversized fit.
      </p>
      <div className="mt-3 grid grid-cols-3 gap-1.5 border-y border-black/10 py-2.5 sm:gap-2">
        {PRODUCT_STATS.map((stat) => (
          <div key={stat.label} className="min-w-0 text-center sm:text-left">
            <p className="text-[0.9rem] font-extrabold leading-none tracking-tight text-ff-ink sm:text-[0.98rem]">
              {stat.value}
            </p>
            <p className="mt-1 text-[9px] font-medium text-ff-muted sm:text-[10px]">{stat.label}</p>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-col gap-2.5 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between">
        <p className="text-[11px] font-medium text-ff-ink sm:text-[11.5px]">
          Today&apos;s Price Only <span className="font-extrabold">$22</span>
        </p>
        <Link
          href="/shop/louthies-hoodie"
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-black/15 bg-white/80 px-3 py-2 text-[11px] font-medium text-ff-ink shadow-sm transition duration-200 hover:bg-white sm:text-[11.5px]"
        >
          add to cart
          <ShoppingCart className="size-3.5" strokeWidth={1.8} />
        </Link>
      </div>
    </div>
  );
}

function BrandSpecsBar() {
  return (
    <div className="absolute bottom-3 left-1/2 z-20 w-[min(860px,calc(100%-1rem))] -translate-x-1/2 sm:bottom-4 lg:bottom-6">
      <div className="glass-panel flex flex-col gap-3 rounded-2xl px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-6 sm:py-3">
        <div className="min-w-0">
          <p className="text-[13px] font-extrabold tracking-tight text-ff-ink sm:text-[14px]">Brand Specs!</p>
          <p className="text-[9px] font-medium text-ff-muted sm:text-[10px]">Logistics reviews over wheelmeed</p>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-1 sm:flex-wrap sm:items-center sm:justify-end sm:gap-y-2">
          {BRAND_STATS.map((stat, index) => (
            <div key={stat.label} className="flex items-center sm:contents">
              {index > 0 && <span className="mx-3.5 hidden h-7 w-px bg-black/15 sm:block" aria-hidden />}
              <div className="min-w-0 text-center sm:min-w-[5.5rem] sm:text-left">
                <p className="text-[0.88rem] font-extrabold leading-none tracking-tight text-ff-ink sm:text-[0.98rem]">
                  {stat.value}
                </p>
                <p className="mt-1 text-[9px] font-medium text-ff-muted sm:text-[10px]">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroBanner() {
  return (
    <section className="hero-wall relative isolate min-h-dvh overflow-hidden pb-[7.5rem] sm:pb-[8rem] lg:pb-0 [clip-path:inset(0)]">
      <div className="hero-noise" />
      <div className="hero-grain" />

      <h1 className="pointer-events-none absolute inset-x-[2vw] top-[26%] z-[5] hidden items-start justify-between lg:flex xl:inset-x-[3vw]">
        <span className="-mr-[9vw] text-[clamp(5.8rem,12.8vw,11.25rem)] font-extrabold leading-[0.78] tracking-[-0.065em] text-ff-ink">
          Fashion
        </span>
        <span className="-ml-[9vw] text-right text-[clamp(5.8rem,12.8vw,11.25rem)] font-extrabold leading-[0.78] tracking-[-0.065em] text-ff-ink">
          Forge!
        </span>
      </h1>

      <div className="pointer-events-none absolute inset-0 z-10 flex justify-center overflow-hidden">
        <Image
          src="/images/hero-model.png"
          alt="Model wearing the Louthies Hoodie from the Urban Atelier collection"
          width={980}
          height={1300}
          priority
          className="h-[92%] w-auto max-w-none origin-bottom object-contain object-bottom sm:h-[105%] lg:h-[132%]"
        />
      </div>

      <HeroNav />

      {/* Mobile / tablet flow layout */}
      <div className="relative z-20 flex flex-col gap-5 px-4 pt-1 sm:px-6 lg:hidden">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ff-ink">PREMIUME Garments</p>
            <span className="mt-1.5 block h-[2px] w-9 bg-ff-orange" />
          </div>
          <div className="shrink-0 text-right">
            <p className="text-[10px] font-medium text-ff-muted">Store Ratings</p>
            <div className="mt-1.5 inline-flex items-center gap-2 rounded-full bg-ff-ink px-3 py-1.5 text-white">
              <span className="text-[14px] font-bold leading-none sm:text-[15px]">4.8</span>
              <Stars size="size-3" />
            </div>
          </div>
        </div>

        <h1 className="max-w-[14rem] text-[clamp(2.75rem,12vw,4rem)] font-extrabold leading-[0.84] tracking-[-0.05em] text-ff-ink sm:max-w-none">
          Fashion Forge!
        </h1>

        <div className="max-w-md">
          <p className="text-[0.9rem] font-medium leading-snug tracking-tight text-ff-ink sm:text-[0.95rem]">
            we make sure you look diffrent!
          </p>
          <p className="mt-2.5 text-[12px] font-medium leading-relaxed text-ff-muted">
            Premium caps built for comfort made to elevate your everyday.
          </p>
          <div className="mt-4 flex flex-col gap-2.5 min-[400px]:flex-row min-[400px]:flex-wrap min-[400px]:items-center">
            <Link
              href="/shop"
              className="orange-glow inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ff-orange px-5 text-[13px] font-semibold text-white transition duration-200 hover:bg-ff-orange-deep"
            >
              Shop Collection
              <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/lookbook"
              className="inline-flex h-11 items-center justify-center gap-2 text-[13px] font-medium text-ff-ink transition duration-200 hover:text-ff-orange"
            >
              <span className="grid size-8 place-items-center rounded-full border border-black/10 bg-white/50 backdrop-blur-md">
                <Play className="size-3 fill-ff-ink" />
              </span>
              Watch Lookbook
            </Link>
          </div>
        </div>

        <div className="mt-1 rounded-2xl border border-black/10 bg-white/55 p-4 backdrop-blur-md sm:p-5">
          <ProductCardPanel />
        </div>
      </div>

      {/* Desktop absolute layout */}
      <div className="hidden lg:contents">
        <div className="absolute left-12 top-[7.4rem] z-20">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ff-ink">PREMIUME Garments</p>
          <span className="mt-1.5 block h-[2px] w-9 bg-ff-orange" />
        </div>

        <div className="absolute left-12 top-[58%] z-20 max-w-[16.5rem]">
          <p className="max-w-[13rem] text-[1.05rem] font-medium leading-snug tracking-tight text-ff-ink">
            we make sure you look diffrent!
          </p>
          <p className="mt-3 max-w-[14rem] text-[12px] font-medium leading-relaxed text-ff-muted">
            Premium caps built for comfort made to elevate your everyday.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href="/shop"
              className="orange-glow inline-flex items-center gap-2 rounded-full bg-ff-orange px-4 py-2 text-[12.5px] font-semibold text-white transition duration-200 hover:bg-ff-orange-deep"
            >
              Shop Collection
              <ArrowRight className="size-3.5" />
            </Link>
            <Link
              href="/lookbook"
              className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ff-ink transition duration-200 hover:text-ff-orange"
            >
              <span className="grid size-8 place-items-center rounded-full border border-black/10 bg-white/50 backdrop-blur-md">
                <Play className="size-3 fill-ff-ink" />
              </span>
              Watch Lookbook
            </Link>
          </div>
        </div>

        <div className="absolute right-12 top-[7.4rem] z-20 text-right">
          <p className="text-[10px] font-medium text-ff-muted">Store Ratings</p>
          <div className="mt-1.5 inline-flex items-center gap-2 rounded-full bg-ff-ink px-3 py-1.5 text-white">
            <span className="text-[15px] font-bold leading-none">4.8</span>
            <Stars size="size-3" />
          </div>
        </div>

        <div className="absolute top-[47%] left-[38%] z-20 -translate-x-1/2 xl:left-[40%]">
          <div className="relative grid size-[52px] place-items-center rounded-full border border-white/70 bg-white/55 text-[14px] font-semibold text-ff-ink shadow-[0_8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md">
            $22
            <ArrowUpRight className="absolute -right-1 -top-0.5 size-3.5 text-ff-ink/70" />
          </div>
        </div>

        <div className="absolute right-12 bottom-[8.5rem] z-20 w-[270px]">
          <ProductCardPanel />
        </div>
      </div>

      <BrandSpecsBar />
    </section>
  );
}
