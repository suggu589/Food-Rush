import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RestaurantCard } from '../components/home/RestaurantCard';
import type { CuisineType, FoodCategory } from '../types';
import { 
  Search, 
  SlidersHorizontal, 
  Star, 
  Clock, 
  IndianRupee, 
  Sparkles, 
  X, 
  RotateCcw, 
  MapPin, 
  Check,
  ChevronDown
} from 'lucide-react';

export const DiscoveryPage: React.FC = () => {
  const { 
    restaurants, 
    filters, 
    setFilterQuery, 
    setFilterCategory, 
    toggleCuisineFilter, 
    setRatingFilter, 
    setSortBy, 
    toggleVegOnly, 
    toggleOffersOnly, 
    setDeliveryTimeMax, 
    resetFilters 
  } = useApp();

  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const allCuisines: CuisineType[] = [
    'Indian',
    'Biryani',
    'Burgers',
    'Pizza',
    'Italian',
    'Chinese',
    'Healthy Food',
    'Desserts',
    'Beverages',
    'Fast Food',
    'Chicken'
  ];

  // Filtering Logic
  const filteredRestaurants = restaurants.filter(restaurant => {
    // 1. Search Query
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const matchName = restaurant.name.toLowerCase().includes(q);
      const matchTag = restaurant.tagline.toLowerCase().includes(q);
      const matchCuisine = restaurant.cuisines.some(c => c.toLowerCase().includes(q));
      if (!matchName && !matchTag && !matchCuisine) return false;
    }

    // 2. Category
    if (filters.category && filters.category !== 'All') {
      const matchCuisine = restaurant.cuisines.some(c => c.toLowerCase().includes(filters.category!.toLowerCase()));
      if (!matchCuisine) return false;
    }

    // 3. Selected Cuisines multi-select
    if (filters.cuisines.length > 0) {
      const hasAnyCuisine = filters.cuisines.some(c => restaurant.cuisines.includes(c));
      if (!hasAnyCuisine) return false;
    }

    // 4. Rating Min
    if (filters.ratingMin > 0 && restaurant.rating < filters.ratingMin) {
      return false;
    }

    // 5. Max Delivery Time
    if (restaurant.deliveryTimeMinutes > filters.deliveryTimeMax) {
      return false;
    }

    // 6. Offers Only
    if (filters.offersOnly && !restaurant.offerText) {
      return false;
    }

    return true;
  });

  // Sorting Logic
  const sortedRestaurants = [...filteredRestaurants].sort((a, b) => {
    if (filters.sortBy === 'rating') {
      return b.rating - a.rating;
    }
    if (filters.sortBy === 'deliveryTime') {
      return a.deliveryTimeMinutes - b.deliveryTimeMinutes;
    }
    if (filters.sortBy === 'priceAsc') {
      return a.deliveryFee - b.deliveryFee;
    }
    if (filters.sortBy === 'priceDesc') {
      return b.deliveryFee - a.deliveryFee;
    }
    // 'recommended'
    return (b.isPromoted ? 1 : 0) - (a.isPromoted ? 1 : 0);
  });

  const activeFiltersCount = 
    (filters.cuisines.length) + 
    (filters.ratingMin > 0 ? 1 : 0) + 
    (filters.deliveryTimeMax < 60 ? 1 : 0) + 
    (filters.offersOnly ? 1 : 0) + 
    (filters.category && filters.category !== 'All' ? 1 : 0);

  return (
    <div className="min-h-screen bg-black text-white py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header with Search Box */}
      <div className="space-y-4 mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-electric-blue text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4 text-bright-yellow" />
              <span>Gourmet Discovery Hub</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              All <span className="text-bright-yellow">Restaurants</span>
            </h1>
            <p className="text-sm text-gray-400">Discover and filter top eateries delivering to your location</p>
          </div>

          {/* Search bar inside Discovery page */}
          <div className="relative w-full md:w-96">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filters.searchQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Search dishes, restaurants..."
              className="w-full bg-[#0F1117] border border-electric-blue/40 focus:border-electric-blue focus:shadow-neon-blue-sm rounded-2xl py-3 pl-12 pr-10 text-sm text-white placeholder-gray-500 focus:outline-none transition-all"
            />
            {filters.searchQuery && (
              <button
                onClick={() => setFilterQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Quick horizontal filter pills & sort selector */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
          
          <div className="flex flex-wrap items-center gap-2">
            {/* Mobile Filter Trigger */}
            <button
              onClick={() => setIsMobileFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0F1117] border border-electric-blue text-xs font-bold text-electric-blue"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
            </button>

            {/* Quick Offers toggle */}
            <button
              onClick={toggleOffersOnly}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                filters.offersOnly
                  ? 'bg-bright-yellow text-black border-bright-yellow shadow-neon-yellow'
                  : 'bg-[#0F1117] text-gray-300 border-white/15 hover:border-bright-yellow/60'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Offers & Deals</span>
            </button>

            {/* Rating 4.5+ pill */}
            <button
              onClick={() => setRatingFilter(filters.ratingMin === 4.5 ? 0 : 4.5)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                filters.ratingMin === 4.5
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]'
                  : 'bg-[#0F1117] text-gray-300 border-white/15 hover:border-emerald-500/60'
              }`}
            >
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>Rating 4.5+</span>
            </button>

            {/* Fast Delivery (< 30 min) */}
            <button
              onClick={() => setDeliveryTimeMax(filters.deliveryTimeMax === 30 ? 60 : 30)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                filters.deliveryTimeMax === 30
                  ? 'bg-electric-blue/20 text-electric-blue border-electric-blue shadow-neon-blue-sm'
                  : 'bg-[#0F1117] text-gray-300 border-white/15 hover:border-electric-blue/60'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>&lt; 30 Mins Rush</span>
            </button>

            {/* Reset Filters button */}
            {activeFiltersCount > 0 && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 px-3 py-2 rounded-full text-xs font-bold text-rose-400 hover:bg-rose-500/10 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider hidden sm:inline">Sort:</span>
            <select
              value={filters.sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#0F1117] border border-electric-blue/40 focus:border-electric-blue text-xs font-bold text-white rounded-xl px-3 py-2 focus:outline-none cursor-pointer"
            >
              <option value="recommended">⭐ Recommended</option>
              <option value="rating">🌟 Highest Rating</option>
              <option value="deliveryTime">⚡ Fastest Delivery</option>
              <option value="priceAsc">💰 Delivery Fee: Low to High</option>
              <option value="priceDesc">💎 Delivery Fee: High to Low</option>
            </select>
          </div>

        </div>
      </div>

      {/* Main Grid with Sidebar Filter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Desktop Left Filter Sidebar */}
        <div className="hidden lg:block lg:col-span-3 space-y-6 bg-[#0A0B0E] p-6 rounded-3xl border border-electric-blue/40 shadow-neon-blue-sm sticky top-24">
          
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2 text-white font-bold text-base">
              <SlidersHorizontal className="w-4 h-4 text-electric-blue" />
              <span>Filters</span>
            </div>
            {activeFiltersCount > 0 && (
              <button
                onClick={resetFilters}
                className="text-xs font-semibold text-bright-yellow hover:underline flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Clear All</span>
              </button>
            )}
          </div>

          {/* Cuisines Checkboxes */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Cuisines</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {allCuisines.map((cuisine) => {
                const isSelected = filters.cuisines.includes(cuisine);
                return (
                  <label
                    key={cuisine}
                    className="flex items-center justify-between p-2 rounded-xl bg-[#12141A]/60 hover:bg-[#12141A] cursor-pointer text-xs transition-colors"
                  >
                    <span className={isSelected ? 'text-electric-blue font-bold' : 'text-gray-300'}>
                      {cuisine}
                    </span>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleCuisineFilter(cuisine)}
                      className="accent-cyan-400 w-4 h-4 rounded"
                    />
                  </label>
                );
              })}
            </div>
          </div>

          {/* Rating filter */}
          <div className="pt-4 border-t border-white/10">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Minimum Rating</h4>
            <div className="grid grid-cols-3 gap-2">
              {[4.5, 4.0, 3.5].map((val) => (
                <button
                  key={val}
                  onClick={() => setRatingFilter(filters.ratingMin === val ? 0 : val)}
                  className={`p-2 rounded-xl text-xs font-bold border flex items-center justify-center gap-1 transition-all ${
                    filters.ratingMin === val
                      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]'
                      : 'bg-[#12141A] border-white/10 text-gray-400 hover:text-white'
                  }`}
                >
                  <Star className="w-3 h-3 fill-current" />
                  <span>{val}+</span>
                </button>
              ))}
            </div>
          </div>

          {/* Max Delivery Time Slider */}
          <div className="pt-4 border-t border-white/10">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Max Delivery Time</h4>
              <span className="text-xs font-bold text-electric-blue">{filters.deliveryTimeMax} min</span>
            </div>
            <input
              type="range"
              min="15"
              max="60"
              step="5"
              value={filters.deliveryTimeMax}
              onChange={(e) => setDeliveryTimeMax(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-500 font-bold mt-1">
              <span>15 min</span>
              <span>35 min</span>
              <span>60 min</span>
            </div>
          </div>

        </div>

        {/* Right Restaurant Grid */}
        <div className="lg:col-span-9">
          
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white">
              Showing <span className="text-electric-blue">{sortedRestaurants.length}</span> restaurants
            </h3>
          </div>

          {sortedRestaurants.length === 0 ? (
            <div className="text-center py-20 bg-[#0A0B0E] border border-dashed border-white/20 rounded-3xl p-8">
              <div className="text-5xl mb-3">🔍</div>
              <h3 className="text-xl font-bold text-white">No Restaurants Found</h3>
              <p className="text-xs text-gray-400 mt-1 max-w-sm mx-auto">
                No eateries match your active filter criteria. Try clearing some filters or searching for another dish.
              </p>
              <button
                onClick={resetFilters}
                className="btn-yellow text-xs py-2.5 px-6 mt-5 font-black"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {sortedRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          )}

        </div>

      </div>

      {/* Mobile Filter Modal */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0A0B0E] border-t sm:border border-electric-blue shadow-neon-blue-lg rounded-t-3xl sm:rounded-3xl max-w-md w-full p-6 max-h-[85vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-electric-blue" />
                <span>Filters & Sorting</span>
              </h3>
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cuisines */}
            <div className="mb-4">
              <h4 className="text-xs font-bold uppercase text-gray-400 mb-2">Cuisines</h4>
              <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto">
                {allCuisines.map((c) => (
                  <button
                    key={c}
                    onClick={() => toggleCuisineFilter(c)}
                    className={`p-2 rounded-xl text-xs font-semibold border text-left flex items-center justify-between ${
                      filters.cuisines.includes(c)
                        ? 'bg-electric-blue/15 border-electric-blue text-white'
                        : 'bg-[#12141A] border-white/10 text-gray-400'
                    }`}
                  >
                    <span>{c}</span>
                    {filters.cuisines.includes(c) && <Check className="w-3.5 h-3.5 text-electric-blue" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-white/10 flex gap-3">
              <button
                onClick={resetFilters}
                className="flex-1 py-3 rounded-2xl bg-white/10 text-white font-bold text-xs"
              >
                Reset All
              </button>
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="btn-yellow flex-1 py-3 text-xs font-black"
              >
                Apply Filters
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
