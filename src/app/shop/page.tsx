import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/home/product-card";
import { SiteFooter } from "@/components/home/site-footer";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ cat?: string }>;
}) {
  const { cat } = await searchParams;
  const items = cat ? PRODUCTS.filter((product) => product.category === cat) : PRODUCTS;

  return (
    <main className="min-h-dvh bg-[#ececec]">
      <header className="flex items-center justify-between px-4 py-5 sm:px-6 sm:py-6 lg:px-10">
        <Link href="/" className="text-sm font-semibold text-ff-ink">
          ← Fashion Forge
        </Link>
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ff-muted sm:text-[11px]">Shop</p>
      </header>
      <section className="px-4 pb-14 sm:px-6 sm:pb-16 lg:px-10">
        <h1 className="text-[1.75rem] font-extrabold tracking-tight text-ff-ink sm:text-4xl">{cat || "All garments"}</h1>
        <p className="mt-2 max-w-lg text-sm text-ff-muted">
          {cat
            ? "Pieces from this collection in the current Urban Atelier drop."
            : "The current Urban Atelier drop. Limited colours, built for everyday rotation."}
        </p>
        {items.length > 0 ? (
          <div className="mt-10 grid grid-cols-2 gap-2 sm:gap-2.5 md:grid-cols-3 lg:grid-cols-4">
            {items.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <p className="mt-10 text-sm text-ff-muted">This collection lands in the next drop.</p>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
