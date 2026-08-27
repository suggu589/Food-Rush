import React from 'react';

interface VegBadgeProps {
  isVeg: boolean;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const VegBadge: React.FC<VegBadgeProps> = ({ isVeg, size = 'md', showLabel = false }) => {
  const sizeMap = {
    sm: { box: 'w-3.5 h-3.5', dot: 'w-1.5 h-1.5', text: 'text-[10px]' },
    md: { box: 'w-4 h-4', dot: 'w-2 h-2', text: 'text-xs' },
    lg: { box: 'w-5 h-5', dot: 'w-2.5 h-2.5', text: 'text-sm' },
  };

  const config = sizeMap[size];

  return (
    <div className="inline-flex items-center gap-1.5">
      <div
        className={`${config.box} border-2 rounded-sm flex items-center justify-center p-[2px] ${
          isVeg ? 'border-emerald-500' : 'border-rose-500'
        }`}
        title={isVeg ? 'Pure Veg' : 'Non-Veg'}
      >
        <div
          className={`${config.dot} rounded-full ${
            isVeg ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)]' : 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.7)]'
          }`}
        />
      </div>
      {showLabel && (
        <span className={`${config.text} font-bold tracking-wider uppercase ${isVeg ? 'text-emerald-400' : 'text-rose-400'}`}>
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      )}
    </div>
  );
};
