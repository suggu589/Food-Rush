import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Zap, 
  ShieldCheck, 
  Utensils, 
  Lock, 
  Sparkles, 
  Clock, 
  MapPin, 
  Users, 
  ArrowRight,
  Heart
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigateTo } = useApp();

  const values = [
    {
      icon: <Zap className="w-6 h-6 text-bright-yellow" />,
      title: 'Hyperfast 30-Min Delivery',
      desc: 'Our AI routing platform and dedicated fleet ensure your meals arrive piping hot directly from kitchen to your door.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-400" />,
      title: '5-Star Hygiene & Trusted Kitchens',
      desc: 'We strictly onboard certified culinary partners with rigorous food safety audits and top-grade preparation standards.'
    },
    {
      icon: <Utensils className="w-6 h-6 text-electric-blue" />,
      title: 'Easy 1-Click Ordering',
      desc: 'A seamless, futuristic ordering interface with personalized smart recommendations and instant search filters.'
    },
    {
      icon: <Lock className="w-6 h-6 text-cyan-400" />,
      title: 'Bank-Grade Secure Checkout',
      desc: 'Encrypted UPI, Cards, and Cash on delivery protection keeping your payment transactions 100% safeguarded.'
    },
    {
      icon: <Sparkles className="w-6 h-6 text-yellow-400" />,
      title: 'Unbeatable Daily Offers',
      desc: 'Save more on every craving with transparent discounts, free delivery vouchers, and VIP member perks.'
    },
    {
      icon: <Clock className="w-6 h-6 text-pink-400" />,
      title: 'Real-time GPS Radar Tracking',
      desc: 'Live animated rider telemetry mapping every turn of your delivery partner in high precision.'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto space-y-6 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-electric-blue/15 rounded-full blur-3xl pointer-events-none" />
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F1117] border border-electric-blue text-electric-blue text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-bright-yellow" />
          <span>Our Vision & Mission</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
          FoodRush — Bringing Great Food <br />
          <span className="text-bright-yellow text-glow-yellow">Closer to You.</span>
        </h1>

        <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
          FoodRush is a next-generation hyper-speed food delivery platform built to connect food lovers with the finest local dining spots, artisanal kitchens, and legendary food creators.
        </p>

        <div className="pt-2 flex justify-center gap-4">
          <button
            onClick={() => navigateTo('restaurants')}
            className="btn-yellow text-sm py-3 px-8 font-black"
          >
            <span>Order Your Feast</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Stats Counter */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl bg-[#0A0B0E] border-2 border-electric-blue shadow-neon-blue-sm text-center">
        <div>
          <div className="text-3xl sm:text-4xl font-black text-bright-yellow">500+</div>
          <div className="text-xs text-gray-400 font-bold uppercase mt-1">Kitchen Partners</div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-black text-electric-blue">30 min</div>
          <div className="text-xs text-gray-400 font-bold uppercase mt-1">Avg Rush Delivery</div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-black text-emerald-400">4.8 ★</div>
          <div className="text-xs text-gray-400 font-bold uppercase mt-1">Customer Happiness</div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-black text-white">50k+</div>
          <div className="text-xs text-gray-400 font-bold uppercase mt-1">Delivered Feasts</div>
        </div>
      </div>

      {/* 6 Core Value Cards */}
      <div className="space-y-8">
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Why Foodies Choose <span className="text-bright-yellow">FoodRush</span>
          </h2>
          <p className="text-xs text-gray-400 mt-1">Setting the new gold standard in speed, taste, and safety</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <div
              key={i}
              className="neon-card bg-[#0A0B0E] p-6 space-y-3"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#12141A] border border-electric-blue/40 flex items-center justify-center shadow-neon-blue-sm">
                {v.icon}
              </div>
              <h3 className="text-base font-bold text-white">{v.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
