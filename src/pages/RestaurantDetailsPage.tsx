import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RatingStars } from '../components/common/RatingStars';
import { VegBadge } from '../components/common/VegBadge';
import type { FoodItem, FoodCategory } from '../types';
import { 
  Clock, 
  MapPin, 
  IndianRupee, 
  Heart, 
  Share2, 
  Search, 
  Sparkles, 
  Plus, 
  Minus, 
  ShoppingCart, 
  CheckCircle2, 
  Info,
  Flame,
  ArrowLeft
} from 'lucide-react';

export const RestaurantDetailsPage: React.FC = () => {
  const { 
    selectedRestaurantId, 
    restaurants, 
    foodItems, 
    cart, 
    addToCart, 
    updateCartQuantity,
    favorites, 
    toggleFavorite,
    navigateTo,
    setIsCartDrawerOpen,
    cartCount,
    cartTotal,
    showToast
  } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [vegOnly, setVegOnly] = useState<boolean>(false);
  const [menuSearch, setMenuSearch] = useState<string>('');

  const restaurant = restaurants.find(r => r.id === selectedRestaurantId) || restaurants[0];
  const isFav = favorites.includes(restaurant?.id || '');

  if (!restaurant) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Restaurant not found</h2>
          <button onClick={() => navigateTo('restaurants')} className="btn-yellow mt-4">
            Browse All Restaurants
          </button>
        </div>
      </div>
    );
  }

  // Filter food items for this restaurant
  const rawDishes = foodItems.filter(f => f.restaurantId === restaurant.id);
  // Fallback: If a restaurant has few dishes in mock data, show available dishes from that cuisine
  const restaurantDishes = rawDishes.length > 0 ? rawDishes : foodItems.slice(0, 8);

  const menuCategories = ['All', 'Recommended', 'Starters', 'Biryani', 'Main Course', 'Burgers', 'Pizza', 'Chinese', 'Healthy Food', 'Desserts', 'Beverages'];

  const filteredDishes = restaurantDishes.filter(dish => {
    const matchesCat = activeCategory === 'All' 
      ? true 
      : activeCategory === 'Recommended' 
        ? (dish.isBestseller || dish.rating && dish.rating >= 4.8)
        : dish.category === activeCategory;
    const matchesVeg = vegOnly ? dish.isVeg : true;
    const matchesSearch = menuSearch 
      ? dish.name.toLowerCase().includes(menuSearch.toLowerCase()) || dish.description.toLowerCase().includes(menuSearch.toLowerCase())
      : true;
    return matchesCat && matchesVeg && matchesSearch;
  });

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    showToast('Link Copied! 🔗', 'Restaurant share link copied to clipboard.', 'success');
  };

  return (
    <div className="min-h-screen bg-black text-white pb-28">
      
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2">
        <button
          onClick={() => navigateTo('restaurants')}
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-electric-blue transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Restaurants</span>
        </button>
      </div>

      {/* 1. Large Restaurant Cover Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-2">
        <div className="relative rounded-3xl overflow-hidden border-2 border-electric-blue shadow-neon-blue-lg bg-[#0A0B0E]">
          
          {/* Cover Photo */}
          <div className="h-64 sm:h-80 w-full relative overflow-hidden">
            <img
              src={restaurant.coverImage || restaurant.image}
              alt={restaurant.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />
          </div>

          {/* Floating Actions on Cover (Top Right) */}
          <div className="absolute top-4 right-4 flex items-center gap-3 z-10">
            <button
              onClick={handleShare}
              className="p-2.5 rounded-2xl bg-black/70 border border-white/20 hover:border-electric-blue text-white hover:text-electric-blue backdrop-blur-md transition-all"
              title="Share restaurant"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <button
              onClick={() => toggleFavorite(restaurant.id)}
              className={`p-2.5 rounded-2xl backdrop-blur-md border transition-all ${
                isFav 
                  ? 'bg-rose-500/20 border-rose-500 text-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.6)]' 
                  : 'bg-black/70 border-white/20 text-white hover:border-rose-400 hover:text-rose-400'
              }`}
              title="Toggle Favorite"
            >
              <Heart className={`w-5 h-5 ${isFav ? 'fill-rose-500' : ''}`} />
            </button>
          </div>

          {/* Restaurant Metadata Overlay Card (Bottom) */}
          <div className="p-6 sm:p-8 bg-[#0A0B0E] relative z-10 -mt-12 mx-4 sm:mx-6 rounded-2xl border border-electric-blue/40 shadow-neon-blue-sm mb-6">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                    {restaurant.name}
                  </h1>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                    restaurant.isOpen 
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' 
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                  }`}>
                    {restaurant.isOpen ? 'Open Now' : 'Closed'}
                  </span>
                </div>

                <p className="text-sm text-gray-300 font-medium">
                  {restaurant.tagline}
                </p>

                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <MapPin className="w-4 h-4 text-electric-blue flex-shrink-0" />
                  <span>{restaurant.address}</span>
                </div>
              </div>

              {/* Badges Box (Rating, Time, Fee) */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 p-4 rounded-2xl bg-[#12141A] border border-white/10 self-start md:self-auto">
                <div>
                  <div className="text-[10px] text-gray-400 uppercase font-semibold">Rating</div>
                  <div className="mt-1">
                    <RatingStars rating={restaurant.rating} count={restaurant.ratingCount} size="md" />
                  </div>
                </div>

                <div className="w-[1px] h-8 bg-white/10" />

                <div>
                  <div className="text-[10px] text-gray-400 uppercase font-semibold">Delivery Time</div>
                  <div className="mt-1 flex items-center gap-1 text-sm font-bold text-electric-blue">
                    <Clock className="w-4 h-4" />
                    <span>{restaurant.deliveryTime}</span>
                  </div>
                </div>

                <div className="w-[1px] h-8 bg-white/10" />

                <div>
                  <div className="text-[10px] text-gray-400 uppercase font-semibold">Delivery Fee</div>
                  <div className="mt-1 text-sm font-bold text-bright-yellow">
                    {restaurant.deliveryFee === 0 ? 'FREE' : `₹${restaurant.deliveryFee}`}
                  </div>
                </div>
              </div>

            </div>

            {/* Offer ticker if any */}
            {restaurant.offerText && (
              <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-bold text-bright-yellow">
                <Sparkles className="w-4 h-4" />
                <span>Special Promotion: {restaurant.offerText}</span>
              </div>
            )}

          </div>

        </div>
      </div>

      {/* 2. Menu Navigation & Filter Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="sticky top-20 z-30 bg-black/95 backdrop-blur-xl py-4 border-b border-electric-blue/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {menuCategories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                    isActive
                      ? 'bg-bright-yellow text-black shadow-neon-yellow'
                      : 'bg-[#0F1117] text-gray-300 hover:text-white border border-white/15 hover:border-electric-blue'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search & Veg toggle */}
          <div className="flex items-center gap-3">
            
            {/* Veg toggle */}
            <button
              onClick={() => setVegOnly(!vegOnly)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                vegOnly
                  ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.4)]'
                  : 'bg-[#0F1117] border-white/15 text-gray-400 hover:border-emerald-500/50'
              }`}
            >
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>Veg Only</span>
            </button>

            {/* Menu item live search */}
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={menuSearch}
                onChange={(e) => setMenuSearch(e.target.value)}
                placeholder="Search dish in menu..."
                className="bg-[#0F1117] border border-white/15 focus:border-electric-blue rounded-full py-1.5 pl-9 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none w-44 sm:w-56"
              />
            </div>

          </div>

        </div>
      </div>

      {/* 3. Food Items Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <span>Menu Items</span>
            <span className="text-sm font-semibold text-gray-400">({filteredDishes.length} available)</span>
          </h2>
        </div>

        {filteredDishes.length === 0 ? (
          <div className="text-center py-16 bg-[#0A0B0E] border border-dashed border-white/20 rounded-3xl p-8">
            <div className="text-4xl mb-2">🍽️</div>
            <h3 className="text-lg font-bold text-white">No dishes match your filter</h3>
            <p className="text-xs text-gray-400 mt-1">Try switching categories or disabling veg-only filter</p>
            <button
              onClick={() => { setActiveCategory('All'); setVegOnly(false); setMenuSearch(''); }}
              className="btn-yellow text-xs py-2 px-5 mt-4"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredDishes.map((dish) => {
              const cartItem = cart.find(i => i.food.id === dish.id);
              const qty = cartItem ? cartItem.quantity : 0;

              return (
                <div
                  key={dish.id}
                  className="neon-card bg-[#0A0B0E] p-4 sm:p-5 flex gap-4 justify-between relative overflow-hidden group"
                >
                  
                  {/* Left: Dish Information */}
                  <div className="flex-1 space-y-2 pr-2">
                    
                    <div className="flex items-center gap-2">
                      <VegBadge isVeg={dish.isVeg} size="sm" showLabel />
                      {dish.isBestseller && (
                        <span className="px-2 py-0.5 rounded bg-bright-yellow/20 text-bright-yellow border border-bright-yellow/40 text-[10px] font-black uppercase tracking-wider">
                          BESTSELLER
                        </span>
                      )}
                      {dish.isSpicy && (
                        <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/40 text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                          <Flame className="w-3 h-3 fill-rose-500" />
                          <span>Spicy</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-electric-blue transition-colors">
                      {dish.name}
                    </h3>

                    {/* Pricing */}
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg sm:text-xl font-black text-bright-yellow">
                        ₹{dish.price}
                      </span>
                      {dish.originalPrice && (
                        <span className="text-xs text-gray-500 line-through">
                          ₹{dish.originalPrice}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                      {dish.description}
                    </p>

                    {dish.rating && (
                      <div className="pt-1">
                        <RatingStars rating={dish.rating} count={dish.ratingCount} size="sm" />
                      </div>
                    )}

                  </div>

                  {/* Right: Dish Photo & Add Button */}
                  <div className="w-28 sm:w-36 flex flex-col items-center justify-between flex-shrink-0">
                    <div className="w-28 h-24 sm:w-36 sm:h-28 rounded-2xl overflow-hidden border border-electric-blue/40 shadow-neon-blue-sm relative group-hover:border-electric-blue transition-all">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    {/* Yellow Add button / Quantity selector */}
                    <div className="-mt-4 relative z-10 w-full px-1">
                      {qty > 0 ? (
                        <div className="flex items-center justify-between bg-black border-2 border-bright-yellow shadow-neon-yellow rounded-full px-2 py-1 text-white font-bold text-xs">
                          <button
                            onClick={() => updateCartQuantity(dish.id, -1)}
                            className="p-1 hover:text-bright-yellow transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-extrabold text-bright-yellow px-2">{qty}</span>
                          <button
                            onClick={() => updateCartQuantity(dish.id, 1)}
                            className="p-1 hover:text-bright-yellow transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => addToCart(dish, 1)}
                          className="btn-yellow w-full text-xs py-1.5 px-3 font-extrabold shadow-neon-yellow"
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[3]" />
                          <span>ADD</span>
                        </button>
                      )}
                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Floating Bottom Cart Bar if items in cart */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 max-w-lg w-full px-4 animate-slideUp">
          <div className="bg-[#0A0B0E]/95 backdrop-blur-2xl border-2 border-electric-blue shadow-neon-blue-lg rounded-2xl p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-bright-yellow text-black flex items-center justify-center font-black text-sm shadow-neon-yellow">
                {cartCount}
              </div>
              <div>
                <div className="text-xs font-bold text-white uppercase tracking-wide">
                  {cartCount} {cartCount === 1 ? 'Item' : 'Items'} in Cart
                </div>
                <div className="text-sm font-black text-bright-yellow">
                  Total: ₹{cartTotal}
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="btn-yellow text-xs py-2.5 px-5 font-black flex items-center gap-1.5"
            >
              <span>View Cart</span>
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
