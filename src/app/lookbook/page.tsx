import Link from "next/link";
import { SiteFooter } from "@/components/home/site-footer";
import { LookbookFilm } from "@/components/home/lookbook-film";

export default function LookbookPage() {
  return (
    <main className="min-h-dvh bg-[#ececec]">
      <header className="flex items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
        <Link href="/" className="text-sm font-semibold text-ff-ink">
          ← Fashion Forge
        </Link>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ff-muted">Lookbook</p>
      </header>
      <section className="px-5 pb-16 sm:px-8 lg:px-12">
        <h1 className="text-4xl font-extrabold tracking-tight text-ff-ink">Lookbook 08</h1>
        <p className="mt-3 max-w-xl text-sm text-ff-muted">
          Crafted for comfort / built to last. The Urban Atelier film.
        </p>
        <div className="relative mt-8 overflow-hidden rounded-[2rem]">
          <LookbookFilm />
        </div>
        <Link href="/shop" className="orange-glow mt-8 inline-flex rounded-full bg-ff-orange px-5 py-2.5 text-sm font-semibold text-white">
          Shop the look
        </Link>
      </section>
      <SiteFooter />
    </main>
  );
}
