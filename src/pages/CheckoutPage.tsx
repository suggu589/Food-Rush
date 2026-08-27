import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Address } from '../types';
import { 
  MapPin, 
  CreditCard, 
  Smartphone, 
  Banknote, 
  ShieldCheck, 
  ArrowRight, 
  Plus, 
  Check, 
  Sparkles, 
  Lock,
  ArrowLeft,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const CheckoutPage: React.FC = () => {
  const { 
    cart, 
    cartSubtotal, 
    deliveryFee, 
    discountAmount, 
    taxes, 
    cartTotal, 
    appliedOffer, 
    user, 
    saveAddress, 
    placeOrder, 
    navigateTo,
    showToast 
  } = useApp();

  // Saved or custom address selection
  const [selectedAddressId, setSelectedAddressId] = useState<string>(
    user?.addresses?.[0]?.id || 'custom'
  );
  
  // Custom Address form fields
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [flat, setFlat] = useState('Flat 402, Cyber Heights');
  const [street, setStreet] = useState('Ring Road, Near Stadium');
  const [city, setCity] = useState('Anakapalli');
  const [state, setState] = useState('Andhra Pradesh');
  const [pincode, setPincode] = useState('531001');
  const [landmark, setLandmark] = useState('Opposite Nexus Mall');
  const [addressType, setAddressType] = useState<'Home' | 'Work' | 'Other'>('Home');

  // Payment Selection
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'COD'>('UPI');
  const [upiId, setUpiId] = useState('avinash@oksbi');
  const [selectedUpiApp, setSelectedUpiApp] = useState<'gpay' | 'phonepe' | 'paytm'>('gpay');
  const [cardNumber, setCardNumber] = useState('4532 8920 1192 8841');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('420');
  const [cardHolder, setCardHolder] = useState(user?.name || 'Avinash Madagala');

  const [isSubmitting, setIsSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <div className="text-center p-8 bg-[#0A0B0E] border border-electric-blue/40 rounded-3xl max-w-md shadow-neon-blue">
          <div className="text-5xl mb-3">🛒</div>
          <h2 className="text-xl font-bold">Your cart is empty</h2>
          <p className="text-xs text-gray-400 mt-2">Please add food items before heading to checkout.</p>
          <button
            onClick={() => navigateTo('restaurants')}
            className="btn-yellow mt-5 text-xs py-2.5 px-6 font-black"
          >
            Browse Food
          </button>
        </div>
      </div>
    );
  }

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    let targetAddress: Address;
    const existing = user?.addresses.find(a => a.id === selectedAddressId);
    if (existing) {
      targetAddress = existing;
    } else {
      if (!name || !phone || !flat || !street || !city || !pincode) {
        showToast('Incomplete Address', 'Please fill all required address fields.', 'error');
        return;
      }
      targetAddress = {
        id: 'addr-' + Date.now(),
        type: addressType,
        name,
        phone,
        flat,
        street,
        city,
        state,
        pincode,
        landmark,
      };
    }

    setIsSubmitting(true);
    
    // Simulate high-tech order verification
    setTimeout(() => {
      const createdOrder = placeOrder({
        address: targetAddress,
        paymentMethod,
      });

      // Confetti burst!
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.log(err);
      }

      setIsSubmitting(false);
      navigateTo('order-confirmation', { orderId: createdOrder.id });
    }, 1200);
  };

  const handleSaveCustomAddress = () => {
    if (!flat || !street || !city || !pincode) {
      showToast('Fill Details', 'Please fill address details to save.', 'warning');
      return;
    }
    saveAddress({
      type: addressType,
      name: name || 'Customer',
      phone: phone || '+91 98765 43210',
      flat,
      street,
      city,
      state,
      pincode,
      landmark,
      isDefault: false
    });
  };

  return (
    <div className="min-h-screen bg-black text-white py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Back button & Title */}
      <div className="mb-8 flex items-center justify-between">
        <button
          onClick={() => navigateTo('restaurants')}
          className="inline-flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-electric-blue transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Menu</span>
        </button>

        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/30">
          <Lock className="w-3.5 h-3.5" />
          <span>256-Bit SSL Encrypted Checkout</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Delivery Address & Payment Form (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* SECTION 1: Delivery Address */}
          <div className="neon-card bg-[#0A0B0E] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-electric-blue/15 border border-electric-blue flex items-center justify-center text-electric-blue">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white tracking-wide">1. Delivery Address</h2>
                  <p className="text-xs text-gray-400">Where should our lightning rider drop off your food?</p>
                </div>
              </div>

              {/* Address Type Tag */}
              <div className="flex items-center gap-1 bg-[#12141A] p-1 rounded-xl border border-white/10">
                {(['Home', 'Work', 'Other'] as const).map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setAddressType(type)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                      addressType === type 
                        ? 'bg-electric-blue text-black shadow-neon-blue-sm' 
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Saved addresses selector */}
            {user && user.addresses.length > 0 && (
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-gray-400">Choose Saved Address</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {user.addresses.map((addr) => {
                    const isSelected = selectedAddressId === addr.id;
                    return (
                      <div
                        key={addr.id}
                        onClick={() => setSelectedAddressId(addr.id)}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-electric-blue/15 border-electric-blue shadow-neon-blue-sm'
                            : 'bg-[#12141A] border-white/10 hover:border-electric-blue/40'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-electric-blue uppercase">{addr.type}</span>
                          {isSelected && <Check className="w-4 h-4 text-bright-yellow stroke-[3]" />}
                        </div>
                        <div className="text-xs font-bold text-white mt-1">{addr.flat}, {addr.street}</div>
                        <div className="text-[11px] text-gray-400">{addr.city}, {addr.pincode}</div>
                      </div>
                    );
                  })}

                  <div
                    onClick={() => setSelectedAddressId('custom')}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-center gap-2 ${
                      selectedAddressId === 'custom'
                        ? 'bg-bright-yellow/15 border-bright-yellow shadow-neon-yellow'
                        : 'bg-[#12141A] border-dashed border-white/20 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Plus className="w-4 h-4 text-bright-yellow" />
                    <span className="text-xs font-bold text-white">+ Enter New Address</span>
                  </div>
                </div>
              </div>
            )}

            {/* Input Form Fields */}
            {selectedAddressId === 'custom' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Avinash Madagala"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">House / Flat / Floor *</label>
                  <input
                    type="text"
                    value={flat}
                    onChange={(e) => setFlat(e.target.value)}
                    placeholder="Flat 402, Cyber Heights"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">Street / Area *</label>
                  <input
                    type="text"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    placeholder="Ring Road, Near Stadium"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">City *</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Anakapalli"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">State / Pincode *</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="Andhra Pradesh"
                      className="w-2/3 bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                    />
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="531001"
                      className="w-1/3 bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-gray-300 block mb-1">Landmark (Optional)</label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    placeholder="Opposite Nexus Mall"
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white placeholder-gray-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="button"
                    onClick={handleSaveCustomAddress}
                    className="text-xs font-bold text-bright-yellow hover:underline flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Save this address to profile</span>
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* SECTION 2: Payment Options */}
          <div className="neon-card bg-[#0A0B0E] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-bright-yellow/15 border border-bright-yellow flex items-center justify-center text-bright-yellow">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white tracking-wide">2. Payment Method</h2>
                  <p className="text-xs text-gray-400">Choose your instant verified payment mode</p>
                </div>
              </div>
            </div>

            {/* Payment Method Selector Tabs */}
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('UPI')}
                className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                  paymentMethod === 'UPI'
                    ? 'bg-electric-blue/15 border-electric-blue shadow-neon-blue text-white'
                    : 'bg-[#12141A] border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <Smartphone className="w-6 h-6 text-electric-blue" />
                <span className="text-xs font-bold">UPI / QR</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('Card')}
                className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                  paymentMethod === 'Card'
                    ? 'bg-bright-yellow/15 border-bright-yellow shadow-neon-yellow text-white'
                    : 'bg-[#12141A] border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <CreditCard className="w-6 h-6 text-bright-yellow" />
                <span className="text-xs font-bold">Credit / Debit</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('COD')}
                className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                  paymentMethod === 'COD'
                    ? 'bg-emerald-500/15 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)] text-white'
                    : 'bg-[#12141A] border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <Banknote className="w-6 h-6 text-emerald-400" />
                <span className="text-xs font-bold">Cash on Delivery</span>
              </button>
            </div>

            {/* UPI View */}
            {paymentMethod === 'UPI' && (
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-3 gap-3">
                  {(['gpay', 'phonepe', 'paytm'] as const).map(app => (
                    <button
                      key={app}
                      type="button"
                      onClick={() => setSelectedUpiApp(app)}
                      className={`p-3 rounded-xl border text-xs font-bold uppercase transition-all ${
                        selectedUpiApp === app
                          ? 'bg-[#161922] border-electric-blue text-white shadow-neon-blue-sm'
                          : 'bg-[#12141A] border-white/10 text-gray-400'
                      }`}
                    >
                      {app === 'gpay' ? 'Google Pay' : app === 'phonepe' ? 'PhonePe' : 'Paytm UPI'}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">Enter UPI VPA / ID</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@upi"
                      className="flex-1 bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white focus:outline-none font-mono"
                    />
                    <div className="px-4 py-3 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-xl text-xs font-bold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>Verified</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Card View */}
            {paymentMethod === 'Card' && (
              <div className="space-y-4 pt-2">
                {/* Visual Hologram Card Preview */}
                <div className="p-5 rounded-2xl bg-gradient-to-tr from-[#0F1117] via-[#1A1F2C] to-[#0A0B0E] border border-bright-yellow shadow-neon-yellow max-w-sm space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-bright-yellow tracking-widest uppercase">FOODRUSH VIP PASS</span>
                    <Sparkles className="w-5 h-5 text-bright-yellow" />
                  </div>
                  <div className="text-lg font-mono tracking-widest text-white">{cardNumber || '•••• •••• •••• ••••'}</div>
                  <div className="flex justify-between items-end text-xs">
                    <div>
                      <div className="text-[9px] text-gray-400 uppercase">Card Holder</div>
                      <div className="font-bold text-white uppercase">{cardHolder || 'CARD MEMBER'}</div>
                    </div>
                    <div>
                      <div className="text-[9px] text-gray-400 uppercase">Expires</div>
                      <div className="font-mono font-bold text-white">{cardExpiry || 'MM/YY'}</div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-gray-300 block mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4532 8920 1192 8841"
                      className="w-full bg-[#12141A] border border-white/15 focus:border-bright-yellow rounded-xl p-3 text-xs text-white font-mono focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-300 block mb-1">Expiry Date (MM/YY)</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      placeholder="12/28"
                      className="w-full bg-[#12141A] border border-white/15 focus:border-bright-yellow rounded-xl p-3 text-xs text-white font-mono focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-gray-300 block mb-1">CVV / Security Code</label>
                    <input
                      type="password"
                      maxLength={4}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      placeholder="•••"
                      className="w-full bg-[#12141A] border border-white/15 focus:border-bright-yellow rounded-xl p-3 text-xs text-white font-mono focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* COD View */}
            {paymentMethod === 'COD' && (
              <div className="p-4 rounded-2xl bg-[#12141A] border border-white/10 text-xs text-gray-300 space-y-2">
                <div className="flex items-center gap-2 font-bold text-emerald-400">
                  <Banknote className="w-4 h-4" />
                  <span>Pay with Cash / QR on Delivery</span>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  Please keep exact change of <span className="font-bold text-bright-yellow">₹{cartTotal.toFixed(2)}</span> handy, or pay dynamically via UPI QR to our delivery rider upon arrival.
                </p>
              </div>
            )}

          </div>

        </div>

        {/* RIGHT COLUMN: Order Summary & Place Order Button (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="neon-card bg-[#0A0B0E] p-6 space-y-5 sticky top-24">
            
            <h3 className="text-lg font-black text-white tracking-wide pb-3 border-b border-white/10">
              Order Summary
            </h3>

            {/* Item Mini List */}
            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {cart.map(({ food, quantity, itemTotal }) => (
                <div key={food.id} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-bright-yellow">{quantity}x</span>
                    <span className="text-white font-medium line-clamp-1 max-w-[150px]">{food.name}</span>
                  </div>
                  <span className="font-bold text-gray-200">₹{itemTotal.toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Bill Summary */}
            <div className="pt-3 border-t border-white/10 space-y-2 text-xs">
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
                <span>GST (5%)</span>
                <span className="text-white font-semibold">₹{taxes.toFixed(2)}</span>
              </div>
              <div className="pt-3 border-t border-white/10 flex justify-between items-baseline text-base font-black">
                <span className="text-white">Total Amount</span>
                <span className="text-2xl text-bright-yellow text-glow-yellow">₹{cartTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* Place Order CTA Button */}
            <button
              onClick={handlePlaceOrder}
              disabled={isSubmitting}
              className="btn-yellow w-full py-4 px-6 text-base font-black flex items-center justify-center gap-2 shadow-neon-yellow-lg"
            >
              {isSubmitting ? (
                <span>Confirming Order...</span>
              ) : (
                <>
                  <span>Place Order • ₹{cartTotal.toFixed(2)}</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>

            <div className="text-[11px] text-gray-500 text-center font-medium">
              By clicking "Place Order", you agree to FoodRush Terms of Delivery.
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
