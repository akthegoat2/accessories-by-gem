"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, LogOut, Gem } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export function AdminHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { signOut } = useAuth();

  return (
    <>
      <header className="lg:hidden bg-brand-black text-white px-4 py-3 flex items-center justify-between">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <Gem className="w-5 h-5 text-brand-gold" />
          <span className="font-serif font-bold text-sm">Admin</span>
        </Link>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="p-1">
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {mobileOpen && (
        <div className="lg:hidden bg-brand-black text-white px-4 pb-4 space-y-1">
          <Link href="/admin/dashboard" className="block px-3 py-2 text-sm text-gray-300 hover:text-white rounded" onClick={() => setMobileOpen(false)}>Dashboard</Link>
          <Link href="/admin/products" className="block px-3 py-2 text-sm text-gray-300 hover:text-white rounded" onClick={() => setMobileOpen(false)}>Products</Link>
          <Link href="/admin/categories" className="block px-3 py-2 text-sm text-gray-300 hover:text-white rounded" onClick={() => setMobileOpen(false)}>Categories</Link>
          <Link href="/admin/orders" className="block px-3 py-2 text-sm text-gray-300 hover:text-white rounded" onClick={() => setMobileOpen(false)}>Orders</Link>
          <Link href="/admin/reviews" className="block px-3 py-2 text-sm text-gray-300 hover:text-white rounded" onClick={() => setMobileOpen(false)}>Reviews</Link>
          <Link href="/admin/inventory" className="block px-3 py-2 text-sm text-gray-300 hover:text-white rounded" onClick={() => setMobileOpen(false)}>Inventory</Link>
          <button onClick={() => { signOut(); setMobileOpen(false); }} className="block w-full text-left px-3 py-2 text-sm text-gray-300 hover:text-white rounded">
            Sign Out
          </button>
        </div>
      )}
    </>
  );
}
