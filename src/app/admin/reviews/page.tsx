"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/ui/StarRating";
import { supabase } from "@/lib/supabase";
import type { Review } from "@/types";

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReviews = async () => {
    const { data } = await supabase
      .from("reviews")
      .select("*")
      .order("created_at", { ascending: false });
    setReviews(data || []);
    setLoading(false);
  };

  useEffect(() => { fetchReviews(); }, []);

  const approveReview = async (id: string) => {
    await supabase.from("reviews").update({ is_approved: true }).eq("id", id);
    fetchReviews();
  };

  const deleteReview = async (id: string) => {
    if (!window.confirm("Delete this review?")) return;
    await supabase.from("reviews").delete().eq("id", id);
    fetchReviews();
  };

  const pending = reviews.filter((r) => !r.is_approved);
  const approved = reviews.filter((r) => r.is_approved);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-serif font-bold text-brand-black">Review Moderation</h1>
        <p className="text-gray-500 mt-1">{pending.length} pending review(s)</p>
      </div>

      {loading ? (
        <p className="text-gray-500 text-center py-8">Loading...</p>
      ) : (
        <div className="space-y-6">
          {pending.length > 0 && (
            <div>
              <h3 className="font-semibold text-brand-black mb-3">Pending Approval</h3>
              <div className="space-y-3">
                {pending.map((review) => (
                  <div key={review.id} className="bg-white rounded-xl border border-gray-100 p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <StarRating rating={review.rating} />
                          <span className="font-medium text-sm">{review.customer_name}</span>
                        </div>
                        {review.comment && <p className="text-sm text-gray-600 mt-1">{review.comment}</p>}
                        <p className="text-xs text-gray-400 mt-2">{new Date(review.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <Button size="sm" onClick={() => approveReview(review.id)}>Approve</Button>
                        <Button size="sm" variant="danger" onClick={() => deleteReview(review.id)}>Delete</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="font-semibold text-brand-black mb-3">Approved Reviews ({approved.length})</h3>
            {approved.length === 0 ? (
              <p className="text-gray-400 text-sm">No approved reviews yet.</p>
            ) : (
              <div className="space-y-3">
                {approved.map((review) => (
                  <div key={review.id} className="bg-white rounded-xl border border-gray-100 p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <StarRating rating={review.rating} />
                          <span className="font-medium text-sm">{review.customer_name}</span>
                        </div>
                        {review.comment && <p className="text-sm text-gray-600 mt-1">{review.comment}</p>}
                      </div>
                      <Button size="sm" variant="danger" onClick={() => deleteReview(review.id)}>Remove</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
