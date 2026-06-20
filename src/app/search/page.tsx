import { supabase } from "@/lib/supabase";
import { ProductGrid } from "@/components/product/ProductGrid";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: { q?: string };
}

async function searchProducts(query: string) {
  if (!query.trim()) return [];

  const { data } = await supabase
    .from("products")
    .select("*, bundle_items(*)")
    .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
    .order("created_at", { ascending: false });

  return data || [];
}

export default async function SearchPage({ searchParams }: Props) {
  const query = searchParams.q || "";
  const products = await searchProducts(query);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-brand-black">
          {query ? `Search results for "${query}"` : "Search"}
        </h1>
        <p className="text-gray-500 mt-1">{products.length} result(s) found</p>
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
