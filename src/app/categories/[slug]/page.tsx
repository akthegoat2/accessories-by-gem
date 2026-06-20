import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { ProductGrid } from "@/components/product/ProductGrid";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

interface Props {
  params: { slug: string };
}

async function getCategory(slug: string) {
  const { data: category } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!category) return null;

  const { data: products } = await supabase
    .from("products")
    .select("*, bundle_items(*)")
    .eq("category_id", category.id)
    .order("created_at", { ascending: false });

  return { category, products: products || [] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getCategory(params.slug);
  if (!data) return { title: "Category Not Found" };
  return { title: data.category.name, description: data.category.description || undefined };
}

export default async function CategoryPage({ params }: Props) {
  const data = await getCategory(params.slug);
  if (!data) notFound();

  const { category, products } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-brand-black">{category.name}</h1>
        {category.description && <p className="text-gray-500 mt-1">{category.description}</p>}
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
