"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CloseIcon, SearchIcon } from "@/components/icons";
import { formatPrice } from "@/lib/format";

type Result = {
  slug: string;
  name: string;
  subtitle: string | null;
  category: string;
  priceCents: number;
  currency: string;
};

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState<Result[] | null>(null);

  useEffect(() => {
    if (open && products === null) {
      fetch("/api/products")
        .then((r) => r.json())
        .then((d) => setProducts(d.products))
        .catch(() => setProducts([]));
    }
  }, [open, products]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const results =
    q.length > 0
      ? (products || []).filter(
          (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
        )
      : products || [];

  return (
    <div className="fixed inset-0 z-[70] bg-ink">
      <div className="mx-auto flex h-full max-w-2xl flex-col px-6 pt-24 sm:pt-32">
        <div className="flex items-center gap-4 border-b border-hairline pb-4">
          <SearchIcon className="h-5 w-5 shrink-0 text-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="SEARCH THE OUTGROWN COLLECTION"
            className="w-full bg-transparent text-sm uppercase tracking-wide2 text-bone placeholder:text-muted focus:outline-none"
          />
          <button aria-label="Close search" onClick={onClose} className="-m-2.5 shrink-0 p-2.5 text-bone">
            <CloseIcon />
          </button>
        </div>

        <div className="mt-6 flex-1 overflow-y-auto pb-16">
          {q && results.length === 0 && (
            <p className="text-xs tracking-wide text-muted">No pieces match "{query}".</p>
          )}
          <ul className="divide-y divide-hairline">
            {results.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/product/${p.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-between py-4 transition-opacity hover:opacity-60"
                >
                  <div>
                    <p className="text-xs tracking-wide2">{p.name}</p>
                    {p.subtitle && <p className="mt-1 text-xs text-muted">{p.subtitle}</p>}
                  </div>
                  <span className="text-xs text-muted">{formatPrice(p.priceCents, p.currency.toUpperCase())}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
