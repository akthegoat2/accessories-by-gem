import { Star } from "lucide-react";
import type { Review } from "@/types";

interface ProductRatingProps {
  reviews: Review[];
}

export function ProductRating({ reviews }: ProductRatingProps) {
  const approved = reviews.filter((r) => r.is_approved);
  if (approved.length === 0) return null;

  const avg = approved.reduce((sum, r) => sum + r.rating, 0) / approved.length;

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            fill={star <= Math.round(avg) ? "#C9A84C" : "none"}
            stroke={star <= Math.round(avg) ? "#C9A84C" : "#D1D5DB"}
            strokeWidth={1.5}
          />
        ))}
      </div>
      <span className="text-xs text-gray-500">({approved.length})</span>
    </div>
  );
}
