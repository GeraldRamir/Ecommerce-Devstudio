import { getPlan, formatUsdExact } from "@/lib/plans";

const SANDBOX_API = "https://api-m.sandbox.paypal.com";
const LIVE_API = "https://api-m.paypal.com";

function paypalConfig() {
  const clientId = process.env.PAYPAL_CLIENT_ID?.replace(/^\./, "").trim();
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET?.trim();
  const mode = process.env.PAYPAL_MODE === "live" ? "live" : "sandbox";
  const currency = process.env.PAYPAL_CURRENCY || "USD";

  if (!clientId || !clientSecret) {
    throw new Error("Missing PayPal credentials");
  }

  return {
    clientId,
    clientSecret,
    mode,
    currency,
    baseUrl: mode === "live" ? LIVE_API : SANDBOX_API,
  };
}

export function publicPaypalClientId() {
  return (
    process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID?.replace(/^\./, "").trim() ||
    process.env.PAYPAL_CLIENT_ID?.replace(/^\./, "").trim() ||
    ""
  );
}

export function isPaypalSandbox() {
  return process.env.PAYPAL_MODE !== "live";
}

export function paypalSdkUrl(clientId: string, sandbox = true) {
  const params = new URLSearchParams({
    "client-id": clientId,
    currency: process.env.PAYPAL_CURRENCY || "USD",
    intent: "capture",
    components: "buttons,card-fields,applepay,googlepay",
    "enable-funding": "card,applepay",
    "disable-funding": "paylater,venmo",
  });
  const merchantId =
    process.env.NEXT_PUBLIC_PAYPAL_MERCHANT_ID?.trim() || process.env.PAYPAL_MERCHANT_ID?.trim();
  if (merchantId) {
    params.set("merchant-id", merchantId);
  }
  if (sandbox) {
    params.set("buyer-country", "US");
  }
  return `https://www.paypal.com/sdk/js?${params.toString()}`;
}

async function getAccessToken() {
  const { clientId, clientSecret, baseUrl } = paypalConfig();
  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");
  const response = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("PayPal auth failed");
  }

  const data = (await response.json()) as { access_token: string };
  return { token: data.access_token, baseUrl };
}

export async function createPaypalOrder(planId: string) {
  const plan = getPlan(planId);
  if (!plan) {
    throw new Error("Unknown plan");
  }

  const { token, baseUrl } = await getAccessToken();
  const { currency } = paypalConfig();
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001";

  const response = await fetch(`${baseUrl}/v2/checkout/orders`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      intent: "CAPTURE",
      purchase_units: [
        {
          custom_id: plan.id,
          description: `${plan.categoryName} · ${plan.tierName}`,
          amount: {
            currency_code: currency,
            value: formatUsdExact(plan.priceUsd),
          },
        },
      ],
      application_context: {
        brand_name: "Fashion Forge",
        landing_page: "BILLING",
        user_action: "PAY_NOW",
        shipping_preference: "NO_SHIPPING",
        return_url: `${appUrl}/checkout/success`,
        cancel_url: `${appUrl}/checkout/cancel?plan=${plan.id}`,
      },
    }),
  });

  const data = (await response.json()) as {
    id?: string;
    message?: string;
    links?: Array<{ rel?: string; href?: string }>;
  };
  if (!response.ok || !data.id) {
    throw new Error(data.message || "Could not create PayPal order");
  }

  const approveUrl = data.links?.find((link) => link.rel === "approve")?.href;
  return { id: data.id, approveUrl, plan };
}

export async function capturePaypalOrder(orderId: string) {
  const { token, baseUrl } = await getAccessToken();
  const response = await fetch(`${baseUrl}/v2/checkout/orders/${orderId}/capture`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  const data = (await response.json()) as {
    id?: string;
    status?: string;
    purchase_units?: Array<{
      custom_id?: string;
      payments?: { captures?: Array<{ id?: string; status?: string; amount?: { value?: string; currency_code?: string } }> };
    }>;
    payer?: { name?: { given_name?: string; surname?: string }; email_address?: string };
    message?: string;
  };

  if (!response.ok) {
    throw new Error(data.message || "Could not capture PayPal order");
  }

  const capture = data.purchase_units?.[0]?.payments?.captures?.[0];
  return {
    orderId: data.id,
    status: data.status,
    captureId: capture?.id,
    amount: capture?.amount?.value,
    currency: capture?.amount?.currency_code,
    planId: data.purchase_units?.[0]?.custom_id,
    payerName: [data.payer?.name?.given_name, data.payer?.name?.surname].filter(Boolean).join(" "),
    payerEmail: data.payer?.email_address,
  };
}
