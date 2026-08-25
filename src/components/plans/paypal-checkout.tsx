"use client";

import { useState } from "react";
import { CreditCard, Lock } from "lucide-react";
import { formatUsdExact, type ResolvedPlan } from "@/lib/plans";

type PaypalCheckoutProps = {
  plan: ResolvedPlan;
  clientId: string;
  sandbox: boolean;
};

const COUNTRIES = [
  { value: "DO", label: "Dominican Republic" },
  { value: "US", label: "United States" },
  { value: "MX", label: "Mexico" },
  { value: "ES", label: "Spain" },
  { value: "CO", label: "Colombia" },
  { value: "PR", label: "Puerto Rico" },
];

async function createOrder(planId: string) {
  const response = await fetch("/api/paypal/create-order", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ planId }),
  });
  const data = (await response.json()) as { id?: string; approveUrl?: string; error?: string };
  if (!response.ok || !data.id) {
    throw new Error(data.error || "Could not start checkout");
  }
  return data;
}

function CardBrandMarks() {
  return (
    <span className="flex items-center gap-1" aria-hidden>
      <span className="grid h-5 w-8 place-items-center rounded-[3px] bg-[#1a1f71] text-[8px] font-bold tracking-tight text-white">
        VISA
      </span>
      <span className="relative grid h-5 w-8 place-items-center overflow-hidden rounded-[3px] bg-[#f6f6f6] ring-1 ring-black/10">
        <span className="absolute left-[7px] size-3 rounded-full bg-[#eb001b]" />
        <span className="absolute right-[7px] size-3 rounded-full bg-[#f79e1b]" />
      </span>
      <span className="grid h-5 w-8 place-items-center rounded-[3px] bg-[#2e77bc] text-[7px] font-bold text-white">
        AMEX
      </span>
    </span>
  );
}

function PayPalMark() {
  return (
    <span className="text-[15px] font-bold tracking-tight">
      <span className="text-[#003087]">Pay</span>
      <span className="text-[#009cde]">Pal</span>
    </span>
  );
}

export function PaypalCheckout({ plan, clientId, sandbox }: PaypalCheckoutProps) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const amount = `$${formatUsdExact(plan.priceUsd)}`;

  async function payWithPaypal() {
    setError(null);
    setPending(true);
    try {
      const order = await createOrder(plan.id);
      if (!order.approveUrl) throw new Error("Could not start PayPal");
      window.location.href = order.approveUrl;
    } catch (err) {
      setPending(false);
      setError(err instanceof Error ? err.message : "Could not start PayPal");
    }
  }

  if (!clientId) {
    return (
      <div className="rounded-2xl bg-white p-6 ring-1 ring-black/5">
        <p className="text-sm text-ff-muted">PayPal is not configured. Add the sandbox Client ID to continue.</p>
      </div>
    );
  }

  return (
    <div
      data-ff-plan-id={plan.id}
      data-ff-amount={formatUsdExact(plan.priceUsd)}
      data-ff-currency="USD"
      data-ff-label="Fashion Forge"
      data-ff-sandbox={sandbox ? "true" : "false"}
      className="mx-auto w-full max-w-[480px]"
    >
      <p className="text-[13px] font-medium text-[#425466]">Express checkout</p>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          disabled={pending}
          onClick={() => void payWithPaypal()}
          className="flex h-11 min-w-0 flex-1 items-center justify-center rounded-md bg-[#ffc439] transition hover:bg-[#f5bb32] disabled:opacity-60"
        >
          {pending ? <span className="text-sm font-semibold text-[#003087]">Redirecting…</span> : <PayPalMark />}
        </button>
        <div id="ff-applepay-slot" hidden className="h-11 min-w-0 flex-1 overflow-hidden rounded-md">
          <apple-pay-button
            id="ff-applepay-button"
            buttonstyle="black"
            type="plain"
            locale="en-US"
            className="h-11 w-full"
          />
        </div>
        <div id="ff-googlepay-slot" hidden className="h-11 min-w-0 flex-1 overflow-hidden rounded-md" />
      </div>

      <div className="my-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#8898aa]">
        <span className="h-px flex-1 bg-[#e6ebf1]" />
        Or pay with card
        <span className="h-px flex-1 bg-[#e6ebf1]" />
      </div>

      <p id="ff-card-error" hidden className="mb-4 rounded-md bg-[#fdecec] px-3 py-2.5 text-sm text-[#c41e3a]" />
      {error && <p className="mb-4 rounded-md bg-[#fdecec] px-3 py-2.5 text-sm text-[#c41e3a]">{error}</p>}
      <p id="ff-card-status" className="mb-3 text-xs font-medium text-[#635bff]">
        Loading secure card fields…
      </p>

      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[#30313d]">Email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@email.com"
            className="h-11 w-full rounded-md border border-[#e0e6eb] bg-white px-3 text-[15px] text-[#1a1a1a] outline-none transition placeholder:text-[#a3acb9] focus:border-[#635bff] focus:ring-1 focus:ring-[#635bff]"
          />
        </label>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[13px] font-medium text-[#30313d]">Card information</span>
            <CardBrandMarks />
          </div>
          <div className="ff-stripe-card overflow-hidden rounded-md border border-[#e0e6eb] bg-white focus-within:border-[#635bff] focus-within:ring-1 focus-within:ring-[#635bff]">
            <div id="ff-card-number" className="ff-card-field" />
            <div className="grid grid-cols-2 border-t border-[#e0e6eb]">
              <div id="ff-card-expiry" className="ff-card-field border-r border-[#e0e6eb]" />
              <div id="ff-card-cvv" className="ff-card-field" />
            </div>
          </div>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[#30313d]">Cardholder name</span>
          <div id="ff-card-name" className="ff-card-field ff-stripe-input" />
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-medium text-[#30313d]">Country</span>
            <select
              name="country"
              defaultValue="DO"
              className="h-11 w-full rounded-md border border-[#e0e6eb] bg-white px-3 text-[15px] text-[#1a1a1a] outline-none transition focus:border-[#635bff] focus:ring-1 focus:ring-[#635bff]"
            >
              {COUNTRIES.map((country) => (
                <option key={country.value} value={country.value}>
                  {country.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-medium text-[#30313d]">Postal code</span>
            <input
              type="text"
              name="postal"
              autoComplete="postal-code"
              placeholder="10101"
              className="h-11 w-full rounded-md border border-[#e0e6eb] bg-white px-3 text-[15px] text-[#1a1a1a] outline-none transition placeholder:text-[#a3acb9] focus:border-[#635bff] focus:ring-1 focus:ring-[#635bff]"
            />
          </label>
        </div>

        <button
          id="ff-pay-card"
          type="button"
          disabled
          className="mt-1 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#0a2540] text-[15px] font-semibold text-white transition hover:bg-[#0d2f4f] disabled:opacity-50"
        >
          <Lock className="size-3.5" />
          {pending ? "Processing…" : `Pay ${amount}`}
        </button>
      </form>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-[12px] text-[#8898aa]">
        <CreditCard className="size-3.5" />
        Card details are encrypted and never stored on this site.
      </p>
      <p className="mt-1 text-center text-[11px] text-[#a3acb9]">
        Sandbox card: ACCT-000006 · 12 / 27 · 123
      </p>
    </div>
  );
}
