import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Zap, 
  Shield, 
  Clock, 
  Sparkles,
  ArrowRight,
  Heart
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, showToast } = useApp();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Subscribed to VIP Rush Deals! ⚡', 'You will receive exclusive 60% OFF coupon alerts.', 'success');
  };

  return (
    <footer className="bg-black border-t border-electric-blue/40 relative overflow-hidden pt-16 pb-12 mt-20">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-electric-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-bright-yellow/5 rounded-full blur-3xl pointer-events-none" />

      {/* Futuristic top badge ticker */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 rounded-3xl bg-[#0A0B0E] border border-electric-blue/30 shadow-neon-blue-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-electric-blue/10 border border-electric-blue/40 flex items-center justify-center text-electric-blue">
              <Zap className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Hyperfast Delivery</h4>
              <p className="text-xs text-gray-400">AI-optimized routes & 30-min rush guarantee</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-bright-yellow/10 border border-bright-yellow/40 flex items-center justify-center text-bright-yellow">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">100% Hygienic & Fresh</h4>
              <p className="text-xs text-gray-400">5-star safety certified kitchen partners</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Live GPS Radar</h4>
              <p className="text-xs text-gray-400">Precision real-time order tracking map</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-[#0F1117] border border-electric-blue flex items-center justify-center text-2xl shadow-neon-blue">
                🍔
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Food<span className="text-bright-yellow">Rush</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              “Your favourite food, delivered fast.” Experience next-generation food delivery with hyper-speed logistics and curated gourmet dining.
            </p>
            
            {/* VIP Newsletter Form */}
            <form onSubmit={handleSubscribe} className="pt-2">
              <div className="flex items-center max-w-md bg-[#0F1117] border border-electric-blue/40 rounded-full p-1.5 focus-within:border-bright-yellow focus-within:shadow-neon-yellow transition-all">
                <input
                  type="email"
                  required
                  placeholder="Enter email for instant ₹150 coupon..."
                  className="bg-transparent px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none w-full"
                />
                <button
                  type="submit"
                  className="btn-yellow text-xs py-2 px-4 whitespace-nowrap"
                >
                  <span>Claim</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Col 2: Company */}
          <div className="space-y-3">
            <h5 className="text-sm font-bold text-electric-blue tracking-wider uppercase">Company</h5>
            <ul className="space-y-2 text-sm text-gray-400 font-medium">
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-bright-yellow transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-bright-yellow transition-colors">
                  Careers & Hiring
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-bright-yellow transition-colors">
                  Contact & Support
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('admin')} className="hover:text-bright-yellow transition-colors text-xs text-gray-500">
                  Partner Portal (Admin)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer */}
          <div className="space-y-3">
            <h5 className="text-sm font-bold text-electric-blue tracking-wider uppercase">Customer</h5>
            <ul className="space-y-2 text-sm text-gray-400 font-medium">
              <li>
                <button onClick={() => navigateTo('restaurants')} className="hover:text-bright-yellow transition-colors">
                  Explore Restaurants
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('offers')} className="hover:text-bright-yellow transition-colors">
                  Today's Offers & Deals
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('order-tracking')} className="hover:text-bright-yellow transition-colors">
                  Live Track Order
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-bright-yellow transition-colors">
                  Help Center & FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Social */}
          <div className="space-y-3">
            <h5 className="text-sm font-bold text-electric-blue tracking-wider uppercase">Legal & Social</h5>
            <ul className="space-y-2 text-sm text-gray-400 font-medium">
              <li>
                <a href="#terms" onClick={(e) => { e.preventDefault(); showToast('Terms of Service', 'FoodRush standard service terms.', 'info'); }} className="hover:text-bright-yellow transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#privacy" onClick={(e) => { e.preventDefault(); showToast('Privacy Policy', 'Your personal data is encrypted & safe.', 'info'); }} className="hover:text-bright-yellow transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#refund" onClick={(e) => { e.preventDefault(); showToast('Refund Policy', 'Instant 100% refund on unfulfilled orders.', 'info'); }} className="hover:text-bright-yellow transition-colors">
                  Refund & Cancellation
                </a>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="pt-2">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Follow Us</div>
              <div className="flex items-center gap-3">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-8 h-8 rounded-xl bg-[#12141A] border border-white/10 hover:border-pink-500 hover:text-pink-400 flex items-center justify-center text-gray-400 transition-all">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-xl bg-[#12141A] border border-white/10 hover:border-blue-500 hover:text-blue-400 flex items-center justify-center text-gray-400 transition-all">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.69 5H18V0h-3.808C10.595 0 9 1.583 9 4.615V8z"/></svg>
                </a>
                <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="w-8 h-8 rounded-xl bg-[#12141A] border border-white/10 hover:border-red-500 hover:text-red-400 flex items-center justify-center text-gray-400 transition-all">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
                <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="w-8 h-8 rounded-xl bg-[#12141A] border border-white/10 hover:border-electric-blue hover:text-electric-blue flex items-center justify-center text-gray-400 transition-all">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 FoodRush. All Rights Reserved.</p>
          <div className="flex items-center gap-1 text-gray-400">
            <span>Crafted for high-speed taste buds with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>in Anakapalli</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
