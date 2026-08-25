import { PRODUCTS } from "@/lib/products";
import { SiteFooter } from "@/components/home/site-footer";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { Marquee } from "@/components/motion/marquee";
import { LookbookFilm } from "@/components/home/lookbook-film";
import { CollectionsBoard } from "@/components/home/collections-board";
import { NewArrivalsBoard } from "@/components/home/new-arrivals-board";
import { MoreFromDropBoard } from "@/components/home/more-from-drop-board";
import { StudioStillsBoard } from "@/components/home/studio-stills-board";
import { ReviewsBoard } from "@/components/home/reviews-board";
import { PromoBanner } from "@/components/home/promo-banner";

const VALUES = [
  { index: "01", title: "Crafted comfort", copy: "Heavyweight fabrics cut for all-day wear without losing shape." },
  { index: "02", title: "Built to last", copy: "Reinforced seams and washed finishes made for real seasons." },
  { index: "03", title: "Timeless drops", copy: "Small capsules, not noise. Pieces that stay in rotation." },
];

const TICKER = ["Urban Atelier", "Crafted for comfort", "Built to last", "Timeless essentials", "Drop 01", "Limited colours"];

const SECTION = "px-4 py-10 sm:px-6 sm:py-12 lg:px-10 lg:py-14";

export function HomeLanding() {
  const featured = PRODUCTS.slice(0, 4);
  const more = PRODUCTS.slice(4);

  return (
    <div className="relative overflow-x-clip bg-[#ececec]">
      <div className="border-y border-black/10 bg-ff-ink text-white">
        <Marquee className="py-2.5 sm:py-3">
          {TICKER.map((item) => (
            <span key={item} className="mx-4 flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.2em] sm:mx-6 sm:gap-6 sm:text-[11px] sm:tracking-[0.22em]">
              {item}
              <span className="size-1.5 rounded-full bg-ff-orange" />
            </span>
          ))}
        </Marquee>
      </div>

      <section className={SECTION}>
        <CollectionsBoard />
      </section>

      <section className={SECTION}>
        <NewArrivalsBoard products={featured} />
      </section>

      <section className={SECTION}>
        <Reveal variant="scale-up" y={40}>
          <div className="relative overflow-hidden rounded-[1.25rem] bg-[#d7d7d7] shadow-[0_30px_80px_rgba(0,0,0,0.12)] sm:rounded-[1.75rem] lg:rounded-[2.2rem]">
            <LookbookFilm />
          </div>
        </Reveal>
      </section>

      <ReviewsBoard />

      {more.length > 0 && (
        <section className={SECTION}>
          <MoreFromDropBoard products={more} />
        </section>
      )}

      <section className={SECTION}>
        <StaggerGroup className="grid gap-3 sm:gap-4 md:grid-cols-3" stagger={0.12}>
          {VALUES.map((value) => (
            <StaggerItem key={value.title} variant="fade-up">
              <article className="ff-value-card group h-full rounded-[1.35rem] bg-white/70 p-5 ring-1 ring-black/5 sm:rounded-[1.7rem] sm:p-7">
                <p className="text-[11px] font-bold tracking-[0.2em] text-ff-orange">{value.index}</p>
                <span className="ff-value-card__line mt-4 block h-1 w-8 bg-ff-orange" />
                <h3 className="mt-4 text-xl font-extrabold tracking-tight text-ff-ink sm:mt-5 sm:text-2xl">{value.title}</h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-ff-muted sm:mt-3 sm:text-sm">{value.copy}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <StudioStillsBoard products={[...PRODUCTS]} />

      <section className="px-4 pb-14 pt-2 sm:px-6 sm:pb-20 lg:px-10">
        <PromoBanner />
      </section>

      <SiteFooter />
    </div>
  );
}
