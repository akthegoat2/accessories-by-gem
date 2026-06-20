"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ProductForm } from "@/components/admin/ProductForm";
import { supabase } from "@/lib/supabase";
import { Spinner } from "@/components/ui/Spinner";
import type { Product, Category } from "@/types";

export default function EditProductPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      const { data: prod } = await supabase
        .from("products")
        .select("*, bundle_items(*)")
        .eq("id", params.id)
        .single();

      const { data: cats } = await supabase.from("categories").select("*").order("name");

      setProduct(prod);
      setCategories(cats || []);
      setLoading(false);
    }
    fetch();
  }, [params.id]);

  if (loading) {
    return <div className="flex justify-center py-12"><Spinner /></div>;
  }

  if (!product) {
    return <div className="text-center py-12 text-gray-500">Product not found.</div>;
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-serif font-bold text-brand-black">Edit Product</h1>
        <p className="text-gray-500 mt-1">{product.name}</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <ProductForm product={product} categories={categories} />
      </div>
    </div>
  );
}
