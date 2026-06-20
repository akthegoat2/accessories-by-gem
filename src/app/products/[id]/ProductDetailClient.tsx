"use client";

import { useState } from "react";
import { ShoppingCart, Heart, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { Modal } from "@/components/ui/Modal";
import { BundleOptions } from "@/components/product/BundleOptions";
import { StockBadge } from "@/components/product/StockBadge";
import { useCart } from "@/contexts/CartContext";
import { useWishlist } from "@/contexts/WishlistContext";
import { formatPrice, cn } from "@/lib/utils";
import { WHATSAPP_NUMBER } from "@/lib/constants";
import type { Product } from "@/types";

interface Props {
  product: Product;
}

export function ProductDetailClient({ product }: Props) {
  const [currentImage, setCurrentImage] = useState(0);
  const [reviewModal, setReviewModal] = useState(false);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [quantity, setQuantity] = useState(1);

  const { addItem } = useCart();
  const { addItem: addWishlist, removeItem: removeWishlist, isWishlisted } = useWishlist();

  const images = product.images?.length ? product.images : ["/placeholder.svg"];
  const isBundle = product.type === "bundle";
  const reviews = product.reviews?.filter((r) => r.is_approved) || [];
  const avgRating = reviews.length
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;

  const price = isBundle && product.bundle_items?.length
    ? product.bundle_items.reduce((sum, bi) => sum + bi.price, 0)
    : product.price || 0;

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      product_id: product.id,
      name: product.name,
      price,
      quantity,
      image: images[0],
      type: product.type,
    });
  };

  const handleWishlist = () => {
    if (isWishlisted(product.id)) {
      removeWishlist(product.id);
    } else {
      addWishlist({
        id: product.id,
        product_id: product.id,
        name: product.name,
        price,
        image: images[0],
        slug: product.slug,
      });
    }
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hi! I'm interested in *${product.name}* (₦${price.toLocaleString()})\n\nCan I get more details?`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim()) return;

    const { error } = await supabase.from("reviews").insert({
      product_id: product.id,
      customer_name: reviewName.trim(),
      rating: reviewRating,
      comment: reviewComment.trim() || null,
      is_approved: false,
    });

    if (!error) {
      setReviewModal(false);
      setReviewName("");
      setReviewComment("");
      setReviewRating(5);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-50">
            <img
              src={images[currentImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {images.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentImage((p) => (p === 0 ? images.length - 1 : p - 1))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setCurrentImage((p) => (p === images.length - 1 ? 0 : p + 1))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg hover:bg-white"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentImage(i)}
                  className={cn(
                    "relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden border-2 shrink-0 transition-colors",
                    i === currentImage ? "border-brand-gold" : "border-gray-200"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-brand-black">{product.name}</h1>
              {product.category && (
                <p className="text-sm text-brand-gold mt-1">{product.category.name}</p>
              )}
            </div>
            <button onClick={handleWishlist} className={cn("p-2 rounded-lg border transition-colors", isWishlisted(product.id) ? "text-red-500 border-red-200 bg-red-50" : "text-gray-400 border-gray-200 hover:border-red-200")}>
              <Heart className="w-5 h-5" fill={isWishlisted(product.id) ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="flex items-center gap-3 mt-3">
            <StockBadge status={product.stock_status} isRequestItem={product.is_request_item} isPreOrder={product.is_pre_order} />
            {isBundle && <Badge variant="gold">Bundle</Badge>}
          </div>

          <div className="mt-4">
            <span className="text-3xl font-bold text-brand-black">{formatPrice(price)}</span>
            {isBundle && product.allow_individual_purchase && (
              <p className="text-sm text-gray-500 mt-1">or select individual items below</p>
            )}
          </div>

          {product.description && (
            <p className="text-gray-600 leading-relaxed mt-4">{product.description}</p>
          )}

          {product.is_pre_order && product.pre_order_note && (
            <div className="mt-4 p-3 bg-brand-gold/10 rounded-lg text-sm text-brand-gold-dark">
              {product.pre_order_note}
            </div>
          )}

          {/* Quantity + Add to Cart */}
          {!isBundle && (
            <div className="flex items-center gap-4 mt-6">
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-2.5 hover:bg-gray-50">-</button>
                <span className="px-4 text-sm font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-2.5 hover:bg-gray-50">+</button>
              </div>

              <Button onClick={handleAddToCart} size="lg" className="flex-1" disabled={product.stock_status === "out_of_stock"}>
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
            </div>
          )}

          {/* WhatsApp Inquiry */}
          <Button onClick={handleWhatsApp} variant="outline" size="md" className="mt-3 w-full">
            <MessageCircle className="w-4 h-4 mr-2" />
            Inquire on WhatsApp
          </Button>

          {/* Bundle Options */}
          {isBundle && product.bundle_items && (
            <div className="mt-8">
              <BundleOptions
                bundleId={product.id}
                bundleName={product.name}
                bundleImage={images[0]}
                items={product.bundle_items}
                allowIndividualPurchase={product.allow_individual_purchase}
              />
            </div>
          )}

          {/* Reviews */}
          <div className="mt-10 border-t border-gray-100 pt-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-brand-black">
                Reviews {reviews.length > 0 && `(${reviews.length})`}
              </h3>
              <Button variant="ghost" size="sm" onClick={() => setReviewModal(true)}>
                Write a Review
              </Button>
            </div>

            {reviews.length > 0 && avgRating > 0 && (
              <div className="flex items-center gap-3 mb-6 p-4 bg-gray-50 rounded-lg">
                <span className="text-3xl font-bold text-brand-black">{avgRating.toFixed(1)}</span>
                <div>
                  <StarRating rating={Math.round(avgRating)} />
                  <p className="text-xs text-gray-500 mt-0.5">{reviews.length} reviews</p>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {reviews.slice(0, 5).map((review) => (
                <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
                  <div className="flex items-center gap-2 mb-1">
                    <StarRating rating={review.rating} />
                    <span className="text-sm font-medium text-brand-black">{review.customer_name}</span>
                  </div>
                  {review.comment && <p className="text-sm text-gray-600 mt-1">{review.comment}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <Modal isOpen={reviewModal} onClose={() => setReviewModal(false)} title="Write a Review">
        <form onSubmit={handleSubmitReview} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
            <input
              value={reviewName}
              onChange={(e) => setReviewName(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
            <StarRating rating={reviewRating} interactive onChange={setReviewRating} size={24} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Comment (optional)</label>
            <textarea
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              rows={3}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-gold"
            />
          </div>
          <Button type="submit" className="w-full">Submit Review</Button>
        </form>
      </Modal>
    </div>
  );
}