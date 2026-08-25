import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import { formatMoney, getProduct, PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/home/product-card";
import { SiteFooter } from "@/components/home/site-footer";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((item) => item.slug !== product.slug).slice(0, 4);

  return (
    <main className="min-h-dvh bg-[#ececec]">
      <header className="flex items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
        <Link href="/shop" className="text-sm font-semibold text-ff-ink">
          ← Shop
        </Link>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ff-muted">{product.category}</p>
      </header>

      <section className="grid gap-10 px-5 pb-16 lg:grid-cols-2 lg:px-12">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-[#dedede]">
          <Image src={product.image} alt={product.name} fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>
        <div className="flex flex-col justify-center lg:max-w-md">
          {product.badge && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ff-orange">{product.badge}</p>
          )}
          <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-ff-ink">{product.name}</h1>
          <p className="mt-4 text-2xl font-extrabold text-ff-ink">{formatMoney(product.price)}</p>
          <p className="mt-5 text-sm leading-relaxed text-ff-muted">{product.description}</p>
          <Link
            href="/cart"
            className="orange-glow mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-ff-orange px-6 py-3 text-sm font-semibold text-white hover:bg-ff-orange-deep"
          >
            Add to cart
            <ShoppingCart className="size-4" />
          </Link>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-8 lg:px-12">
        <h2 className="text-2xl font-extrabold tracking-tight text-ff-ink">You may also like</h2>
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
