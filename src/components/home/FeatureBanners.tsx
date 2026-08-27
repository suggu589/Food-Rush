import React from 'react';
import { useApp } from '../../context/AppContext';
import { Smartphone, Zap, Shield, Gift, ArrowRight, Star } from 'lucide-react';

export const FeatureBanners: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Interactive App Download / VIP Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#0C0E14] via-[#10131C] to-[#0A0B0E] border-2 border-electric-blue shadow-neon-blue-lg p-8 sm:p-12 relative overflow-hidden">
        {/* Glow effects */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-electric-blue/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-bright-yellow/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/40 text-electric-blue text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" />
              <span>FoodRush SuperSpeed Membership</span>
            </div>
            
            <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Get Unlimited <span className="text-bright-yellow">Free Deliveries</span> & VIP Table Deals
            </h3>
            
            <p className="text-sm sm:text-base text-gray-300 max-w-xl leading-relaxed">
              Join 50,000+ happy foodies in Anakapalli and across India enjoying lightning-speed 20-min delivery, zero surge fees, and surprise chef tasting treats.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigateTo('restaurants')}
                className="btn-yellow text-sm py-3 px-7 font-black"
              >
                <span>Start Ordering Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigateTo('offers')}
                className="btn-secondary-blue text-sm py-3 px-6"
              >
                <Gift className="w-4 h-4 text-electric-blue" />
                <span>View VIP Perks</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="bg-black/80 border border-electric-blue/60 shadow-neon-blue rounded-3xl p-6 text-center max-w-xs w-full backdrop-blur-xl">
              <div className="text-4xl mb-2">⚡</div>
              <div className="text-2xl font-black text-white">FoodRush Pro</div>
              <div className="text-xs text-bright-yellow font-bold mt-1">₹0 Delivery on all orders</div>
              <div className="mt-4 pt-4 border-t border-white/10 text-xs text-gray-400 space-y-2 text-left">
                <div className="flex items-center gap-2 text-white">
                  <Star className="w-3.5 h-3.5 text-bright-yellow fill-bright-yellow" />
                  <span>Extra 20% OFF dining discount</span>
                </div>
                <div className="flex items-center gap-2 text-white">
                  <Star className="w-3.5 h-3.5 text-bright-yellow fill-bright-yellow" />
                  <span>Priority kitchen preparation</span>
                </div>
                <div className="flex items-center gap-2 text-white">
                  <Star className="w-3.5 h-3.5 text-bright-yellow fill-bright-yellow" />
                  <span>Dedicated concierge support</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
