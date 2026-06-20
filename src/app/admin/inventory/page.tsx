"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Edit, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { supabase } from "@/lib/supabase";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export default function AdminInventoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>("all");

  const fetchProducts = async () => {
    let query = supabase
      .from("products")
      .select("*, bundle_items(*)")
      .order("name");

    if (filter === "low") query = query.eq("stock_status", "low_stock");
    else if (filter === "out") query = query.eq("stock_status", "out_of_stock");
    else if (filter === "in") query = query.eq("stock_status", "in_stock");

    const { data } = await query;
    setProducts(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchProducts(); }, [filter]);

  const updateStock = async (id: string, status: string) => {
    await supabase.from("products").update({ stock_status: status }).eq("id", id);
    fetchProducts();
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-serif font-bold text-brand-black">Inventory Management</h1>
        <p className="text-gray-500 mt-1">Manage product stock levels</p>
      </div>

      <div className="flex gap-2 mb-6">
        {[
          { value: "all", label: "All" },
          { value: "in", label: "In Stock" },
          { value: "low", label: "Low Stock" },
          { value: "out", label: "Out of Stock" },
        ].map((opt) => (
          <button
            key={opt.value}
            onClick={() => setFilter(opt.value)}
            className={`px-4 py-2 text-sm rounded-lg border transition-colors ${
              filter === opt.value
                ? "bg-brand-black text-white border-brand-black"
                : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-gray-500 text-center py-8">Loading...</p>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">Product</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500 hidden sm:table-cell">Price</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500">Stock Status</th>
                  <th className="text-left px-4 py-3 font-medium text-gray-500 hidden md:table-cell">Bundle</th>
                  <th className="text-right px-4 py-3 font-medium text-gray-500">Update</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((p) => (
                  <tr key={p.id} className={`hover:bg-gray-50 ${p.stock_status === "low_stock" ? "bg-yellow-50/50" : ""} ${p.stock_status === "out_of_stock" ? "bg-red-50/30" : ""}`}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-gray-100 overflow-hidden shrink-0">
                          <img src={p.images?.[0] || ""} alt="" className="w-full h-full object-cover" />
                        </div>
                        <Link href={`/admin/products/${p.id}`} className="font-medium text-brand-black hover:text-brand-gold truncate max-w-[200px]">
                          {p.name}
                        </Link>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{p.price ? formatPrice(p.price) : "-"}</td>
                    <td className="px-4 py-3">
                      <Badge
                        variant={p.stock_status === "in_stock" ? "success" : p.stock_status === "low_stock" ? "warning" : "danger"}
                      >
                        {p.stock_status === "in_stock" ? "In Stock" : p.stock_status === "low_stock" ? "Low Stock" : "Out of Stock"}
                      </Badge>
                      {p.stock_status === "low_stock" && <AlertTriangle className="w-3.5 h-3.5 text-yellow-500 inline ml-1" />}
                    </td>
                    <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{p.type === "bundle" ? `Yes (${p.bundle_items?.length || 0} items)` : "No"}</td>
                    <td className="px-4 py-3 text-right">
                      <select
                        value={p.stock_status}
                        onChange={(e) => updateStock(p.id, e.target.value)}
                        className="text-xs px-2 py-1.5 border border-gray-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-gold"
                      >
                        <option value="in_stock">In Stock</option>
                        <option value="low_stock">Low Stock</option>
                        <option value="out_of_stock">Out of Stock</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
