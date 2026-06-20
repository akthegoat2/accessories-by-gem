"use client";

import Link from "next/link";
import { Heart, ArrowLeft, ShoppingCart, Trash2 } from "lucide-react";
import { useWishlist } from "@/contexts/WishlistContext";
import { useCart } from "@/contexts/CartContext";
import { formatPrice } from "@/lib/utils";

export default function WishlistPage() {
  const { items, removeItem, clearWishlist } = useWishlist();
  const { addItem } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-brand-black">My Wishlist</h1>
          <p className="text-gray-500 mt-1">{items.length} saved item(s)</p>
        </div>
        {items.length > 0 && (
          <button onClick={clearWishlist} className="text-sm text-red-500 hover:text-red-700">
            Clear All
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-600 mb-2">Your wishlist is empty</h2>
          <p className="text-gray-400 mb-6">Save items you love to your wishlist.</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-gold text-black font-medium rounded-lg hover:bg-brand-gold-light"
          >
            <ArrowLeft className="w-4 h-4" />
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item) => (
            <div key={item.id} className="group bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all">
              <Link href={`/products/${item.product_id}`}>
                <div className="aspect-square overflow-hidden bg-gray-50">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </Link>
              <div className="p-4">
                <Link href={`/products/${item.product_id}`}>
                  <h3 className="text-sm font-medium text-brand-black truncate hover:text-brand-gold transition-colors">{item.name}</h3>
                </Link>
                <p className="text-sm font-semibold text-brand-gold mt-1">{item.price !== null ? formatPrice(item.price) : "Price on request"}</p>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => {
                      if (item.price) {
                        addItem({
                          id: item.product_id,
                          product_id: item.product_id,
                          name: item.name,
                          price: item.price,
                          quantity: 1,
                          image: item.image,
                          type: "single",
                        });
                      }
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-brand-black text-white text-xs font-medium rounded-lg hover:bg-brand-charcoal transition-colors"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    Add to Cart
                  </button>
                  <button
                    onClick={() => removeItem(item.product_id)}
                    className="p-2 text-gray-400 hover:text-red-500 border border-gray-200 rounded-lg hover:border-red-200 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
