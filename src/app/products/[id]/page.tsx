import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { ProductDetailClient } from "./ProductDetailClient";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

interface Props {
  params: { id: string };
}

async function getProduct(id: string) {
  const { data } = await supabase
    .from("products")
    .select("*, category:categories(*), bundle_items(*), reviews(*)")
    .eq("id", id)
    .single();

  return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct(params.id);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: product.description || `Shop ${product.name} at Accessories by Gem`,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const product = await getProduct(params.id);
  if (!product) notFound();

  return <ProductDetailClient product={product} />;
}
