import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { VegBadge } from '../components/common/VegBadge';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  Sparkles, 
  ShoppingBag, 
  Tag, 
  ShieldCheck, 
  Info,
  CheckCircle2
} from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const { 
    isCartDrawerOpen, 
    setIsCartDrawerOpen, 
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

  if (!isCartDrawerOpen) return null;

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    const res = applyCoupon(couponInput);
    if (res.success) setCouponInput('');
  };

  const handleProceedCheckout = () => {
    setIsCartDrawerOpen(false);
    navigateTo('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Dark backdrop */}
      <div 
        onClick={() => setIsCartDrawerOpen(false)}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0A0B0E] border-l border-electric-blue shadow-neon-blue-lg flex flex-col justify-between relative">
          
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-bright-yellow/15 border border-bright-yellow/50 text-bright-yellow">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-black text-white tracking-wide">Your Feast Cart 🛒</h3>
                <p className="text-xs text-gray-400 font-medium">
                  {cart.length} {cart.length === 1 ? 'dish selected' : 'dishes selected'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCartDrawerOpen(false)}
              className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-20 h-20 mx-auto rounded-3xl bg-[#12141A] border border-dashed border-electric-blue/50 flex items-center justify-center text-4xl shadow-neon-blue-sm">
                  🥡
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-white">Your cart is empty</h4>
                  <p className="text-xs text-gray-400 max-w-xs mx-auto">
                    Looks like you haven't added anything delicious yet. Let's find you some food!
                  </p>
                </div>
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    navigateTo('restaurants');
                  }}
                  className="btn-yellow text-xs py-2.5 px-6 font-black"
                >
                  Explore Restaurants
                </button>
              </div>
            ) : (
              <>
                {cart.map(({ food, quantity, itemTotal }) => (
                  <div
                    key={food.id}
                    className="p-4 rounded-2xl bg-[#12141A] border border-white/10 hover:border-electric-blue/40 transition-all flex gap-3 items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={food.image}
                        alt={food.name}
                        className="w-14 h-14 rounded-xl object-cover border border-white/15"
                      />
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-1.5">
                          <VegBadge isVeg={food.isVeg} size="sm" />
                          <h4 className="text-xs font-bold text-white line-clamp-1 max-w-[140px]">
                            {food.name}
                          </h4>
                        </div>
                        <div className="text-[10px] text-gray-400">{food.restaurantName}</div>
                        <div className="text-xs font-black text-bright-yellow">
                          ₹{food.price}
                        </div>
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center bg-black border border-electric-blue/60 rounded-full px-2 py-0.5 text-xs font-bold">
                        <button
                          onClick={() => updateCartQuantity(food.id, -1)}
                          className="p-1 text-gray-400 hover:text-white"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-bright-yellow">{quantity}</span>
                        <button
                          onClick={() => updateCartQuantity(food.id, 1)}
                          className="p-1 text-gray-400 hover:text-white"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(food.id)}
                        className="text-gray-500 hover:text-rose-400 transition-colors p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Promo Code Input */}
                <div className="pt-2">
                  <div className="text-xs font-bold uppercase text-gray-400 mb-2 flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-bright-yellow" />
                    <span>Apply Coupon / Voucher</span>
                  </div>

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
                        placeholder="Try: FOOD100 or FIRST50"
                        className="flex-1 bg-[#12141A] border border-white/15 focus:border-bright-yellow rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 uppercase font-mono focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="btn-yellow text-xs py-2 px-4 font-black"
                      >
                        Apply
                      </button>
                    </form>
                  )}
                </div>

                {/* Bill Breakdown */}
                <div className="p-4 rounded-2xl bg-[#0F1117] border border-white/10 space-y-2.5 text-xs">
                  <div className="text-xs font-bold text-white uppercase tracking-wider mb-1">
                    Bill Summary
                  </div>
                  
                  <div className="flex justify-between text-gray-400">
                    <span>Item Subtotal</span>
                    <span className="font-semibold text-white">₹{cartSubtotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-gray-400">
                    <span>Delivery Partner Fee</span>
                    <span className="font-semibold text-white">
                      {deliveryFee === 0 ? (
                        <span className="text-emerald-400 font-bold">FREE</span>
                      ) : (
                        `₹${deliveryFee.toFixed(2)}`
                      )}
                    </span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>Promo Discount ({appliedOffer?.code})</span>
                      <span>-₹{discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-gray-400">
                    <span>Taxes & Restaurant GST (5%)</span>
                    <span className="font-semibold text-white">₹{taxes.toFixed(2)}</span>
                  </div>

                  <div className="pt-2 border-t border-white/10 flex justify-between items-baseline text-sm font-black">
                    <span className="text-white">To Pay</span>
                    <span className="text-lg text-bright-yellow text-glow-yellow">₹{cartTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Safety Guarantee */}
                <div className="flex items-center gap-2 text-[11px] text-gray-400 bg-white/5 p-3 rounded-xl">
                  <ShieldCheck className="w-4 h-4 text-electric-blue flex-shrink-0" />
                  <span>100% money back guarantee if order is delayed or damaged.</span>
                </div>
              </>
            )}
          </div>

          {/* Footer Checkout CTA */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-white/10 bg-black">
              <button
                onClick={handleProceedCheckout}
                className="btn-yellow w-full py-3.5 px-6 text-sm font-black flex items-center justify-between group shadow-neon-yellow"
              >
                <div className="text-left">
                  <div className="text-[10px] uppercase font-bold text-black/70">Proceed to Checkout</div>
                  <div className="text-base font-black">₹{cartTotal.toFixed(2)}</div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span>Pay & Order</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
