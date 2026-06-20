"use client";

import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { StockBadge } from "./StockBadge";
import { formatPrice, cn } from "@/lib/utils";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { addItem: addWishlist, removeItem: removeWishlist, isWishlisted } = useWishlist();

  const image = product.images?.[0] || "/placeholder.svg";
  const price = product.type === "bundle" && product.bundle_items?.length
    ? product.bundle_items.reduce((sum, bi) => sum + bi.price, 0)
    : product.price || 0;
  const isBundle = product.type === "bundle";
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      id: product.id,
      product_id: product.id,
      name: product.name,
      price,
      quantity: 1,
      image,
      type: product.type,
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (wishlisted) {
      removeWishlist(product.id);
    } else {
      addWishlist({
        id: product.id,
        product_id: product.id,
        name: product.name,
        price,
        image,
        slug: product.slug,
      });
    }
  };

  return (
    <Link href={`/products/${product.id}`} className="group">
      <div className="relative bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300">
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <img
            src={image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />

          <button
            onClick={handleWishlist}
            className={cn(
              "absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm transition-colors",
              wishlisted ? "text-red-500" : "text-gray-400 hover:text-red-500"
            )}
          >
            <Heart className="w-4 h-4" fill={wishlisted ? "currentColor" : "none"} />
          </button>

          <div className="absolute top-3 left-3">
            <StockBadge status={product.stock_status} isRequestItem={product.is_request_item} isPreOrder={product.is_pre_order} />
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-sm font-medium text-brand-black line-clamp-1 group-hover:text-brand-gold transition-colors">
            {product.name}
          </h3>

          <div className="flex items-center justify-between mt-2">
            <span className="text-sm font-semibold text-brand-black">{formatPrice(price)}</span>
            {isBundle && <span className="text-[10px] text-brand-gold uppercase tracking-wider font-medium">Bundle</span>}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock_status === "out_of_stock"}
            className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2 bg-brand-black text-white text-xs font-medium rounded-lg hover:bg-brand-charcoal transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            {product.stock_status === "out_of_stock" ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </Link>
  );
}
