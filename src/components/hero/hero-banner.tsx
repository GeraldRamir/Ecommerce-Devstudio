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

export function HeroBanner() {
  return (
    <section className="hero-wall relative isolate min-h-dvh overflow-hidden [clip-path:inset(0)]">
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
          className="h-[118%] w-auto max-w-none origin-bottom object-contain object-bottom lg:h-[132%]"
        />
      </div>

      <HeroNav />

      <div className="absolute left-5 top-[5.6rem] z-20 sm:left-8 lg:left-12 lg:top-[7.4rem]">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ff-ink">PREMIUME Garments</p>
        <span className="mt-1.5 block h-[2px] w-9 bg-ff-orange" />
      </div>

      <h1 className="absolute left-5 top-[8.4rem] z-20 max-w-[12rem] text-[clamp(3.4rem,16vw,4.6rem)] font-extrabold leading-[0.82] tracking-[-0.05em] text-ff-ink lg:hidden">
        Fashion Forge!
      </h1>

      <div className="absolute left-5 top-[16.5rem] z-20 max-w-[15rem] sm:left-8 lg:left-12 lg:top-[58%] lg:max-w-[16.5rem]">
        <p className="max-w-[13rem] text-[0.95rem] font-medium leading-snug tracking-tight text-ff-ink lg:text-[1.05rem]">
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

      <div className="absolute right-5 top-[5.6rem] z-20 text-right sm:right-8 lg:right-12 lg:top-[7.4rem]">
        <p className="text-[10px] font-medium text-ff-muted">Store Ratings</p>
        <div className="mt-1.5 inline-flex items-center gap-2 rounded-full bg-ff-ink px-3 py-1.5 text-white">
          <span className="text-[15px] font-bold leading-none">4.8</span>
          <Stars size="size-3" />
        </div>
      </div>

      <div className="absolute top-[47%] left-[38%] z-20 hidden -translate-x-1/2 lg:block xl:left-[40%]">
        <div className="relative grid size-[52px] place-items-center rounded-full border border-white/70 bg-white/55 text-[14px] font-semibold text-ff-ink shadow-[0_8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md">
          $22
          <ArrowUpRight className="absolute -right-1 -top-0.5 size-3.5 text-ff-ink/70" />
        </div>
      </div>

      <div className="absolute right-5 bottom-28 z-20 w-[min(260px,calc(100%-2.5rem))] sm:right-8 lg:right-12 lg:bottom-[8.5rem] lg:w-[270px]">
        <h2 className="text-[1.2rem] font-extrabold leading-none tracking-tight text-ff-ink">Louthies Hoddie!</h2>
        <p className="mt-2 text-[11.5px] font-medium leading-relaxed text-ff-soft">
          Soft heavyweight fleece cut in a relaxed oversized fit.
        </p>
        <div className="mt-3 grid grid-cols-3 gap-2 border-y border-black/10 py-2.5">
          {PRODUCT_STATS.map((stat) => (
            <div key={stat.label}>
              <p className="text-[0.98rem] font-extrabold leading-none tracking-tight text-ff-ink">{stat.value}</p>
              <p className="mt-1 text-[10px] font-medium text-ff-muted">{stat.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="text-[11.5px] font-medium text-ff-ink">
            Today&apos;s Price Only <span className="font-extrabold">$22</span>
          </p>
          <Link
            href="/shop/louthies-hoodie"
            className="inline-flex items-center gap-1.5 rounded-lg border border-black/15 bg-white/80 px-2.5 py-1.5 text-[11.5px] font-medium text-ff-ink shadow-sm transition duration-200 hover:bg-white"
          >
            add to cart
            <ShoppingCart className="size-3.5" strokeWidth={1.8} />
          </Link>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 z-20 w-[min(860px,calc(100%-1.5rem))] -translate-x-1/2 lg:bottom-6">
        <div className="glass-panel flex flex-col gap-3 rounded-full px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-3">
          <div className="min-w-0">
            <p className="text-[14px] font-extrabold tracking-tight text-ff-ink">Brand Specs!</p>
            <p className="text-[10px] font-medium text-ff-muted">Logistics reviews over wheelmeed</p>
          </div>
          <div className="flex flex-1 flex-wrap items-center justify-start gap-y-2 sm:justify-end">
            {BRAND_STATS.map((stat, index) => (
              <div key={stat.label} className="flex items-center">
                {index > 0 && <span className="mx-3.5 hidden h-7 w-px bg-black/15 sm:block" aria-hidden />}
                <div className="min-w-[6rem]">
                  <p className="text-[0.98rem] font-extrabold leading-none tracking-tight text-ff-ink">{stat.value}</p>
                  <p className="mt-1 text-[10px] font-medium text-ff-muted">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
