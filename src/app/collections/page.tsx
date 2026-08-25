import Link from "next/link";
import { CollectionsBoard } from "@/components/home/collections-board";
import { SiteFooter } from "@/components/home/site-footer";

export default function CollectionsPage() {
  return (
    <main className="min-h-dvh bg-[#ececec]">
      <header className="flex items-center justify-between px-5 py-6 sm:px-8 lg:px-10">
        <Link href="/" className="text-sm font-semibold text-ff-ink">
          ← Fashion Forge
        </Link>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ff-muted">Collections</p>
      </header>
      <section className="px-4 pb-16 sm:px-6 lg:px-10">
        <CollectionsBoard viewAllHref="/shop" />
      </section>
      <SiteFooter />
    </main>
  );
}
