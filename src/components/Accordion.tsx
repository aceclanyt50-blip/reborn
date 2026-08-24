"use client";

import { useState, ReactNode } from "react";
import { ChevronIcon } from "@/components/icons";

export function AccordionItem({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-hairline">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-4 text-left"
        aria-expanded={open}
      >
        <span className="text-[11px] tracking-wide2">{title}</span>
        <ChevronIcon className={`h-3 w-3 shrink-0 transition-transform duration-300 ${open ? "rotate-90" : ""}`} />
      </button>
      <div
        className="grid overflow-hidden transition-all duration-300 ease-premium"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="pb-5 text-sm leading-relaxed text-muted">{children}</div>
        </div>
      </div>
    </div>
  );
}
