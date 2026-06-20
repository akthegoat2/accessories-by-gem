import { supabase } from "@/lib/supabase";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SITE_NAME } from "@/lib/constants";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "All Products",
  description: `Browse our complete collection of luxury accessories at ${SITE_NAME}.`,
};

async function getProducts() {
  const { data } = await supabase
    .from("products")
    .select("*, bundle_items(*)")
    .order("created_at", { ascending: false });

  return data || [];
}

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-brand-black">All Products</h1>
        <p className="text-gray-500 mt-1">Discover our complete collection</p>
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
