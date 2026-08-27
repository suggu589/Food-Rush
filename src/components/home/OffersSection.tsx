import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Copy, Check, Truck, Zap, Flame, Gift, ArrowRight } from 'lucide-react';

export const OffersSection: React.FC = () => {
  const { offers, applyCoupon, navigateTo, showToast } = useApp();
  const [copiedCode, setCopiedCode] = React.useState<string | null>(null);

  const handleCopyAndApply = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    applyCoupon(code);
    setTimeout(() => setCopiedCode(null), 3000);
  };

  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
      {/* Background glow banner */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-48 bg-gradient-to-r from-electric-blue/10 via-bright-yellow/10 to-electric-blue/10 blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-bright-yellow/10 border border-bright-yellow/40 text-bright-yellow text-xs font-black uppercase tracking-wider mb-3">
          <Flame className="w-4 h-4 fill-bright-yellow" />
          <span>Mega Wallet Savers</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          🔥 Today’s <span className="text-bright-yellow text-glow-yellow">Best Offers</span>
        </h2>
        <p className="text-sm sm:text-base text-gray-400 mt-2 font-medium">
          Exclusive promo discounts automatically discounted at checkout
        </p>
      </div>

      {/* Offers Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        
        {/* Offer 1: 50% OFF */}
        <div className="neon-card bg-[#0A0B0E] p-7 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-bright-yellow/10 rounded-full blur-2xl group-hover:bg-bright-yellow/20 transition-all" />
          
          <div>
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-bright-yellow text-black shadow-neon-yellow">
                WELCOME OFFER
              </span>
              <Sparkles className="w-5 h-5 text-bright-yellow" />
            </div>

            <div className="mt-5">
              <div className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                50% <span className="text-bright-yellow">OFF</span>
              </div>
              <p className="text-sm text-gray-300 font-semibold mt-2">
                On your first order on FoodRush
              </p>
              <div className="mt-3 inline-block px-3 py-1 rounded-lg bg-[#12141A] border border-electric-blue/30 text-xs font-mono text-electric-blue">
                CODE: <span className="font-bold text-white">FIRST50</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
            <button
              onClick={() => handleCopyAndApply('FIRST50')}
              className="btn-yellow w-full text-xs sm:text-sm py-2.5 px-4 font-black"
            >
              <span>{copiedCode === 'FIRST50' ? 'Code Applied! ✓' : 'Order Now'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Offer 2: FREE DELIVERY */}
        <div className="neon-card bg-[#0A0B0E] p-7 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-electric-blue/15 rounded-full blur-2xl group-hover:bg-electric-blue/25 transition-all" />
          
          <div>
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-electric-blue text-black shadow-neon-blue">
                POPULAR
              </span>
              <Truck className="w-5 h-5 text-electric-blue" />
            </div>

            <div className="mt-5">
              <div className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                FREE <span className="text-electric-blue text-glow-blue">DELIVERY</span>
              </div>
              <p className="text-sm text-gray-300 font-semibold mt-2">
                On orders above ₹299 across all restaurants
              </p>
              <div className="mt-3 inline-block px-3 py-1 rounded-lg bg-[#12141A] border border-electric-blue/30 text-xs font-mono text-electric-blue">
                CODE: <span className="font-bold text-white">FREEDEL</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
            <button
              onClick={() => handleCopyAndApply('FREEDEL')}
              className="btn-yellow w-full text-xs sm:text-sm py-2.5 px-4 font-black"
            >
              <span>{copiedCode === 'FREEDEL' ? 'Offer Applied! ✓' : 'Get Offer'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Offer 3: ₹100 OFF */}
        <div className="neon-card bg-[#0A0B0E] p-7 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/15 rounded-full blur-2xl group-hover:bg-emerald-500/25 transition-all" />
          
          <div>
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-400 text-black shadow-[0_0_12px_#34d399]">
                MEGA SAVINGS
              </span>
              <Zap className="w-5 h-5 text-bright-yellow" />
            </div>

            <div className="mt-5">
              <div className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                ₹100 <span className="text-bright-yellow">OFF</span>
              </div>
              <p className="text-sm text-gray-300 font-semibold mt-2">
                Use code FOOD100 on orders above ₹399
              </p>
              <div className="mt-3 inline-block px-3 py-1 rounded-lg bg-[#12141A] border border-electric-blue/30 text-xs font-mono text-electric-blue">
                CODE: <span className="font-bold text-white">FOOD100</span>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
            <button
              onClick={() => handleCopyAndApply('FOOD100')}
              className="btn-yellow w-full text-xs sm:text-sm py-2.5 px-4 font-black"
            >
              <span>{copiedCode === 'FOOD100' ? 'Code Applied! ✓' : 'Use Code'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
