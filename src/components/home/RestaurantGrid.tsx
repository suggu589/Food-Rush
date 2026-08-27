import React from 'react';
import { useApp } from '../../context/AppContext';
import { RestaurantCard } from './RestaurantCard';
import { ArrowRight, Flame } from 'lucide-react';

export const RestaurantGrid: React.FC = () => {
  const { restaurants, navigateTo } = useApp();

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-bright-yellow text-xs font-bold uppercase tracking-widest mb-1.5">
            <Flame className="w-4 h-4 fill-bright-yellow" />
            <span>Top Rated Kitchens</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Popular Restaurants <span className="text-electric-blue">Near You</span>
          </h2>
          <p className="text-sm text-gray-400 mt-1">Gourmet kitchens serving lightning-hot meals right now</p>
        </div>

        <button
          onClick={() => navigateTo('restaurants')}
          className="inline-flex items-center gap-2 text-sm font-bold text-bright-yellow hover:text-white transition-colors group self-start sm:self-auto"
        >
          <span>Explore All ({restaurants.length})</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {restaurants.slice(0, 8).map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </section>
  );
};
