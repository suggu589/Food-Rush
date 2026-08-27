import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Utensils, 
  ArrowRight, 
  Sparkles, 
  Share2, 
  Receipt,
  Download
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const OrderConfirmationPage: React.FC = () => {
  const { currentActiveOrder, navigateTo, showToast } = useApp();

  useEffect(() => {
    try {
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 },
        colors: ['#00F0FF', '#FFE600', '#10B981', '#FFFFFF']
      });
    } catch (e) {
      console.log(e);
    }
  }, []);

  if (!currentActiveOrder) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold">No active order found</h2>
          <button onClick={() => navigateTo('home')} className="btn-yellow mt-4">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  const handleDownloadInvoice = () => {
    showToast('Invoice Downloaded 📄', `Receipt for Order #${currentActiveOrder.id} saved.`, 'success');
  };

  return (
    <div className="min-h-screen bg-black text-white py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative overflow-hidden">
      
      {/* Background glow ambiance */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-electric-blue/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-bright-yellow/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-xl w-full relative z-10 space-y-6">
        
        {/* Main Card */}
        <div className="neon-card bg-[#0A0B0E] p-8 text-center space-y-6 relative overflow-hidden">
          
          {/* Animated Success Badge */}
          <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-emerald-500/20 to-electric-blue/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.5)]">
            <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
          </div>

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-bright-yellow/15 text-bright-yellow text-xs font-black uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Payment & Order Verified</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              🎉 Order Confirmed!
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 font-medium">
              We've notified the restaurant to prepare your hot & fresh dishes.
            </p>
          </div>

          {/* Order Details Ticket Box */}
          <div className="bg-[#12141A] rounded-2xl p-5 border border-electric-blue/40 text-left space-y-4 shadow-neon-blue-sm">
            
            <div className="flex justify-between items-center pb-3 border-b border-white/10">
              <div>
                <span className="text-[10px] text-gray-400 uppercase font-semibold block">Order Reference</span>
                <span className="text-base font-black text-electric-blue">#{currentActiveOrder.id}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-gray-400 uppercase font-semibold block">Estimated Delivery</span>
                <span className="text-xs font-bold text-bright-yellow flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{currentActiveOrder.estimatedDeliveryTime}</span>
                </span>
              </div>
            </div>

            {/* Restaurant Name */}
            <div className="flex items-center gap-3">
              <img
                src={currentActiveOrder.restaurantImage}
                alt={currentActiveOrder.restaurantName}
                className="w-12 h-12 rounded-xl object-cover border border-white/20"
              />
              <div>
                <div className="text-xs text-gray-400 font-semibold uppercase">Restaurant</div>
                <div className="text-sm font-bold text-white">{currentActiveOrder.restaurantName}</div>
              </div>
            </div>

            {/* Items Summary */}
            <div className="space-y-1.5 pt-2 border-t border-white/10">
              <div className="text-[10px] text-gray-400 uppercase font-semibold">Ordered Items</div>
              {currentActiveOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-xs text-gray-300">
                  <span>{item.quantity}x {item.food.name}</span>
                  <span className="font-semibold text-white">₹{item.itemTotal.toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Total Paid */}
            <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
              <div>
                <span className="text-xs text-gray-400">Total Paid ({currentActiveOrder.paymentMethod})</span>
                <div className="text-[11px] text-emerald-400 font-bold">✓ Transaction Successful</div>
              </div>
              <span className="text-xl font-black text-bright-yellow text-glow-yellow">
                ₹{currentActiveOrder.total.toFixed(2)}
              </span>
            </div>

            {/* Drop location */}
            <div className="pt-2 border-t border-white/10 flex items-start gap-2 text-xs text-gray-400">
              <MapPin className="w-4 h-4 text-electric-blue flex-shrink-0 mt-0.5" />
              <span>{currentActiveOrder.deliveryAddress.flat}, {currentActiveOrder.deliveryAddress.street}, {currentActiveOrder.deliveryAddress.city}</span>
            </div>

          </div>

          {/* Action CTAs */}
          <div className="space-y-3 pt-2">
            <button
              onClick={() => navigateTo('order-tracking', { orderId: currentActiveOrder.id })}
              className="btn-yellow w-full py-4 text-base font-black flex items-center justify-center gap-2 shadow-neon-yellow-lg"
            >
              <span>Track Live Order 🚴</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="flex gap-3">
              <button
                onClick={handleDownloadInvoice}
                className="btn-secondary-blue flex-1 text-xs py-2.5 px-4"
              >
                <Download className="w-4 h-4" />
                <span>Invoice PDF</span>
              </button>
              <button
                onClick={() => navigateTo('home')}
                className="flex-1 py-2.5 px-4 rounded-full bg-[#12141A] text-xs font-bold text-gray-300 hover:text-white border border-white/10"
              >
                Back to Home
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
