import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Zap, 
  Star, 
  UtensilsCrossed, 
  ArrowRight, 
  Flame, 
  Sparkles,
  ShieldCheck,
  Clock
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <section className="relative overflow-hidden pt-6 sm:pt-12 pb-16 sm:pb-24">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-electric-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-bright-yellow/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 cyber-grid-bg opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Hero Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Top pill badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F1117] border border-electric-blue shadow-neon-blue-sm">
              <Sparkles className="w-4 h-4 text-bright-yellow animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-electric-blue">
                Next-Gen Hyperlocal Food Delivery
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight">
              Good Food. <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-electric-blue">
                Great Mood.
              </span> <br />
              <span className="text-bright-yellow text-glow-yellow">
                Delivered Fast.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              Order delicious food from your favourite restaurants and get it delivered to your doorstep in lightning speed.
            </p>

            {/* Two Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              
              {/* Yellow Primary Button */}
              <button
                onClick={() => navigateTo('restaurants')}
                className="btn-yellow w-full sm:w-auto text-base py-3.5 px-8 group font-extrabold"
              >
                <span>Order Food</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </button>

              {/* Blue Outlined Secondary Button */}
              <button
                onClick={() => navigateTo('restaurants')}
                className="btn-secondary-blue w-full sm:w-auto text-base py-3.5 px-8"
              >
                <UtensilsCrossed className="w-5 h-5 text-electric-blue" />
                <span>Explore Restaurants</span>
              </button>

            </div>

            {/* Key trust badges under buttons */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-gray-400 font-semibold border-t border-white/10">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-electric-blue" />
                <span>Zero Contact Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-bright-yellow" />
                <span>Live GPS Tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-rose-400" />
                <span>Hot & Fresh Guarantee</span>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Food Visuals & Floating Cards */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Ambient Neon Blue Aura Behind Food */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tr from-electric-blue/40 to-cyan-500/20 blur-[70px] -z-10 animate-glow-pulse" />
            <div className="absolute w-60 h-60 rounded-full border-2 border-dashed border-electric-blue/40 animate-[spin_40s_linear_infinite] -z-10" />

            {/* Main Centerpiece Image with Glass Frame */}
            <div className="relative z-10 group">
              <div className="w-72 h-72 sm:w-96 sm:h-96 rounded-3xl overflow-hidden border-2 border-electric-blue shadow-neon-blue-lg bg-[#0A0B0E] p-2 relative">
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000&auto=format&fit=crop&q=80"
                  alt="Delicious Gourmet Feast"
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-2xl pointer-events-none" />
                
                <div className="absolute bottom-4 left-4 right-4 text-left pointer-events-none">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-bright-yellow text-black uppercase tracking-wider">
                    Chef's Rush Special
                  </span>
                  <div className="text-lg font-bold text-white mt-1">Crispy Biryani & Gourmet Burgers</div>
                </div>
              </div>

              {/* Floating Card 1: Fast Delivery (Top-Left) */}
              <div className="absolute -top-6 -left-4 sm:-left-8 bg-[#0F1117]/95 border border-electric-blue shadow-neon-blue rounded-2xl p-3.5 flex items-center gap-3 backdrop-blur-xl animate-float z-20">
                <div className="w-10 h-10 rounded-xl bg-bright-yellow/20 border border-bright-yellow/50 flex items-center justify-center text-bright-yellow font-bold">
                  <Zap className="w-5 h-5 fill-bright-yellow" />
                </div>
                <div>
                  <div className="text-xs font-black uppercase text-white flex items-center gap-1">
                    <span>Fast Delivery</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  </div>
                  <div className="text-xs font-semibold text-bright-yellow">30 min average</div>
                </div>
              </div>

              {/* Floating Card 2: Rating (Top-Right) */}
              <div className="absolute -top-4 -right-4 sm:-right-6 bg-[#0F1117]/95 border border-electric-blue shadow-neon-blue rounded-2xl p-3 flex items-center gap-2.5 backdrop-blur-xl animate-float [animation-delay:1.5s] z-20">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400">
                  <Star className="w-5 h-5 fill-emerald-400" />
                </div>
                <div>
                  <div className="text-sm font-black text-white">4.8 / 5.0</div>
                  <div className="text-[10px] text-gray-400 font-semibold">10k+ Customer Ratings</div>
                </div>
              </div>

              {/* Floating Card 3: Restaurants (Bottom-Right) */}
              <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-[#0F1117]/95 border border-electric-blue shadow-neon-blue rounded-2xl p-3.5 flex items-center gap-3 backdrop-blur-xl animate-float [animation-delay:3s] z-20">
                <div className="w-10 h-10 rounded-xl bg-electric-blue/20 border border-electric-blue/50 flex items-center justify-center text-electric-blue">
                  <UtensilsCrossed className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-black text-white">500+</div>
                  <div className="text-xs font-semibold text-electric-blue">Partner Restaurants</div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
