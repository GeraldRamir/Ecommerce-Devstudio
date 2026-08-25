import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Facebook, Globe, Instagram, Linkedin, Music2 } from "lucide-react";
import { DEVSTUDIO_LINKS, DEVSTUDIO_LOGO_SRC } from "@/lib/brand";

const SHOP_LINKS = [
  { href: "/shop", label: "All products" },
  { href: "/shop", label: "New arrivals" },
  { href: "/collections", label: "Collections" },
  { href: "/lookbook", label: "Lookbook" },
];

const CATEGORY_LINKS = [
  { href: "/shop?cat=Hoodies", label: "Hoodies" },
  { href: "/shop?cat=Caps", label: "Caps" },
  { href: "/shop?cat=Tees", label: "Tees" },
  { href: "/shop?cat=Bottoms", label: "All categories" },
];

const SUPPORT_LINKS = [
  { href: "/about", label: "Shipping" },
  { href: "/about", label: "Returns" },
  { href: "/about", label: "Size guide" },
  { href: "/about", label: "FAQ" },
];

const ABOUT_LINKS = [
  { href: "/about", label: "Contact" },
  { href: "/about", label: "Careers" },
  { href: "/about", label: "Our story" },
  { href: "/about", label: "Press" },
];

const LEGAL_LINKS = [
  { href: "#", label: "Terms" },
  { href: "#", label: "Privacy" },
  { href: "#", label: "Cookies" },
  { href: "#", label: "Sitemap" },
];

const SOCIAL_LINKS = [
  { href: "#", label: "LinkedIn", icon: Linkedin },
  { href: "#", label: "Facebook", icon: Facebook },
  { href: "#", label: "Instagram", icon: Instagram },
  { href: "#", label: "TikTok", icon: Music2 },
];

const HOURS = [
  { day: "Monday – Friday", time: "10:00 – 18:00" },
  { day: "Saturday", time: "11:00 – 16:00" },
  { day: "Sunday", time: "Closed" },
];

function FooterLogo() {
  return (
    <Link href="/" className="inline-flex items-center gap-3 text-[15px] font-semibold tracking-tight text-ff-ink">
      <span className="grid size-7 place-items-center text-ff-ink" aria-hidden>
        <svg viewBox="0 0 28 28" className="size-7" fill="none">
          <path
            d="M14 2.5 23.5 8v12L14 25.5 4.5 20V8L14 2.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M14 8.5v11M10 11.5h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </span>
      Fashion Forge
    </Link>
  );
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="text-[13px] font-semibold text-ff-ink">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link href={link.href} className="text-[13px] text-ff-muted transition hover:text-ff-ink">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/10 bg-[#ececec]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-4 border-b border-black/10 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-6 lg:px-10">
        <FooterLogo />
        <p className="text-[13px] font-medium text-ff-ink sm:text-sm">Crafted for comfort and built to last</p>
      </div>

      <div className="mx-auto max-w-[1240px] border-b border-black/10 px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.35fr)_repeat(4,minmax(0,1fr))_auto] lg:gap-8 xl:gap-12">
          <div className="max-w-sm">
            <p className="text-[13px] font-semibold text-ff-ink">Fashion Forge Studio</p>
            <address className="mt-4 space-y-1 not-italic text-[13px] leading-relaxed text-ff-muted">
              <p>Av. Winston Churchill 123</p>
              <p>10148 Santo Domingo, Dominican Republic</p>
              <p className="pt-2">
                <a href="mailto:hello@fashionforge.com" className="transition hover:text-ff-ink">
                  hello@fashionforge.com
                </a>
              </p>
              <p>
                <a href="tel:+18095550123" className="transition hover:text-ff-ink">
                  +1 (809) 555-0123
                </a>
              </p>
            </address>
            <dl className="mt-6 space-y-2">
              {HOURS.map((row) => (
                <div key={row.day} className="grid grid-cols-[1fr_auto] gap-4 text-[13px]">
                  <dt className="text-ff-muted">{row.day}</dt>
                  <dd className="font-medium text-ff-ink">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <FooterColumn title="Shop" links={SHOP_LINKS} />
          <FooterColumn title="Categories" links={CATEGORY_LINKS} />
          <FooterColumn title="Support" links={SUPPORT_LINKS} />
          <FooterColumn title="About" links={ABOUT_LINKS} />

          <div className="lg:pt-1">
            <button
              type="button"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-black/15 bg-white/50 px-4 text-[13px] font-medium text-ff-ink transition hover:border-black/25 hover:bg-white/80"
              aria-label="Language selector"
            >
              <Globe className="size-4 text-ff-muted" strokeWidth={1.8} />
              English
              <ChevronDown className="size-4 text-ff-muted" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-5 px-4 py-6 sm:flex-row sm:justify-between sm:gap-6 sm:px-6 lg:px-10">
        <p className="text-center text-[12px] text-ff-muted sm:text-left sm:text-[13px]">
          © {year} – Fashion Forge
        </p>

        <div className="flex items-center gap-2.5">
          {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="grid size-9 place-items-center rounded-lg bg-black/[0.06] text-ff-ink transition hover:bg-black/[0.1] hover:text-ff-orange"
            >
              <Icon className="size-4" strokeWidth={1.8} />
            </a>
          ))}
        </div>

        <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          {LEGAL_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className="text-[12px] text-ff-muted transition hover:text-ff-ink sm:text-[13px]">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="relative overflow-hidden border-t border-black/10 bg-[#ececec]">
        <p className="ff-devstudio-watermark" aria-hidden>
          DEV STUDIO
        </p>
        <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col items-center gap-3 px-5 py-10 sm:px-8 lg:px-10">
          <a
            href={DEVSTUDIO_LINKS.cotizar}
            target="_blank"
            rel="noopener noreferrer"
            data-demo-allow="true"
            className="transition opacity-90 hover:opacity-100"
            aria-label="DevStudio — solicitar servicio"
          >
            <Image
              src={DEVSTUDIO_LOGO_SRC}
              alt="DevStudio"
              width={142}
              height={48}
              className="h-10 w-auto object-contain sm:h-11"
            />
          </a>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ff-muted">
            Desarrollado por DevStudio
          </p>
        </div>
      </div>
    </footer>
  );
}
