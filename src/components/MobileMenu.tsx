"use client";

import Link from "next/link";
import { site } from "@/content/site";
import { CloseIcon } from "@/components/icons";

const links = [...site.nav.left, ...site.nav.center, ...site.nav.right];

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-[80] bg-ink/60 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden
      />
      <aside
        className={`fixed left-0 top-0 z-[90] flex h-[100dvh] w-[85%] max-w-sm flex-col bg-ink text-bone transition-transform duration-[450ms] ease-premium md:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        aria-label="Menu"
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between px-6 py-5">
          <span className="text-sm font-semibold tracking-wide2">{site.brand}</span>
          <button aria-label="Close menu" onClick={onClose} className="-m-2.5 p-2.5 text-bone">
            <CloseIcon />
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-1 px-6 py-6">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className="border-b border-hairline py-4 text-lg tracking-wide2"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/size-guide" onClick={onClose} className="border-b border-hairline py-4 text-lg tracking-wide2">
            SIZE GUIDE
          </Link>
          <Link href="/account" onClick={onClose} className="border-b border-hairline py-4 text-lg tracking-wide2">
            ACCOUNT
          </Link>
        </nav>
        <p className="px-6 pb-8 text-[11px] tracking-wide text-muted">{site.tagline}</p>
      </aside>
    </>
  );
}
