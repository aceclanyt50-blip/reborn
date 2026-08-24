import { prisma } from "@/lib/db";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { items: { include: { product: true } } },
  });

  return (
    <div className="mx-auto max-w-content px-4 py-14 sm:px-6 lg:px-10">
      <h1 className="text-2xl font-bold tracking-tightest sm:text-3xl">ORDERS</h1>
      {orders.length === 0 && <p className="mt-6 text-xs text-muted">No orders yet.</p>}

      <div className="mt-8 divide-y divide-hairline border-y border-hairline">
        {orders.map((o) => (
          <div key={o.id} className="py-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium tracking-wide2">#{o.id.slice(-6).toUpperCase()}</span>
              <span
                className={
                  o.status === "paid" ? "text-emerald-400" : o.status === "pending" ? "text-amber-400" : "text-muted"
                }
              >
                {o.status.toUpperCase()}
              </span>
              <span>{formatPrice(o.totalCents, o.currency.toUpperCase())}</span>
            </div>
            <p className="mt-2 text-xs text-muted">
              {o.shippingName} — {o.shippingAddress1}, {o.shippingCity} {o.shippingPostcode}, {o.shippingCountry}
            </p>
            <ul className="mt-3 space-y-1">
              {o.items.map((item) => (
                <li key={item.id} className="text-[11px] text-muted">
                  {item.product.name}
                  {item.colorway ? ` — ${item.colorway}` : ""}
                  {item.size ? ` / ${item.size}` : ""} × {item.quantity}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-6 text-xs text-muted">
        Also available as JSON at <code>/api/orders</code> for hooking up a shipping/fulfillment tool.
      </p>
    </div>
  );
}
