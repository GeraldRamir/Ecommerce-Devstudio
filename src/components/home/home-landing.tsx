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

export function HomeLanding() {
  const featured = PRODUCTS.slice(0, 4);
  const more = PRODUCTS.slice(4);

  return (
    <div className="relative overflow-x-clip bg-[#ececec]">
      <div className="border-y border-black/10 bg-ff-ink text-white">
        <Marquee className="py-3">
          {TICKER.map((item) => (
            <span key={item} className="mx-6 flex items-center gap-6 text-[11px] font-semibold uppercase tracking-[0.22em]">
              {item}
              <span className="size-1.5 rounded-full bg-ff-orange" />
            </span>
          ))}
        </Marquee>
      </div>

      <section className="px-4 py-12 sm:px-6 lg:px-10 lg:py-14">
        <CollectionsBoard />
      </section>

      <section className="px-4 py-12 sm:px-6 lg:px-10 lg:py-14">
        <NewArrivalsBoard products={featured} />
      </section>

      <section className="px-5 py-12 sm:px-8 lg:px-12">
        <Reveal variant="scale-up" y={40}>
          <div className="relative overflow-hidden rounded-[2.2rem] bg-[#d7d7d7] shadow-[0_30px_80px_rgba(0,0,0,0.12)]">
            <LookbookFilm />
          </div>
        </Reveal>
      </section>

      <ReviewsBoard />

      {more.length > 0 && (
        <section className="px-4 py-12 sm:px-6 lg:px-10 lg:py-14">
          <MoreFromDropBoard products={more} />
        </section>
      )}

      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <StaggerGroup className="grid gap-4 md:grid-cols-3" stagger={0.12}>
          {VALUES.map((value) => (
            <StaggerItem key={value.title} variant="fade-up">
              <article className="ff-value-card group h-full rounded-[1.7rem] bg-white/70 p-7 ring-1 ring-black/5">
                <p className="text-[11px] font-bold tracking-[0.2em] text-ff-orange">{value.index}</p>
                <span className="ff-value-card__line mt-4 block h-1 w-8 bg-ff-orange" />
                <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ff-ink">{value.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ff-muted">{value.copy}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <StudioStillsBoard products={[...PRODUCTS]} />

      <section className="px-5 pb-20 sm:px-8 lg:px-12">
        <PromoBanner />
      </section>

      <SiteFooter />
    </div>
  );
}
