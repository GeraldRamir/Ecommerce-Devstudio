export type Product = {
  slug: string;
  name: string;
  price: number;
  category: string;
  image: string;
  badge?: string;
  description: string;
  colors: string[];
  rating: number;
};

export const PRODUCTS: Product[] = [
  {
    slug: "louthies-hoodie",
    name: "Louthies Hoodie",
    price: 22,
    category: "Hoodies",
    image: "/images/hero-model.png",
    badge: "Drop 01",
    description: "Soft heavyweight fleece in a relaxed oversized fit. Crafted for comfort and built to last.",
    colors: ["#efe6d6", "#1a1a1a", "#8a847c"],
    rating: 4.8,
  },
  {
    slug: "atelier-cap",
    name: "Atelier Cap",
    price: 18,
    category: "Caps",
    image: "/images/product-cap.png",
    badge: "New",
    description: "Structured six-panel cap with a washed cotton crown and tonal embroidery.",
    colors: ["#efe6d6", "#3d3a36"],
    rating: 4.7,
  },
  {
    slug: "essential-tee",
    name: "Essential Tee",
    price: 28,
    category: "Tees",
    image: "/images/product-tee.png",
    description: "Everyday crewneck tee in premium cotton with a clean, relaxed fit.",
    colors: ["#efe6d6", "#d8d2c8", "#1a1a1a"],
    rating: 4.6,
  },
  {
    slug: "cargo-pant",
    name: "Utility Cargo",
    price: 48,
    category: "Bottoms",
    image: "/images/product-cargo.png",
    badge: "Best seller",
    description: "Relaxed charcoal cargos with articulated pockets and a tapered cuff.",
    colors: ["#4a4a4a", "#1a1a1a", "#8a847c"],
    rating: 4.9,
  },
  {
    slug: "studio-overshirt",
    name: "Studio Overshirt",
    price: 54,
    category: "Outerwear",
    image: "/images/product-overshirt.png",
    description: "Workwear-inspired overshirt in washed canvas, cut for layering.",
    colors: ["#c4b49a", "#8a847c"],
    rating: 4.5,
  },
  {
    slug: "cloud-runner",
    name: "Cloud Runner",
    price: 86,
    category: "Sneakers",
    image: "/images/collections/sneakers.png",
    badge: "New",
    description: "Everyday runner in white leather with a cushioned sole.",
    colors: ["#f4f4f4", "#1a1a1a"],
    rating: 4.7,
  },
  {
    slug: "knit-beanie",
    name: "Forge Beanie",
    price: 16,
    category: "Caps",
    image: "/images/product-beanie.png",
    description: "Rib-knit beanie in ecru yarn. Soft, compact, and made for everyday.",
    colors: ["#efe6d6", "#1a1a1a"],
    rating: 4.6,
  },
];

export const CATEGORIES = [
  { name: "Hoodies", href: "/shop?cat=Hoodies", image: "/images/hero-model.png", count: "12 styles" },
  { name: "Caps", href: "/shop?cat=Caps", image: "/images/product-cap.png", count: "8 styles" },
  { name: "Tees", href: "/shop?cat=Tees", image: "/images/product-tee.png", count: "16 styles" },
  { name: "Bottoms", href: "/shop?cat=Bottoms", image: "/images/product-cargo.png", count: "9 styles" },
];

export function getProduct(slug: string) {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function formatMoney(amount: number) {
  return `$${amount}`;
}
