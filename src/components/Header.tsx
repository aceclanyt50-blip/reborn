"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { site } from "@/content/site";
import { SearchIcon, UserIcon, BagIcon, MenuIcon } from "@/components/icons";
import { SearchOverlay } from "@/components/SearchOverlay";
import { MobileMenu } from "@/components/MobileMenu";

export function Header() {
  const { count, openCart } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="sticky top-0 z-50">
        <div className="overflow-hidden bg-bone py-2 text-ink">
          <p className="animate-marquee whitespace-nowrap text-center text-[10px] font-medium tracking-wide2 sm:text-[11px]">
            {site.announcement}
            <span className="mx-8" aria-hidden>
              •
            </span>
            {site.announcement}
          </p>
        </div>

        <header className="border-b border-hairline bg-ink/95 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-content items-center justify-between px-4 sm:h-20 sm:px-6 lg:px-10">
            <Link href="/" className="text-base font-bold tracking-wide2 text-bone sm:text-lg md:text-xl">
              {site.brand}
            </Link>

            <nav className="hidden items-center gap-9 md:flex">
              {[...site.nav.left, ...site.nav.center, ...site.nav.right].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-[11px] tracking-wide2 text-bone transition-opacity hover:opacity-60"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* desktop: search / account / cart */}
            <div className="hidden items-center gap-2 md:flex">
              <button aria-label="Search" onClick={() => setSearchOpen(true)} className="-m-2.5 p-2.5 text-bone transition-opacity hover:opacity-60">
                <SearchIcon />
              </button>
              <Link href="/account" aria-label="Account" className="-m-2.5 p-2.5 text-bone transition-opacity hover:opacity-60">
                <UserIcon />
              </Link>
              <button aria-label="Open cart" onClick={openCart} className="relative -m-2.5 p-2.5 text-bone transition-opacity hover:opacity-60">
                <BagIcon />
                {count > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-bone text-[9px] font-semibold text-ink">
                    {count > 9 ? "9+" : count}
                  </span>
                )}
              </button>
            </div>

            {/* mobile: search / cart / menu */}
            <div className="flex items-center gap-1 md:hidden">
              <button aria-label="Search" onClick={() => setSearchOpen(true)} className="-m-2.5 p-2.5 text-bone">
                <SearchIcon />
              </button>
              <button aria-label="Open cart" onClick={openCart} className="relative -m-2.5 p-2.5 text-bone">
                <BagIcon />
                {count > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-bone text-[9px] font-semibold text-ink">
                    {count > 9 ? "9+" : count}
                  </span>
                )}
              </button>
              <button aria-label="Open menu" onClick={() => setMenuOpen(true)} className="-m-2.5 p-2.5 text-bone">
                <MenuIcon />
              </button>
            </div>
          </div>
        </header>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
