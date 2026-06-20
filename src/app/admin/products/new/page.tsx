"use client";

import { useEffect, useState } from "react";
import { ProductForm } from "@/components/admin/ProductForm";
import { supabase } from "@/lib/supabase";
import type { Category } from "@/types";

export default function NewProductPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    supabase.from("categories").select("*").order("name").then(({ data }) => {
      setCategories(data || []);
    });
  }, []);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-serif font-bold text-brand-black">New Product</h1>
        <p className="text-gray-500 mt-1">Add a new product to your store</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 p-6">
        <ProductForm categories={categories} />
      </div>
    </div>
  );
}
