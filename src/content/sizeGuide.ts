// Size guide data, grouped by fit family. Edit measurements here — the
// SizeGuideModal component picks the right chart via `sizeChartFor(category)`.

export type SizeChart = {
  unit: "in";
  columns: string[];
  rows: { size: string; values: string[] }[];
};

export const TOPS_CHART: SizeChart = {
  unit: "in",
  columns: ["CHEST", "LENGTH", "SLEEVE"],
  rows: [
    { size: "XS", values: ["38", "26", "23"] },
    { size: "S", values: ["40", "27", "24"] },
    { size: "M", values: ["42", "28", "25"] },
    { size: "L", values: ["44", "29", "26"] },
    { size: "XL", values: ["46", "30", "27"] },
    { size: "XXL", values: ["48", "31", "28"] },
  ],
};

export const BOTTOMS_CHART: SizeChart = {
  unit: "in",
  columns: ["WAIST", "HIP", "INSEAM"],
  rows: [
    { size: "XS", values: ["28", "38", "30"] },
    { size: "S", values: ["30", "40", "30"] },
    { size: "M", values: ["32", "42", "31"] },
    { size: "L", values: ["34", "44", "31"] },
    { size: "XL", values: ["36", "46", "32"] },
    { size: "XXL", values: ["38", "48", "32"] },
  ],
};

export const DENIM_CHART: SizeChart = {
  unit: "in",
  columns: ["WAIST", "HIP", "INSEAM"],
  rows: [
    { size: "28", values: ["28", "38", "10"] },
    { size: "30", values: ["30", "40", "10.5"] },
    { size: "32", values: ["32", "42", "11"] },
    { size: "34", values: ["34", "44", "11"] },
    { size: "36", values: ["36", "46", "11.5"] },
    { size: "38", values: ["38", "48", "11.5"] },
  ],
};

export function sizeChartFor(category: string): SizeChart | null {
  switch (category) {
    case "hoodies":
    case "long-sleeve":
    case "tees":
    case "sweats":
      return TOPS_CHART;
    case "shorts":
    case "pants":
      return BOTTOMS_CHART;
    case "denim":
      return DENIM_CHART;
    default:
      return null;
  }
}
