import type { Metadata } from "next";
import { TOPS_CHART, BOTTOMS_CHART, DENIM_CHART, type SizeChart } from "@/content/sizeGuide";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Size Guide — REBORN.",
  description: "Sizing across THE OUTGROWN COLLECTION.",
};

function Chart({ title, chart }: { title: string; chart: SizeChart }) {
  return (
    <FadeIn>
      <h2 className="text-sm tracking-wide2">{title}</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[420px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-hairline">
              <th className="py-3 pr-4 tracking-wide2 text-muted">SIZE</th>
              {chart.columns.map((col) => (
                <th key={col} className="py-3 pr-4 tracking-wide2 text-muted">
                  {col} ({chart.unit})
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {chart.rows.map((row) => (
              <tr key={row.size} className="border-b border-hairline/50">
                <td className="py-3 pr-4 font-medium">{row.size}</td>
                {row.values.map((v, i) => (
                  <td key={i} className="py-3 pr-4 text-muted">
                    {v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </FadeIn>
  );
}

export default function SizeGuidePage() {
  return (
    <div className="mx-auto max-w-content px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-10">
      <FadeIn className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tightest sm:text-4xl">SIZE GUIDE</h1>
        <p className="mt-4 text-sm text-muted">
          THE OUTGROWN COLLECTION is cut relaxed and boxy by design. Measurements below are of the garment, laid
          flat. Between sizes? Size up.
        </p>
      </FadeIn>

      <div className="mt-14 space-y-14">
        <Chart title="TOPS — HOODIES, LONG SLEEVE, TEES, SWEATS" chart={TOPS_CHART} />
        <Chart title="BOTTOMS — SHORTS, PANTS" chart={BOTTOMS_CHART} />
        <Chart title="DENIM — JORTS" chart={DENIM_CHART} />
      </div>
    </div>
  );
}
