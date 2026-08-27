import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { SearchBarSection } from '../components/home/SearchBarSection';
import { CategorySlider } from '../components/home/CategorySlider';
import { RestaurantGrid } from '../components/home/RestaurantGrid';
import { OffersSection } from '../components/home/OffersSection';
import { FeatureBanners } from '../components/home/FeatureBanners';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-black">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Large Glowing Search Bar */}
      <SearchBarSection />

      {/* 3. Food Categories with Hover zoom & glow */}
      <CategorySlider />

      {/* 4. Popular Restaurants Grid */}
      <RestaurantGrid />

      {/* 5. Today's Best Offers */}
      <OffersSection />

      {/* 6. Feature & Membership Banner */}
      <FeatureBanners />
    </div>
  );
};
