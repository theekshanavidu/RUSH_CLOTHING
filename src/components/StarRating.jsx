import React from 'react';
import { Star } from 'lucide-react';

/**
 * StarRating — interactive or read-only 5-star rating
 * Props:
 *   value       : number  (current rating 0–5)
 *   onChange    : fn      (called with new rating; omit for read-only)
 *   size        : 'sm' | 'md' | 'lg'  (default 'md')
 *   showValue   : bool    (show numeric label)
 */
export default function StarRating({ value = 0, onChange, size = 'md', showValue = false }) {
  const sizes = { sm: 'w-3.5 h-3.5', md: 'w-5 h-5', lg: 'w-7 h-7' };
  const gaps  = { sm: 'gap-0.5',    md: 'gap-1',    lg: 'gap-1.5'  };
  const iconClass = sizes[size] || sizes.md;
  const gapClass  = gaps[size]  || gaps.md;

  const readOnly = typeof onChange !== 'function';

  return (
    <div className={`flex items-center ${gapClass}`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(value);
        return (
          <button
            key={star}
            type="button"
            disabled={readOnly}
            onClick={() => !readOnly && onChange(star)}
            className={`transition-transform ${readOnly ? 'cursor-default' : 'cursor-pointer hover:scale-110 active:scale-95'}`}
          >
            <Star
              className={`${iconClass} transition-colors ${
                filled ? 'fill-gold text-gold' : 'fill-transparent text-theme-border'
              } ${!readOnly && !filled ? 'hover:text-gold/60' : ''}`}
            />
          </button>
        );
      })}
      {showValue && value > 0 && (
        <span className="text-[10px] font-bold text-theme-muted ml-1 font-mono">
          {Number(value).toFixed(1)}
        </span>
      )}
    </div>
  );
}
