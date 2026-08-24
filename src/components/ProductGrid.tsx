import { ProductCard, type ProductCardData } from "@/components/ProductCard";
import { FadeIn } from "@/components/FadeIn";

export function ProductGrid({ products }: { products: ProductCardData[] }) {
  if (products.length === 0) {
    return <p className="text-xs text-muted">No products yet — run `npm run seed` to load the starter catalog.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
      {products.map((product, i) => (
        <FadeIn key={product.id} delay={(i % 4) * 70}>
          <ProductCard product={product} priority={i < 4} />
        </FadeIn>
      ))}
    </div>
  );
}
