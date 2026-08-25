import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatMoney, type Product } from "@/lib/products";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <article className="ff-hover-card group">
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-[#d6d6d6] sm:aspect-[4/5]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="ff-hover-card__media object-cover object-center"
          />
          <div className="ff-hover-card__overlay pointer-events-none absolute inset-0 bg-black/[0.06]" />
          {product.badge ? (
            <span className="absolute left-0 top-0 bg-ff-ink px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-white sm:text-[10px]">
              {product.badge}
            </span>
          ) : null}
          <span
            className="ff-hover-card__arrow-btn absolute bottom-3 right-3 grid size-9 place-items-center border border-black/10 bg-white text-ff-ink sm:size-10"
            aria-hidden
          >
            <ArrowUpRight className="ff-hover-card__arrow size-[18px] sm:size-5" strokeWidth={2.2} />
          </span>
        </div>

        <div className="ff-hover-product__info border-b border-black/10 py-3 sm:py-3.5 lg:py-4">
          <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-ff-muted sm:text-[10px] sm:tracking-[0.18em] lg:text-[11px]">
            {product.category}
          </p>
          <div className="mt-2 flex items-start justify-between gap-3">
            <h3 className="min-w-0 text-[13px] font-semibold leading-tight tracking-tight text-ff-ink sm:text-[15px] lg:text-[17px]">
              {product.name}
            </h3>
            <p className="shrink-0 text-[13px] font-medium tabular-nums tracking-tight text-ff-ink sm:text-[15px] lg:text-base">
              {formatMoney(product.price)}
            </p>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5">
              {product.colors.map((color, index) => (
                <span
                  key={color}
                  className="ff-hover-product__swatch size-3 border border-black/15 sm:size-3.5"
                  style={{
                    backgroundColor: color,
                    transitionDelay: `${index * 40}ms`,
                  }}
                  aria-hidden
                />
              ))}
            </div>
            <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-ff-soft sm:text-[11px]">
              {product.colors.length} {product.colors.length === 1 ? "colour" : "colours"}
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
