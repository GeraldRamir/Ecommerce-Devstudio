"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, ShoppingCart, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
];

export function HeroNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="relative z-40 flex items-center justify-between px-4 pt-4 sm:px-6 sm:pt-5 lg:px-12 lg:pt-7">
      <Link
        href="/"
        className="flex min-w-0 items-center gap-2 text-[14px] font-semibold tracking-tight text-ff-ink sm:gap-2.5 sm:text-[15px]"
      >
        <span className="relative grid size-5 shrink-0 place-items-center rounded-full bg-[#cfcfcf] ring-1 ring-black/10 sm:size-[22px]">
          <span className="size-1.5 rounded-full bg-white shadow-sm sm:size-2" />
        </span>
        <span className="truncate">Logomark</span>
      </Link>

      <nav
        className="absolute left-1/2 hidden -translate-x-1/2 items-center text-[13.5px] font-medium text-ff-ink lg:flex"
        aria-label="Primary"
      >
        {NAV_LINKS.map((link, index) => (
          <span key={link.href} className="flex items-center">
            {index > 0 && <span className="mx-4 h-3.5 w-px bg-black/20" aria-hidden />}
            <Link
              href={link.href}
              className={cn(
                "transition-colors duration-200 hover:text-ff-orange",
                link.href === "/" && "text-ff-ink",
              )}
            >
              {link.label}
            </Link>
          </span>
        ))}
      </nav>

      <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
        <Link
          href="/cart"
          aria-label="Shopping cart"
          className="grid size-9 place-items-center rounded-full border border-black/10 bg-white/55 text-ff-ink shadow-sm backdrop-blur-md transition duration-200 hover:bg-white sm:size-10"
        >
          <ShoppingCart className="size-4 sm:size-[17px]" strokeWidth={1.8} />
        </Link>
        <Link
          href="/login"
          className="hidden rounded-full bg-ff-orange px-4 py-2 text-[13px] font-semibold text-white transition duration-200 hover:bg-ff-orange-deep sm:inline-flex sm:px-5 sm:text-[13.5px]"
        >
          Sign in
        </Link>
        <button
          type="button"
          className="grid size-9 place-items-center rounded-full border border-black/10 bg-white/55 text-ff-ink sm:size-10 lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {open ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px] lg:hidden"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div className="fixed inset-x-3 top-[4.25rem] z-50 max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-3xl border border-white/60 bg-white/95 p-4 shadow-xl backdrop-blur-xl sm:inset-x-4 sm:p-5 lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-2xl px-3 py-3.5 text-[15px] font-medium text-ff-ink hover:bg-black/5 active:bg-black/10"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/login"
                className="mt-2 flex h-12 items-center justify-center rounded-full bg-ff-orange px-4 text-[15px] font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                Sign in
              </Link>
            </nav>
          </div>
        </>
      ) : null}
    </header>
  );
}
