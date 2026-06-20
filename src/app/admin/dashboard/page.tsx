"use client";

import { useEffect, useState } from "react";
import { Package, ShoppingBag, Star, AlertTriangle } from "lucide-react";
import { StatsCard } from "@/components/admin/StatsCard";
import { supabase } from "@/lib/supabase";
import { formatPrice } from "@/lib/utils";
import type { AdminStats } from "@/types";

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats>({
    totalProducts: 0,
    totalOrders: 0,
    pendingReviews: 0,
    lowStockItems: 0,
    stockRequests: 0,
    revenue: 0,
  });

  useEffect(() => {
    async function fetchStats() {
      const [
        { count: products },
        { count: orders },
        { count: pendingReviews },
        { count: lowStock },
        { count: stockRequests },
        { data: ordersData },
      ] = await Promise.all([
        supabase.from("products").select("*", { count: "exact", head: true }),
        supabase.from("orders").select("*", { count: "exact", head: true }),
        supabase.from("reviews").select("*", { count: "exact", head: true }).eq("is_approved", false),
        supabase.from("products").select("*", { count: "exact", head: true }).eq("stock_status", "low_stock"),
        supabase.from("stock_requests").select("*", { count: "exact", head: true }),
        supabase.from("orders").select("total"),
      ]);

      const revenue = ordersData?.reduce((sum, o) => sum + (o.total || 0), 0) || 0;

      setStats({
        totalProducts: products || 0,
        totalOrders: orders || 0,
        pendingReviews: pendingReviews || 0,
        lowStockItems: lowStock || 0,
        stockRequests: stockRequests || 0,
        revenue,
      });
    }

    fetchStats();
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-serif font-bold text-brand-black">Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of your store</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <StatsCard title="Total Products" value={stats.totalProducts} icon={<Package className="w-5 h-5" />} />
        <StatsCard title="Total Orders" value={stats.totalOrders} icon={<ShoppingBag className="w-5 h-5" />} />
        <StatsCard title="Pending Reviews" value={stats.pendingReviews} icon={<Star className="w-5 h-5" />} trend={stats.pendingReviews > 0 ? "Needs moderation" : undefined} />
        <StatsCard title="Low Stock Items" value={stats.lowStockItems} icon={<AlertTriangle className="w-5 h-5" />} trend={stats.lowStockItems > 0 ? "Needs attention" : undefined} />
        <StatsCard title="Stock Requests" value={stats.stockRequests} icon={<Package className="w-5 h-5" />} />
        <StatsCard title="Total Revenue" value={formatPrice(stats.revenue)} icon={<ShoppingBag className="w-5 h-5" />} />
      </div>
    </div>
  );
}
