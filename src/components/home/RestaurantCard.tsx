import React from 'react';
import { useApp } from '../../context/AppContext';
import type { Restaurant } from '../../types';
import { RatingStars } from '../common/RatingStars';
import { Clock, IndianRupee, MapPin, Heart, Sparkles, ArrowRight } from 'lucide-react';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  const { navigateTo, favorites, toggleFavorite } = useApp();
  const isFav = favorites.includes(restaurant.id);

  return (
    <div className="neon-card flex flex-col justify-between overflow-hidden group">
      
      {/* Top Image Container */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-black">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-black/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          {restaurant.offerText ? (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/85 border border-bright-yellow shadow-neon-yellow text-bright-yellow text-[11px] font-black tracking-wide backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 fill-bright-yellow" />
              <span>{restaurant.offerText}</span>
            </div>
          ) : (
            <div />
          )}

          {/* Favorite Heart button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(restaurant.id);
            }}
            className={`p-2 rounded-full backdrop-blur-md border transition-all ${
              isFav 
                ? 'bg-rose-500/20 border-rose-500 text-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]' 
                : 'bg-black/60 border-white/20 text-white hover:border-rose-400 hover:text-rose-400'
            }`}
            title={isFav ? 'Remove from favorites' : 'Add to favorites'}
            aria-label="Toggle Favorite"
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
          </button>
        </div>

        {/* Delivery Time & Distance badge at bottom of image */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/85 border border-electric-blue/40 text-electric-blue text-xs font-bold backdrop-blur-md">
            <Clock className="w-3.5 h-3.5" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/85 border border-white/20 text-gray-300 text-xs font-semibold backdrop-blur-md">
            <MapPin className="w-3 h-3 text-gray-400" />
            <span>{restaurant.distance}</span>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        <div>
          {/* Title & Rating */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-lg font-black text-white group-hover:text-electric-blue transition-colors line-clamp-1">
                {restaurant.name}
              </h3>
              <p className="text-xs text-gray-400 font-medium line-clamp-1 mt-0.5">
                {restaurant.tagline}
              </p>
            </div>
            <RatingStars rating={restaurant.rating} count={restaurant.ratingCount} size="sm" />
          </div>

          {/* Cuisines Tags */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {restaurant.cuisines.map((c) => (
              <span
                key={c}
                className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#12141A] border border-white/10 text-gray-300"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing Info & View Menu Button */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          
          <div>
            <div className="text-[10px] text-gray-400 font-medium uppercase">Delivery Fee</div>
            <div className="text-xs font-bold text-white flex items-center">
              {restaurant.deliveryFee === 0 ? (
                <span className="text-emerald-400 uppercase font-black tracking-wider">FREE</span>
              ) : (
                <span className="text-gray-200">₹{restaurant.deliveryFee}</span>
              )}
            </div>
          </div>

          {/* Yellow View Menu Button */}
          <button
            onClick={() => navigateTo('restaurant-details', { restaurantId: restaurant.id })}
            className="btn-yellow text-xs py-2 px-4 group/btn"
          >
            <span>View Menu</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </button>

        </div>

      </div>

    </div>
  );
};
