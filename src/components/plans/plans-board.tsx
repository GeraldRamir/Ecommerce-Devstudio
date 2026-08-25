"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import {
  formatDop,
  formatUsd,
  plansForCategory,
  PLAN_CATEGORIES,
  type PlanCategoryId,
} from "@/lib/plans";
import { cn } from "@/lib/utils";

export function PlansBoard() {
  const [categoryId, setCategoryId] = useState<PlanCategoryId>("web");
  const category = PLAN_CATEGORIES.find((item) => item.id === categoryId) ?? PLAN_CATEGORIES[0];
  const plans = useMemo(() => plansForCategory(category.id), [category.id]);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {PLAN_CATEGORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCategoryId(item.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition",
              item.id === categoryId
                ? "bg-ff-ink text-white"
                : "bg-white/70 text-ff-ink ring-1 ring-black/5 hover:bg-white",
            )}
          >
            {item.name}
          </button>
        ))}
      </div>
      <p className="mt-4 max-w-xl text-sm text-ff-muted">{category.blurb}</p>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className={cn(
              "relative flex h-full flex-col rounded-[1.8rem] bg-white/80 p-6 ring-1 ring-black/5 backdrop-blur-md",
              plan.popular && "ring-2 ring-ff-orange shadow-[0_24px_50px_rgba(255,106,0,0.12)]",
            )}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full bg-ff-orange px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                <Sparkles className="size-3" />
                Most chosen
              </span>
            )}
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ff-orange">{plan.tierName}</p>
            <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-ff-ink">{formatUsd(plan.priceUsd)}</h3>
            <p className="mt-1 text-xs text-ff-soft">from {formatDop(plan.priceDop)} · 60 DOP = $1</p>
            <ul className="mt-6 flex-1 space-y-2.5">
              {plan.features.slice(0, 7).map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm text-ff-ink">
                  <Check className="mt-0.5 size-4 shrink-0 text-ff-orange" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <Link
              href={`/checkout/${plan.id}`}
              className={cn(
                "mt-7 inline-flex h-12 items-center justify-center rounded-full text-sm font-semibold transition",
                plan.popular
                  ? "bg-ff-orange text-white hover:bg-ff-orange-deep"
                  : "bg-ff-ink text-white hover:bg-black",
              )}
            >
              Choose {plan.tierName}
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
