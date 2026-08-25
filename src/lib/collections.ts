export type CollectionTile = {
  title: string;
  href: string;
  image: string;
  invert?: boolean;
  subtitle?: string;
  meta?: string;
};

export type CompactCategory = CollectionTile & {
  count: string;
  tag: string;
  detail: string;
};

export const COLLECTION_SPOTLIGHTS: CollectionTile[] = [
  {
    title: "Fresh sweatshirts",
    href: "/shop?cat=Hoodies",
    image: "/images/collections/sweatshirts.png",
    subtitle: "Heavy fleece layers for cold mornings.",
    meta: "12 pieces · Drop 01",
  },
  {
    title: "New jersey drop",
    href: "/shop?cat=Tees",
    image: "/images/collections/jersey.png",
    subtitle: "Mesh street jerseys in limited colours.",
    meta: "6 styles · Just landed",
  },
  {
    title: "Accessory collection",
    href: "/shop?cat=Caps",
    image: "/images/collections/accessories.png",
    subtitle: "Caps, headphones and studio essentials.",
    meta: "8 curated pieces",
  },
];

export const COMPACT_CATEGORIES: CompactCategory[] = [
  {
    title: "Jackets edit",
    href: "/shop?cat=Outerwear",
    image: "/images/collections/jackets.png",
    count: "9 styles",
    tag: "Restocked",
    detail: "Insulated layers for cold city nights.",
  },
  {
    title: "Sneakers drop",
    href: "/shop?cat=Sneakers",
    image: "/images/collections/sneakers.png",
    count: "6 styles",
    tag: "New",
    detail: "Everyday runners in clean white leather.",
  },
  {
    title: "Caps studio",
    href: "/shop?cat=Caps",
    image: "/images/product-cap.png",
    count: "8 styles",
    tag: "Core",
    detail: "Low-profile crowns with washed cotton.",
  },
  {
    title: "Bottoms line",
    href: "/shop?cat=Bottoms",
    image: "/images/product-cargo.png",
    count: "9 styles",
    tag: "Best seller",
    detail: "Utility cargos cut for daily rotation.",
  },
];
