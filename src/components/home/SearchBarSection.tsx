import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Search, MapPin, ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import type { FoodCategory } from '../../types';

export const SearchBarSection: React.FC = () => {
  const { 
    navigateTo, 
    currentLocation, 
    setIsLocationModalOpen,
    setFilterQuery,
    setFilterCategory 
  } = useApp();

  const [inputVal, setInputVal] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFilterQuery(inputVal);
    navigateTo('restaurants', { search: inputVal });
  };

  const trendingTags: { label: string; cat?: FoodCategory }[] = [
    { label: '🔥 Hyderabadi Dum Biryani', cat: 'Biryani' },
    { label: '🍔 Smashed Cheese Burger', cat: 'Burgers' },
    { label: '🍕 Woodfired Pepperoni Pizza', cat: 'Pizza' },
    { label: '🍗 Crispy Fried Wings', cat: 'Chicken' },
    { label: '🍜 Schezwan Noodles', cat: 'Chinese' },
  ];

  return (
    <section className="relative z-20 -mt-6 sm:-mt-10 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="bg-[#0A0B0E]/95 backdrop-blur-2xl border-2 border-electric-blue shadow-neon-blue-lg rounded-3xl p-6 sm:p-8 relative overflow-hidden">
        
        {/* Neon corner glow */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-electric-blue/15 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-bright-yellow/10 rounded-full blur-2xl pointer-events-none" />

        <div className="text-center sm:text-left mb-5">
          <div className="flex items-center justify-center sm:justify-start gap-2 text-bright-yellow text-xs font-bold uppercase tracking-widest mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Instant Dish Finder</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            What are you craving today?
          </h2>
        </div>

        {/* Search & Location Form */}
        <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row items-stretch gap-3">
          
          {/* Location button/selector inside search bar */}
          <button
            type="button"
            onClick={() => setIsLocationModalOpen(true)}
            className="flex items-center gap-2 px-4 py-3.5 rounded-2xl bg-[#12141A] border border-white/15 hover:border-electric-blue text-xs sm:text-sm font-semibold text-gray-200 transition-all md:w-56 flex-shrink-0 group text-left"
          >
            <MapPin className="w-4 h-4 text-electric-blue group-hover:scale-110 transition-transform flex-shrink-0" />
            <div className="truncate">
              <span className="text-[10px] text-gray-400 block font-normal uppercase">Location</span>
              <span className="truncate block font-bold text-white">{currentLocation.split(',')[0]}</span>
            </div>
          </button>

          {/* Search Query Input */}
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="Search restaurants, dishes or cuisines..."
              className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue focus:shadow-neon-blue-sm rounded-2xl py-3.5 pl-12 pr-4 text-sm text-white placeholder-gray-500 focus:outline-none transition-all"
            />
          </div>

          {/* Yellow Search Button */}
          <button
            type="submit"
            className="btn-yellow text-sm sm:text-base py-3.5 px-8 font-black whitespace-nowrap"
          >
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>

        </form>

        {/* Trending Searches Tags */}
        <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-gray-400 font-bold flex items-center gap-1.5 mr-1">
            <TrendingUp className="w-3.5 h-3.5 text-bright-yellow" />
            <span>Trending:</span>
          </span>
          {trendingTags.map((tag) => (
            <button
              key={tag.label}
              type="button"
              onClick={() => {
                if (tag.cat) setFilterCategory(tag.cat);
                navigateTo('restaurants', { category: tag.cat });
              }}
              className="px-3 py-1 rounded-full bg-[#12141A] hover:bg-electric-blue/15 border border-white/10 hover:border-electric-blue text-gray-300 hover:text-white transition-all text-[11px] font-semibold"
            >
              {tag.label}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};
