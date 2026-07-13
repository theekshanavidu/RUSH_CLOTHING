import React, { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import StarRating from './StarRating';
import { MessageSquare, Loader2 } from 'lucide-react';

export default function ProductReviews({ productDocId }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!productDocId) { setLoading(false); return; }

    const q = query(
      collection(db, 'reviews'),
      where('productDocId', '==', productDocId)
    );

    const unsub = onSnapshot(q, (snap) => {
      const items = [];
      snap.forEach((doc) => items.push({ id: doc.id, ...doc.data() }));
      // Sort newest first client-side
      items.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      setReviews(items);
      setLoading(false);
    }, () => setLoading(false));

    return () => unsub();
  }, [productDocId]);

  if (loading) {
    return (
      <div className="flex items-center gap-2 text-theme-muted py-6">
        <Loader2 className="w-4 h-4 animate-spin text-gold" />
        <span className="text-xs uppercase tracking-widest">Loading reviews...</span>
      </div>
    );
  }

  // ── Aggregate stats ───────────────────────────────────────────
  const totalRatings = reviews.length;
  const avgRating = totalRatings > 0
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / totalRatings
    : 0;

  // Count per star
  const starCounts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length
  }));

  return (
    <div className="space-y-8">

      {/* ── Summary Bar ──────────────────────────────────────────── */}
      {totalRatings > 0 && (
        <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center p-6 bg-theme-card border border-theme-border rounded-xl">
          {/* Big average */}
          <div className="text-center shrink-0">
            <p className="font-mono font-black text-5xl text-theme-text leading-none">{avgRating.toFixed(1)}</p>
            <StarRating value={avgRating} size="sm" />
            <p className="text-[9px] text-theme-muted uppercase tracking-widest mt-1">{totalRatings} review{totalRatings !== 1 ? 's' : ''}</p>
          </div>

          {/* Bar chart */}
          <div className="flex-1 space-y-1.5 w-full">
            {starCounts.map(({ star, count }) => {
              const pct = totalRatings > 0 ? (count / totalRatings) * 100 : 0;
              return (
                <div key={star} className="flex items-center gap-2 text-[10px]">
                  <span className="text-theme-muted w-4 text-right font-bold">{star}</span>
                  <div className="flex-1 h-1.5 bg-theme-border rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gold rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-theme-muted w-4 font-mono">{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── No reviews ───────────────────────────────────────────── */}
      {totalRatings === 0 && (
        <div className="flex flex-col items-center py-10 text-center gap-3">
          <MessageSquare className="w-8 h-8 text-theme-border" />
          <p className="text-xs text-theme-muted uppercase tracking-widest">No reviews yet</p>
          <p className="text-[10px] text-theme-muted">Be the first to share your experience.</p>
        </div>
      )}

      {/* ── Individual review cards ───────────────────────────────── */}
      {reviews.length > 0 && (
        <div className="space-y-4">
          {reviews.map((review) => {
            const date = review.createdAt?.toDate
              ? review.createdAt.toDate().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
              : '';

            return (
              <div key={review.id} className="bg-theme-card border border-theme-border rounded-xl p-5 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div className="w-8 h-8 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center shrink-0">
                      <span className="text-gold font-black text-xs uppercase">
                        {review.customerName?.charAt(0) || '?'}
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-theme-text uppercase tracking-wider">{review.customerName}</p>
                      <StarRating value={review.rating} size="sm" />
                    </div>
                  </div>
                  <span className="text-[9px] text-theme-muted uppercase tracking-widest shrink-0">{date}</span>
                </div>

                {review.text && (
                  <p className="text-xs text-theme-muted leading-relaxed pl-11">{review.text}</p>
                )}
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
