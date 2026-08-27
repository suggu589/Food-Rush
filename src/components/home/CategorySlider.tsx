import React from 'react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES_DATA } from '../../data/mockData';
import type { FoodCategory } from '../../types';
import { ArrowRight, Sparkles } from 'lucide-react';

export const CategorySlider: React.FC = () => {
  const { navigateTo, setFilterCategory } = useApp();

  const handleCategoryClick = (catName: string) => {
    setFilterCategory(catName as FoodCategory);
    navigateTo('restaurants', { category: catName as FoodCategory });
  };

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <div className="flex items-center gap-2 text-electric-blue text-xs font-bold uppercase tracking-widest mb-1.5">
            <Sparkles className="w-4 h-4 text-bright-yellow" />
            <span>Curated Flavours</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Explore <span className="text-bright-yellow">Categories</span>
          </h2>
          <p className="text-sm text-gray-400 mt-1">Pick from a spectrum of culinary masterpieces</p>
        </div>

        <button
          onClick={() => {
            setFilterCategory('All');
            navigateTo('restaurants');
          }}
          className="inline-flex items-center gap-2 text-sm font-bold text-electric-blue hover:text-bright-yellow transition-colors group self-start sm:self-auto"
        >
          <span>View All 50+ Cuisines</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
        </button>
      </div>

      {/* Grid of 8 Category Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-5">
        {CATEGORIES_DATA.map((cat) => (
          <button
            key={cat.id}
            onClick={() => handleCategoryClick(cat.name)}
            className="group flex flex-col items-center text-center p-3 rounded-2xl bg-[#0A0B0E] border border-electric-blue/40 shadow-neon-blue-sm hover:border-electric-blue hover:shadow-neon-blue hover:-translate-y-2 transition-all duration-300 focus:outline-none relative overflow-hidden"
          >
            {/* Ambient hover glow inside card */}
            <div className="absolute inset-0 bg-gradient-to-b from-electric-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* Circular Image Container with zoom */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 border-2 border-electric-blue/50 group-hover:border-bright-yellow group-hover:shadow-neon-yellow transition-all duration-300 overflow-hidden mb-3 relative z-10 bg-black">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover rounded-full group-hover:scale-115 transition-transform duration-500"
              />
            </div>

            {/* Category Name & Count */}
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-1">
                <span className="text-base">{cat.emoji}</span>
                <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-bright-yellow transition-colors">
                  {cat.name}
                </h3>
              </div>
              <span className="text-[10px] text-gray-400 block mt-0.5 font-medium">
                {cat.count}
              </span>
            </div>

            {/* Bottom glowing indicator on hover */}
            <div className="w-8 h-1 rounded-full bg-electric-blue opacity-0 group-hover:opacity-100 group-hover:w-12 transition-all duration-300 mt-2 shadow-[0_0_8px_#00F0FF]" />
          </button>
        ))}
      </div>
    </section>
  );
};
