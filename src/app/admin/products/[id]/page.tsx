"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { supabase } from "@/lib/supabase";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export default function AdminProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    supabase
      .from("products")
      .select("*, category:categories(*), bundle_items(*)")
      .eq("id", params.id)
      .single()
      .then(({ data }) => setProduct(data));
  }, [params.id]);

  if (!product) return <div className="text-center py-12 text-gray-500">Loading...</div>;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-serif font-bold text-brand-black">{product.name}</h1>
          <p className="text-gray-500 mt-1">Product details</p>
        </div>
        <Button onClick={() => router.push(`/admin/products/${product.id}/edit`)}>Edit Product</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <h3 className="font-semibold text-brand-black">Details</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div><span className="text-gray-500">Price</span><p className="font-medium">{product.price ? formatPrice(product.price) : "N/A"}</p></div>
            <div><span className="text-gray-500">Type</span><p className="font-medium capitalize">{product.type}</p></div>
            <div><span className="text-gray-500">Stock Status</span><p className="font-medium capitalize">{product.stock_status}</p></div>
            <div><span className="text-gray-500">Featured</span><p className="font-medium">{product.featured ? "Yes" : "No"}</p></div>
            <div><span className="text-gray-500">Category</span><p className="font-medium">{(product.category as any)?.name || "None"}</p></div>
          </div>
          {product.description && (
            <div><span className="text-sm text-gray-500">Description</span><p className="text-sm mt-1">{product.description}</p></div>
          )}
        </div>

        <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4">
          <h3 className="font-semibold text-brand-black">Images</h3>
          <div className="flex flex-wrap gap-2">
            {product.images?.map((img, i) => (
              <div key={i} className="w-24 h-24 rounded-lg overflow-hidden bg-gray-50">
                <img src={img} alt="" className="w-full h-full object-cover" />
              </div>
            )) || <p className="text-sm text-gray-400">No images</p>}
          </div>
        </div>

        {product.type === "bundle" && product.bundle_items && (
          <div className="bg-white rounded-xl border border-gray-100 p-6 space-y-4 lg:col-span-2">
            <h3 className="font-semibold text-brand-black">Bundle Items</h3>
            <table className="w-full text-sm">
              <thead><tr className="border-b text-left text-gray-500"><th className="pb-2">Name</th><th className="pb-2">Price</th><th className="pb-2">Stock</th></tr></thead>
              <tbody>
                {product.bundle_items.map((bi) => (
                  <tr key={bi.id} className="border-b border-gray-50">
                    <td className="py-2">{bi.name}</td>
                    <td className="py-2">{formatPrice(bi.price)}</td>
                    <td className="py-2">{bi.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
