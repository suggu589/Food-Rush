import React from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  count?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const RatingStars: React.FC<RatingStarsProps> = ({ rating, count, size = 'sm' }) => {
  const sizeMap = {
    sm: { star: 'w-3.5 h-3.5', text: 'text-xs', pill: 'px-2 py-0.5' },
    md: { star: 'w-4 h-4', text: 'text-sm', pill: 'px-2.5 py-1' },
    lg: { star: 'w-5 h-5', text: 'text-base', pill: 'px-3 py-1.5' },
  };

  const config = sizeMap[size];

  return (
    <div className="inline-flex items-center gap-1.5">
      <div className={`inline-flex items-center gap-1 bg-emerald-500/15 border border-emerald-500/40 rounded-lg text-emerald-400 font-bold ${config.pill}`}>
        <Star className={`${config.star} fill-emerald-400 text-emerald-400`} />
        <span className={config.text}>{rating.toFixed(1)}</span>
      </div>
      {count !== undefined && (
        <span className="text-xs text-gray-400 font-medium">({count.toLocaleString()})</span>
      )}
    </div>
  );
};
