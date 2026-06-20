import { supabase } from "@/lib/supabase";
import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { Newsletter } from "@/components/home/Newsletter";

export const dynamic = "force-dynamic";

async function getData() {
  const { data: products } = await supabase
    .from("products")
    .select("*, bundle_items(*)")
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(8);

  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name");

  return { products: products || [], categories: categories || [] };
}

export default async function HomePage() {
  const { products, categories } = await getData();

  return (
    <>
      <Hero />
      <FeaturedProducts products={products} />
      <CategoryGrid categories={categories} />
      <Newsletter />
    </>
  );
}
