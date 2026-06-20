import Link from "next/link";
import type { Product } from "@/types";
import { ProductCard } from "@/components/product/ProductCard";

interface FeaturedProductsProps {
  products: Product[];
}

export function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <section className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-brand-black">Featured Collection</h2>
            <p className="text-gray-500 mt-1">Our most prized selections</p>
          </div>
          <Link
            href="/products"
            className="hidden sm:inline-flex text-sm font-medium text-brand-gold hover:text-brand-gold-dark transition-colors"
          >
            View All &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/products"
            className="inline-flex items-center px-6 py-2.5 border border-brand-gold text-brand-gold rounded-lg text-sm font-medium"
          >
            View All Products &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
