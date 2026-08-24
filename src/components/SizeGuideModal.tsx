"use client";

import { useEffect } from "react";
import { CloseIcon } from "@/components/icons";
import type { SizeChart } from "@/content/sizeGuide";

export function SizeGuideModal({
  open,
  onClose,
  chart,
}: {
  open: boolean;
  onClose: () => void;
  chart: SizeChart | null;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center">
      <div className="absolute inset-0 bg-ink/70" onClick={onClose} aria-hidden />
      <div className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto bg-bone p-6 text-ink sm:p-8" role="dialog" aria-label="Size guide">
        <div className="flex items-center justify-between">
          <h3 className="text-sm tracking-wide2">SIZE GUIDE</h3>
          <button aria-label="Close size guide" onClick={onClose} className="-m-2.5 p-2.5">
            <CloseIcon />
          </button>
        </div>

        {chart ? (
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[360px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-ink/20">
                  <th className="py-3 pr-4 tracking-wide2">SIZE</th>
                  {chart.columns.map((col) => (
                    <th key={col} className="py-3 pr-4 tracking-wide2">
                      {col} ({chart.unit})
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {chart.rows.map((row) => (
                  <tr key={row.size} className="border-b border-ink/10">
                    <td className="py-3 pr-4 font-medium">{row.size}</td>
                    {row.values.map((v, i) => (
                      <td key={i} className="py-3 pr-4 text-ink/70">
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="mt-6 text-xs text-ink/60">This is a one-size item.</p>
        )}

        <p className="mt-6 text-[11px] leading-relaxed text-ink/60">
          Measurements are of the garment, laid flat. For a true-to-size fit, compare against a piece you already
          own. Between sizes? We recommend sizing up for the relaxed, boxy fits across THE OUTGROWN COLLECTION.
        </p>
      </div>
    </div>
  );
}
