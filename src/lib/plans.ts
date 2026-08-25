export type PlanCategoryId = "web" | "systems" | "mobile" | "desktop" | "saas";
export type PlanTierId = "essential" | "professional" | "premium";
export type PlanId = `${PlanCategoryId}-${PlanTierId}`;

/** Test conversion used for this PayPal preview. 60 DOP = 1 USD. */
export const DOP_PER_USD = 60;

export const PLAN_TIERS: { id: PlanTierId; name: string; popular?: boolean }[] = [
  { id: "essential", name: "Essential" },
  { id: "professional", name: "Professional", popular: true },
  { id: "premium", name: "Premium" },
];

export type PlanCategory = {
  id: PlanCategoryId;
  name: string;
  blurb: string;
  pricesDop: Record<PlanTierId, number>;
  included: string[];
  exclusive: Record<PlanTierId, string[]>;
};

export type ResolvedPlan = {
  id: PlanId;
  categoryId: PlanCategoryId;
  categoryName: string;
  blurb: string;
  tierId: PlanTierId;
  tierName: string;
  popular: boolean;
  priceDop: number;
  priceUsd: number;
  features: string[];
};

export const PLAN_CATEGORIES: PlanCategory[] = [
  {
    id: "web",
    name: "Websites",
    blurb: "Custom sites built to convert, inform and serve customers.",
    pricesDop: { essential: 20000, professional: 40000, premium: 75000 },
    included: [
      "Modern custom design",
      "Responsive layout",
      "Home, About, Services, Contact",
      "Form and WhatsApp",
      "Basic SEO, SSL and Analytics",
      "Domain / hosting launch",
    ],
    exclusive: {
      essential: ["Up to 5 sections", "Gallery", "1 round of revisions"],
      professional: ["Up to 12 pages", "Blog, FAQ and testimonials", "Calendly / booking", "3 rounds of revisions"],
      premium: ["Unlimited pages", "Multilingual", "CMS / admin panel", "Payments and client area"],
    },
  },
  {
    id: "systems",
    name: "Web systems",
    blurb: "Internal panels with login, data and operational control.",
    pricesDop: { essential: 80000, professional: 180000, premium: 350000 },
    included: ["Login and recovery", "Dashboard and admin", "Users, roles and profile", "Search, filters and exports"],
    exclusive: {
      essential: ["Up to 4 modules", "CRUD", "Basic dashboard"],
      professional: ["Up to 10 modules", "Inventory, purchasing and billing", "Advanced charts"],
      premium: ["Unlimited modules", "Multi-company", "Automations, audit and AI"],
    },
  },
  {
    id: "mobile",
    name: "Mobile apps",
    blurb: "iOS and Android apps ready for daily use.",
    pricesDop: { essential: 120000, professional: 250000, premium: 450000 },
    included: ["Splash, login and recovery", "Home, profile and settings", "API and database"],
    exclusive: {
      essential: ["Up to 8 screens", "Notifications", "Camera and share"],
      professional: ["Up to 20 screens", "Payments, agenda and chat", "Offline mode"],
      premium: ["Unlimited screens", "Streaming / video calls", "Store publishing"],
    },
  },
  {
    id: "desktop",
    name: "Desktop software",
    blurb: "Desktop apps for local operations and control.",
    pricesDop: { essential: 70000, professional: 160000, premium: 320000 },
    included: ["Login and dashboard", "Users, roles and settings", "Reports and backups"],
    exclusive: {
      essential: ["Up to 5 modules", "Clients, inventory, sales"],
      professional: ["Billing and printing", "Barcodes and cash register"],
      premium: ["Multi-company", "Cloud sync", "Smart reports"],
    },
  },
  {
    id: "saas",
    name: "SaaS platforms",
    blurb: "Multi-tenant products ready for subscriptions and scale.",
    pricesDop: { essential: 180000, professional: 350000, premium: 600000 },
    included: ["Landing, signup and login", "Dashboard and admin", "Subscriptions and APIs"],
    exclusive: {
      essential: ["Up to 5 modules", "Subscriptions and email"],
      professional: ["Up to 15 modules", "Stripe / PayPal", "Public API and webhooks"],
      premium: ["Unlimited modules", "Multi-tenant", "High availability"],
    },
  },
];

export function dopToUsd(dop: number) {
  return Math.round(dop / DOP_PER_USD);
}

export function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatUsdExact(value: number) {
  return value.toFixed(2);
}

export function formatDop(value: number) {
  return `RD$${value.toLocaleString("en-US")}`;
}

export function makePlanId(categoryId: PlanCategoryId, tierId: PlanTierId): PlanId {
  return `${categoryId}-${tierId}`;
}

export function isPlanId(value: string | undefined): value is PlanId {
  if (!value) return false;
  const [categoryId, tierId] = value.split("-");
  return (
    PLAN_CATEGORIES.some((category) => category.id === categoryId) &&
    PLAN_TIERS.some((tier) => tier.id === tierId)
  );
}

export function getPlan(planId: string): ResolvedPlan | null {
  if (!isPlanId(planId)) return null;
  const [categoryId, tierId] = planId.split("-") as [PlanCategoryId, PlanTierId];
  const category = PLAN_CATEGORIES.find((item) => item.id === categoryId);
  const tier = PLAN_TIERS.find((item) => item.id === tierId);
  if (!category || !tier) return null;
  const priceDop = category.pricesDop[tierId];
  return {
    id: planId,
    categoryId,
    categoryName: category.name,
    blurb: category.blurb,
    tierId,
    tierName: tier.name,
    popular: Boolean(tier.popular),
    priceDop,
    priceUsd: dopToUsd(priceDop),
    features: [...category.included, ...category.exclusive[tierId]],
  };
}

export function plansForCategory(categoryId: PlanCategoryId) {
  return PLAN_TIERS.map((tier) => getPlan(makePlanId(categoryId, tier.id))).filter(
    (plan): plan is ResolvedPlan => plan !== null,
  );
}
