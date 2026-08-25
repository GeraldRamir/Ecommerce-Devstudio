import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { formatUsdExact, getPlan } from "@/lib/plans";
import { capturePaypalOrder } from "@/lib/paypal";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string; plan?: string; token?: string }>;
}) {
  const { order, plan: planId, token } = await searchParams;
  let capturedOrder = order || token || "";
  let resolvedPlanId = planId;

  if (token) {
    try {
      const captured = await capturePaypalOrder(token);
      capturedOrder = captured.orderId || captured.captureId || token;
      if (captured.planId) resolvedPlanId = captured.planId;
    } catch {
      capturedOrder = token;
    }
  }

  const plan = resolvedPlanId ? getPlan(resolvedPlanId) : null;

  return (
    <main className="grid min-h-dvh place-items-center bg-[#f6f9fc] px-5 py-16">
      <section className="w-full max-w-md rounded-xl bg-white p-8 shadow-[0_12px_40px_rgba(15,41,77,0.08)] ring-1 ring-[#e6ebf1]">
        <CheckCircle2 className="size-10 text-[#30a46c]" />
        <p className="mt-5 text-[13px] font-medium text-[#30a46c]">Payment successful</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#0a2540]">Thanks, you are in.</h1>
        <p className="mt-2 text-sm text-[#425466]">Sandbox payment captured. This receipt is only for the Planes preview.</p>
        {plan && (
          <div className="mt-6 rounded-lg bg-[#f6f9fc] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[12px] font-medium text-[#8898aa]">{plan.categoryName}</p>
                <p className="mt-0.5 text-sm font-semibold text-[#0a2540]">{plan.tierName} plan</p>
              </div>
              <p className="text-sm font-semibold text-[#0a2540]">${formatUsdExact(plan.priceUsd)}</p>
            </div>
            <p className="mt-3 text-[12px] text-[#8898aa]">Order {capturedOrder || "—"}</p>
          </div>
        )}
        <div className="mt-6 flex gap-2">
          <Link href="/planes" className="flex h-10 flex-1 items-center justify-center rounded-md bg-[#0a2540] text-sm font-semibold text-white">
            Back to Planes
          </Link>
          <Link href="/" className="flex h-10 flex-1 items-center justify-center rounded-md bg-white text-sm font-semibold text-[#0a2540] ring-1 ring-[#e0e6eb]">
            Home
          </Link>
        </div>
      </section>
    </main>
  );
}
