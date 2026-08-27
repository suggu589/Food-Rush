import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import type { OrderStatus } from '../types';
import { 
  CheckCircle2, 
  Clock, 
  Phone, 
  MessageSquare, 
  MapPin, 
  Navigation, 
  ShieldCheck, 
  Sparkles, 
  ChevronRight, 
  ArrowLeft,
  Bike
} from 'lucide-react';

export const OrderTrackingPage: React.FC = () => {
  const { currentActiveOrder, updateOrderStatus, navigateTo, showToast } = useApp();

  const [etaMinutes, setEtaMinutes] = useState(15);
  const [riderProgress, setRiderProgress] = useState(65); // percentage along route

  // Simulate live timer countdown and bike movement
  useEffect(() => {
    const timer = setInterval(() => {
      setEtaMinutes((prev) => (prev > 1 ? prev - 1 : 1));
      setRiderProgress((prev) => (prev < 92 ? prev + 2 : 92));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const order = currentActiveOrder;

  if (!order) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <div className="text-center p-8 bg-[#0A0B0E] border border-electric-blue rounded-3xl">
          <h2 className="text-xl font-bold">No active orders to track</h2>
          <button onClick={() => navigateTo('home')} className="btn-yellow mt-4">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  const timelineSteps: { status: OrderStatus; label: string; desc: string; icon: string }[] = [
    { status: 'Confirmed', label: 'Order Confirmed', desc: 'Kitchen acknowledged order', icon: '✓' },
    { status: 'Preparing', label: 'Restaurant Preparing', desc: 'Master chefs crafting fresh food', icon: '🍳' },
    { status: 'Picked Up', label: 'Order Picked Up', desc: 'Bag sealed & quality verified', icon: '📦' },
    { status: 'Out for Delivery', label: 'Out for Delivery', desc: 'Rider blazing through traffic', icon: '🚴' },
    { status: 'Delivered', label: 'Delivered', desc: 'Enjoy your hot delicious feast!', icon: '🎉' },
  ];

  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'Confirmed': return 0;
      case 'Preparing': return 1;
      case 'Picked Up': return 2;
      case 'Out for Delivery': return 3;
      case 'Delivered': return 4;
      default: return 0;
    }
  };

  const currentStepIdx = getStepIndex(order.status);

  const handleCallRider = () => {
    showToast('Calling Delivery Partner 📞', `Connecting to ${order.riderName || 'Ravi Kumar'} at ${order.riderPhone || '+91 98480 22334'}...`, 'info');
  };

  const handleChatRider = () => {
    showToast('Delivery Chat 💬', 'Rider message: "On my way! 5 mins away at Ring Road junction."', 'success');
  };

  return (
    <div className="min-h-screen bg-black text-white py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={() => navigateTo('profile')}
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-electric-blue transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>View All Orders</span>
        </button>

        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-gray-400">Order Ref:</span>
          <span className="text-sm font-black text-electric-blue px-3 py-1 rounded-full bg-electric-blue/10 border border-electric-blue/40">
            #{order.id}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Live Map & Rider Card (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Map Box */}
          <div className="neon-card bg-[#0A0B0E] p-4 sm:p-6 space-y-4 relative overflow-hidden">
            
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 text-bright-yellow text-xs font-black uppercase tracking-wider mb-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-bright-yellow animate-ping" />
                  <span>Real-time GPS Radar</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Your Food is on the Way 🚴
                </h1>
              </div>

              {/* ETA Badge */}
              <div className="bg-[#12141A] border-2 border-bright-yellow shadow-neon-yellow rounded-2xl p-3 text-center">
                <div className="text-[10px] text-gray-400 font-bold uppercase">Estimated Arrival</div>
                <div className="text-xl sm:text-2xl font-black text-bright-yellow">
                  {etaMinutes} Mins
                </div>
              </div>
            </div>

            {/* Futuristic Animated SVG Map Canvas */}
            <div className="h-80 sm:h-96 w-full rounded-2xl bg-[#07080B] border border-electric-blue/40 relative overflow-hidden flex items-center justify-center">
              
              {/* Dark Grid Background */}
              <div className="absolute inset-0 cyber-grid-bg opacity-60" />
              
              {/* Radar sweep line */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-electric-blue/20 animate-pulse pointer-events-none" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-dashed border-electric-blue/30 animate-spin [animation-duration:20s] pointer-events-none" />

              {/* Map Route SVG */}
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {/* Roads background network */}
                <path d="M 50 180 Q 150 120 280 190 T 500 160" fill="none" stroke="#1A202C" strokeWidth="12" />
                <path d="M 120 50 L 180 320" fill="none" stroke="#1A202C" strokeWidth="8" />
                <path d="M 380 40 L 320 340" fill="none" stroke="#1A202C" strokeWidth="8" />
                
                {/* Active Glowing Delivery Path */}
                <path 
                  d="M 80 80 Q 200 130 250 200 T 440 260" 
                  fill="none" 
                  stroke="#00F0FF" 
                  strokeWidth="5" 
                  strokeDasharray="8 6"
                  className="animate-pulse"
                  filter="drop-shadow(0 0 8px #00F0FF)"
                />
              </svg>

              {/* Origin Marker (Restaurant) */}
              <div className="absolute top-12 left-12 sm:left-16 z-10 flex flex-col items-center">
                <div className="w-10 h-10 rounded-2xl bg-black border-2 border-electric-blue shadow-neon-blue flex items-center justify-center text-lg">
                  🍔
                </div>
                <div className="mt-1 px-2.5 py-0.5 rounded-full bg-black/90 border border-electric-blue/40 text-[10px] font-bold text-white whitespace-nowrap">
                  {order.restaurantName}
                </div>
              </div>

              {/* Moving Rider Marker */}
              <div 
                className="absolute z-20 flex flex-col items-center transition-all duration-1000 ease-out"
                style={{ 
                  left: `${riderProgress}%`, 
                  top: `${40 + (riderProgress * 0.25)}%`,
                  transform: 'translate(-50%, -50%)' 
                }}
              >
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-bright-yellow text-black flex items-center justify-center font-black shadow-neon-yellow-lg animate-bounce">
                    <Bike className="w-7 h-7" />
                  </div>
                  <div className="absolute -inset-1 rounded-full border-2 border-bright-yellow animate-ping pointer-events-none" />
                </div>
                <div className="mt-1 px-2.5 py-0.5 rounded-full bg-black/95 border border-bright-yellow text-[10px] font-black text-bright-yellow whitespace-nowrap shadow-neon-yellow">
                  ⚡ Rider ({etaMinutes} min away)
                </div>
              </div>

              {/* Destination Marker (User Address) */}
              <div className="absolute bottom-10 right-10 sm:right-16 z-10 flex flex-col items-center">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-black flex items-center justify-center text-lg shadow-[0_0_15px_#10b981]">
                  📍
                </div>
                <div className="mt-1 px-2.5 py-0.5 rounded-full bg-black/90 border border-emerald-500/50 text-[10px] font-bold text-white whitespace-nowrap">
                  Your Location
                </div>
              </div>

            </div>

            {/* Rider Information & Contact Actions */}
            <div className="p-4 rounded-2xl bg-[#12141A] border border-electric-blue/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <img
                  src={order.riderPhoto || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80'}
                  alt={order.riderName || 'Delivery Partner'}
                  className="w-12 h-12 rounded-full object-cover border-2 border-bright-yellow"
                />
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-white">{order.riderName || 'Ravi Kumar'}</h3>
                    <span className="text-[10px] font-black px-1.5 py-0.2 rounded bg-bright-yellow/20 text-bright-yellow">
                      4.9 ★
                    </span>
                  </div>
                  <p className="text-xs text-gray-400">Vaccinated • Star Delivery Partner</p>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={handleCallRider}
                  className="btn-yellow flex-1 sm:flex-none text-xs py-2.5 px-4 font-black"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Rider</span>
                </button>
                <button
                  onClick={handleChatRider}
                  className="btn-secondary-blue flex-1 sm:flex-none text-xs py-2.5 px-4"
                >
                  <MessageSquare className="w-4 h-4 text-electric-blue" />
                  <span>Chat</span>
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* RIGHT COLUMN: Progress Timeline & Order Details (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Tracking Timeline */}
          <div className="neon-card bg-[#0A0B0E] p-6 space-y-6">
            <h3 className="text-lg font-black text-white tracking-wide pb-3 border-b border-white/10">
              Live Order Progress
            </h3>

            {/* Timeline Steps */}
            <div className="space-y-6 relative pl-2">
              {timelineSteps.map((step, idx) => {
                const isCompleted = idx < currentStepIdx;
                const isCurrent = idx === currentStepIdx;
                const isPending = idx > currentStepIdx;

                return (
                  <div key={step.status} className="flex items-start gap-4 relative">
                    
                    {/* Vertical connecting line */}
                    {idx < timelineSteps.length - 1 && (
                      <div 
                        className={`absolute left-4 top-8 w-0.5 h-10 transition-all duration-500 ${
                          idx < currentStepIdx ? 'bg-electric-blue shadow-[0_0_8px_#00F0FF]' : 'bg-white/10'
                        }`} 
                      />
                    )}

                    {/* Step Icon Bubble */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all relative z-10 ${
                      isCompleted 
                        ? 'bg-electric-blue text-black shadow-neon-blue'
                        : isCurrent
                          ? 'bg-bright-yellow text-black shadow-neon-yellow ring-4 ring-bright-yellow/20 animate-pulse'
                          : 'bg-[#12141A] text-gray-500 border border-white/15'
                    }`}>
                      {isCompleted ? '✓' : step.icon}
                    </div>

                    {/* Step Text */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className={`text-sm font-bold ${
                          isCurrent 
                            ? 'text-bright-yellow text-glow-yellow' 
                            : isCompleted 
                              ? 'text-white' 
                              : 'text-gray-500'
                        }`}>
                          {step.label}
                        </h4>
                        {isCurrent && (
                          <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-bright-yellow/20 text-bright-yellow">
                            IN PROGRESS
                          </span>
                        )}
                      </div>
                      <p className={`text-xs mt-0.5 ${isCurrent ? 'text-gray-300' : 'text-gray-500'}`}>
                        {step.desc}
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Quick Demo Status Changer for testing */}
            <div className="pt-4 border-t border-white/10 space-y-2">
              <div className="text-[10px] text-gray-400 uppercase font-semibold">Test Simulator</div>
              <div className="flex flex-wrap gap-1.5">
                {(['Confirmed', 'Preparing', 'Picked Up', 'Out for Delivery', 'Delivered'] as OrderStatus[]).map(s => (
                  <button
                    key={s}
                    onClick={() => updateOrderStatus(order.id, s)}
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border transition-all ${
                      order.status === s
                        ? 'bg-electric-blue text-black border-electric-blue'
                        : 'bg-[#12141A] text-gray-400 border-white/10 hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Delivery Address & Order Items breakdown */}
          <div className="neon-card bg-[#0A0B0E] p-6 space-y-4 text-xs">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider pb-2 border-b border-white/10">
              Delivery Destination
            </h4>
            <div className="flex items-start gap-2.5 text-gray-300">
              <MapPin className="w-4 h-4 text-electric-blue flex-shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-white">{order.deliveryAddress.name} ({order.deliveryAddress.phone})</div>
                <div>{order.deliveryAddress.flat}, {order.deliveryAddress.street}</div>
                <div>{order.deliveryAddress.city} - {order.deliveryAddress.pincode}</div>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 flex justify-between font-bold text-white">
              <span>Paid via {order.paymentMethod}</span>
              <span className="text-bright-yellow text-sm font-black">₹{order.total.toFixed(2)}</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
