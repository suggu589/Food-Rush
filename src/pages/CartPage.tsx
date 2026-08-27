import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { VegBadge } from '../components/common/VegBadge';
import { 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  ShoppingBag, 
  Tag, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowLeft 
} from 'lucide-react';

export const CartPage: React.FC = () => {
  const { 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    cartSubtotal, 
    deliveryFee, 
    appliedOffer, 
    discountAmount, 
    taxes, 
    cartTotal, 
    applyCoupon, 
    removeCoupon, 
    navigateTo 
  } = useApp();

  const [couponInput, setCouponInput] = useState('');

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const res = applyCoupon(couponInput);
    if (res.success) setCouponInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white py-16 px-4 flex items-center justify-center">
        <div className="text-center p-8 bg-[#0A0B0E] border-2 border-electric-blue rounded-3xl max-w-md shadow-neon-blue">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-[#12141A] flex items-center justify-center text-4xl mb-4">
            🥡
          </div>
          <h2 className="text-2xl font-black text-white">Your Cart is Empty</h2>
          <p className="text-xs text-gray-400 mt-2">Discover irresistible dishes from top rated kitchens nearby.</p>
          <button
            onClick={() => navigateTo('restaurants')}
            className="btn-yellow mt-6 text-xs py-3 px-8 font-black"
          >
            Explore Food Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      <div className="mb-6">
        <button
          onClick={() => navigateTo('restaurants')}
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-electric-blue transition-colors group mb-3"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Continue Shopping</span>
        </button>
        <h1 className="text-3xl font-black text-white tracking-tight">
          🛒 Your <span className="text-bright-yellow">Feast Cart</span>
        </h1>
        <p className="text-xs text-gray-400">Review selected dishes and apply promotional discount vouchers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Cart Items List (8 cols) */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map(({ food, quantity, itemTotal }) => (
            <div
              key={food.id}
              className="neon-card bg-[#0A0B0E] p-5 flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 w-full sm:w-auto">
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-white/15"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <VegBadge isVeg={food.isVeg} size="sm" showLabel />
                    <span className="text-[10px] text-gray-400 font-semibold">• {food.restaurantName}</span>
                  </div>
                  <h3 className="text-base font-bold text-white">{food.name}</h3>
                  <div className="text-sm font-black text-bright-yellow">₹{food.price} each</div>
                </div>
              </div>

              {/* Quantity Controls & Remove */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-white/10">
                <div className="flex items-center bg-black border-2 border-electric-blue rounded-full px-3 py-1 text-sm font-bold shadow-neon-blue-sm">
                  <button
                    onClick={() => updateCartQuantity(food.id, -1)}
                    className="p-1 text-gray-400 hover:text-white"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 text-bright-yellow font-black">{quantity}</span>
                  <button
                    onClick={() => updateCartQuantity(food.id, 1)}
                    className="p-1 text-gray-400 hover:text-white"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-right">
                  <div className="text-base font-black text-white">₹{itemTotal.toFixed(2)}</div>
                  <button
                    onClick={() => removeFromCart(food.id)}
                    className="text-xs text-rose-400 hover:underline flex items-center gap-1 mt-0.5"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Bill Breakdown & Checkout CTA (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="neon-card bg-[#0A0B0E] p-6 space-y-5 sticky top-24">
            
            <h3 className="text-lg font-black text-white tracking-wide pb-3 border-b border-white/10">
              Payment Summary
            </h3>

            {/* Promo Code Box */}
            <div>
              <label className="text-xs font-bold uppercase text-gray-400 block mb-2 flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-bright-yellow" />
                <span>Apply Voucher Code</span>
              </label>

              {appliedOffer ? (
                <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <div>
                      <div className="text-xs font-bold text-white">{appliedOffer.code} Applied</div>
                      <div className="text-[10px] text-emerald-400 font-semibold">{appliedOffer.title}</div>
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-xs font-bold text-rose-400 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApply} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Try FOOD100 or FIRST50"
                    className="flex-1 bg-[#12141A] border border-white/15 focus:border-bright-yellow rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 uppercase font-mono focus:outline-none"
                  />
                  <button type="submit" className="btn-yellow text-xs py-2 px-4 font-black">
                    Apply
                  </button>
                </form>
              )}
            </div>

            {/* Calculations */}
            <div className="pt-2 border-t border-white/10 space-y-2 text-xs">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span className="text-white font-semibold">₹{cartSubtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Delivery Charge</span>
                <span className="text-white font-semibold">
                  {deliveryFee === 0 ? <span className="text-emerald-400 font-bold">FREE</span> : `₹${deliveryFee.toFixed(2)}`}
                </span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Promo Discount ({appliedOffer?.code})</span>
                  <span>-₹{discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-400">
                <span>GST Taxes (5%)</span>
                <span className="text-white font-semibold">₹{taxes.toFixed(2)}</span>
              </div>
              <div className="pt-3 border-t border-white/10 flex justify-between items-baseline text-base font-black">
                <span className="text-white">Total Amount</span>
                <span className="text-2xl text-bright-yellow text-glow-yellow">₹{cartTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigateTo('checkout')}
              className="btn-yellow w-full py-4 text-sm font-black flex items-center justify-center gap-2 shadow-neon-yellow-lg"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-[11px] text-gray-400 bg-white/5 p-3 rounded-xl">
              <ShieldCheck className="w-4 h-4 text-electric-blue flex-shrink-0" />
              <span>Safe and encrypted lightning order processing</span>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
