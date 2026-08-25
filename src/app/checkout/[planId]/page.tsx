import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, Lock } from "lucide-react";
import { PaypalCheckout } from "@/components/plans/paypal-checkout";
import { formatDop, formatUsdExact, getPlan } from "@/lib/plans";
import { isPaypalSandbox, paypalSdkUrl, publicPaypalClientId } from "@/lib/paypal";

export default async function CheckoutPage({ params }: { params: Promise<{ planId: string }> }) {
  const { planId } = await params;
  const plan = getPlan(planId);
  if (!plan) notFound();
  const clientId = publicPaypalClientId();
  const sandbox = isPaypalSandbox();
  const amount = `$${formatUsdExact(plan.priceUsd)}`;
  const extraFeatures = Math.max(plan.features.length - 4, 0);

  return (
    <main className="min-h-dvh bg-white lg:grid lg:grid-cols-2">
      <aside className="relative bg-[#0a2540] text-white">
        <div className="mx-auto flex min-h-full max-w-[520px] flex-col px-6 py-6 sm:px-10 lg:px-14 lg:py-10">
          <Link
            href="/planes"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-white/70 transition hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Fashion Forge
          </Link>

          <div className="mt-8 lg:mt-16">
            <p className="text-[13px] font-medium text-white/55">Pay Fashion Forge</p>
            <p className="mt-1 text-[40px] font-semibold leading-none tracking-tight lg:text-[48px]">{amount}</p>
            <p className="mt-3 text-sm text-white/55">
              {plan.categoryName} · {plan.tierName}
            </p>
          </div>

          <div className="mt-8 rounded-xl bg-white/6 p-4 ring-1 ring-white/10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold">{plan.tierName} plan</p>
                <p className="mt-1 text-[13px] leading-relaxed text-white/60">{plan.blurb}</p>
              </div>
              <p className="shrink-0 text-sm font-semibold">{amount}</p>
            </div>
            <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
              {plan.features.slice(0, 4).map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-[13px] text-white/75">
                  <Check className="mt-0.5 size-3.5 shrink-0 text-[#ff6a00]" />
                  {feature}
                </li>
              ))}
            </ul>
            {extraFeatures > 0 && (
              <p className="mt-3 text-[12px] text-white/45">+{extraFeatures} more included</p>
            )}
          </div>

          <div className="mt-4 flex items-center justify-between text-[13px] text-white/55">
            <span>Subtotal</span>
            <span>{amount}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[13px] text-white/55">
            <span>Tax</span>
            <span>$0.00</span>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-semibold">
            <span>Total due today</span>
            <span>{amount}</span>
          </div>
          <p className="mt-2 text-[12px] text-white/40">{formatDop(plan.priceDop)} at the test rate</p>

          {sandbox && (
            <p className="mt-6 w-fit rounded-full bg-[#ffc439]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#ffc439]">
              Sandbox mode
            </p>
          )}

          <p className="mt-auto hidden pt-16 text-[12px] text-white/35 lg:flex lg:items-center lg:gap-1.5">
            <Lock className="size-3" />
            Payments processed by PayPal. This page never stores card numbers.
          </p>
        </div>
      </aside>

      <section className="bg-[#f6f9fc] px-6 py-8 sm:px-10 lg:flex lg:items-center lg:px-16 lg:py-12">
        <div className="w-full">
          <div className="mb-8 flex items-center justify-between lg:hidden">
            <p className="text-sm font-semibold text-[#0a2540]">Checkout</p>
            <p className="text-sm font-semibold text-[#0a2540]">{amount}</p>
          </div>
          <PaypalCheckout plan={plan} clientId={clientId} sandbox={sandbox} />
          <p className="mt-10 flex items-center justify-center gap-1.5 text-[11px] text-[#8898aa] lg:hidden">
            <Lock className="size-3" />
            Payments processed by PayPal
          </p>
        </div>
      </section>

      {clientId ? (
        <>
          <script src="https://applepay.cdn-apple.com/jsapi/1.latest/apple-pay-sdk.js" crossOrigin="anonymous" async />
          <script src="https://pay.google.com/gp/p/js/pay.js" async />
          <script src={paypalSdkUrl(clientId, sandbox)} async />
          <script src="/ff-card-fields.js?v=5" defer />
        </>
      ) : null}
    </main>
  );
}
