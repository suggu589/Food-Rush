import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RestaurantCard } from '../components/home/RestaurantCard';
import { 
  User, 
  Package, 
  MapPin, 
  Heart, 
  CreditCard, 
  Settings, 
  LogOut, 
  CheckCircle2, 
  Clock, 
  Plus, 
  Trash2, 
  Sparkles, 
  ShieldCheck, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { 
    user, 
    orders, 
    restaurants, 
    favorites, 
    logout, 
    navigateTo, 
    deleteAddress, 
    updateUser,
    showToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses' | 'favorites' | 'payments' | 'settings'>('orders');

  // Edit profile local states
  const [name, setName] = useState(user?.name || 'Avinash Madagala');
  const [email, setEmail] = useState(user?.email || 'avinash@foodrush.app');
  const [phone, setPhone] = useState(user?.phone || '+91 98765 43210');

  if (!user) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
        <div className="text-center p-8 bg-[#0A0B0E] border border-electric-blue rounded-3xl max-w-md shadow-neon-blue">
          <div className="text-4xl mb-3">👤</div>
          <h2 className="text-xl font-bold">Please log in to view profile</h2>
          <button onClick={() => navigateTo('home')} className="btn-yellow mt-4 text-xs py-2 px-6">
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  const favoriteRestaurants = restaurants.filter(r => favorites.includes(r.id));

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({ name, email, phone });
  };

  return (
    <div className="min-h-screen bg-black text-white py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Header Profile Badge */}
      <div className="neon-card bg-[#0A0B0E] p-6 sm:p-8 mb-8 flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-electric-blue/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-5">
          <div className="relative">
            <img
              src={user.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80'}
              alt={user.name}
              className="w-20 h-20 rounded-3xl object-cover border-2 border-electric-blue shadow-neon-blue-sm"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-bright-yellow border-2 border-black flex items-center justify-center text-black font-black text-xs">
              ⚡
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black text-white">{user.name}</h1>
              <span className="px-2 py-0.5 rounded-full bg-bright-yellow/20 text-bright-yellow border border-bright-yellow/40 text-[10px] font-black uppercase">
                VIP Foodie
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">{user.email} • {user.phone}</p>
            <div className="flex items-center gap-4 mt-2 text-xs">
              <span className="text-emerald-400 font-bold">Wallet: ₹{user.walletBalance}</span>
              <span className="text-gray-500">•</span>
              <span className="text-gray-400">{orders.length} Lifetime Orders</span>
            </div>
          </div>
        </div>

        <button
          onClick={() => { logout(); navigateTo('home'); }}
          className="btn-secondary-blue text-xs py-2 px-5 text-rose-400 border-rose-500/50 hover:bg-rose-500/10 hover:text-rose-300 hover:border-rose-400"
        >
          <LogOut className="w-4 h-4" />
          <span>Log Out</span>
        </button>
      </div>

      {/* Main Layout: Nav Tabs & Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Navigation Sidebar (3 cols) */}
        <div className="lg:col-span-3 bg-[#0A0B0E] rounded-3xl p-3 border border-electric-blue/40 shadow-neon-blue-sm space-y-1 sticky top-24">
          {[
            { id: 'orders', label: 'My Orders', icon: <Package className="w-4 h-4 text-bright-yellow" />, count: orders.length },
            { id: 'profile', label: 'My Profile', icon: <User className="w-4 h-4 text-electric-blue" /> },
            { id: 'addresses', label: 'Saved Addresses', icon: <MapPin className="w-4 h-4 text-emerald-400" />, count: user.addresses.length },
            { id: 'favorites', label: 'Favourite Restaurants', icon: <Heart className="w-4 h-4 text-rose-400" />, count: favorites.length },
            { id: 'payments', label: 'Payment Methods', icon: <CreditCard className="w-4 h-4 text-cyan-400" /> },
            { id: 'settings', label: 'Settings & Security', icon: <Settings className="w-4 h-4 text-gray-400" /> },
          ].map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center justify-between p-3.5 rounded-2xl text-xs font-bold transition-all text-left ${
                  isActive
                    ? 'bg-electric-blue/15 text-white border border-electric-blue shadow-neon-blue-sm'
                    : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  {tab.icon}
                  <span>{tab.label}</span>
                </div>
                {tab.count !== undefined && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                    isActive ? 'bg-bright-yellow text-black' : 'bg-[#12141A] text-gray-400'
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Content Panel (9 cols) */}
        <div className="lg:col-span-9">
          
          {/* TAB 1: ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>Order History</span>
                  <span className="text-xs text-gray-400 font-semibold">({orders.length} orders)</span>
                </h2>
              </div>

              {orders.length === 0 ? (
                <div className="text-center py-16 bg-[#0A0B0E] border border-dashed border-white/20 rounded-3xl p-6">
                  <Package className="w-12 h-12 text-gray-500 mx-auto mb-2" />
                  <h3 className="text-base font-bold text-white">No orders placed yet</h3>
                  <p className="text-xs text-gray-400 mt-1">Craving something delicious? Order from top restaurants.</p>
                  <button onClick={() => navigateTo('restaurants')} className="btn-yellow text-xs py-2 px-5 mt-4">
                    Explore Food
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => {
                    const isDelivered = ord.status === 'Delivered';
                    return (
                      <div
                        key={ord.id}
                        className="neon-card bg-[#0A0B0E] p-6 space-y-4 hover:border-electric-blue transition-all"
                      >
                        {/* Top Header */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-white/10">
                          <div className="flex items-center gap-3">
                            <img
                              src={ord.restaurantImage}
                              alt={ord.restaurantName}
                              className="w-12 h-12 rounded-xl object-cover border border-white/20"
                            />
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="text-base font-bold text-white">{ord.restaurantName}</h3>
                                <span className="text-xs text-electric-blue font-mono font-bold">#{ord.id}</span>
                              </div>
                              <p className="text-xs text-gray-400">{ord.restaurantAddress}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 self-start sm:self-auto">
                            <span className={`px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                              isDelivered
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                                : 'bg-bright-yellow/20 text-bright-yellow border border-bright-yellow/40 animate-pulse'
                            }`}>
                              {isDelivered ? '✓ Delivered' : `🔵 ${ord.status}`}
                            </span>
                          </div>
                        </div>

                        {/* Items List */}
                        <div className="space-y-1.5 text-xs text-gray-300">
                          {ord.items.map((it, idx) => (
                            <div key={idx} className="flex justify-between">
                              <span>{it.quantity} × {it.food.name}</span>
                              <span className="text-white font-semibold">₹{it.itemTotal.toFixed(2)}</span>
                            </div>
                          ))}
                        </div>

                        {/* Footer Details & Action Button */}
                        <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="text-xs">
                            <span className="text-gray-400">Total: </span>
                            <span className="text-base font-black text-bright-yellow">₹{ord.total.toFixed(2)}</span>
                            <span className="text-gray-500 ml-2">via {ord.paymentMethod}</span>
                          </div>

                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => navigateTo('order-tracking', { orderId: ord.id })}
                              className="btn-yellow text-xs py-2 px-5 font-black flex items-center gap-1.5"
                            >
                              <span>{isDelivered ? 'View Details' : 'Live Track Order'}</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: MY PROFILE */}
          {activeTab === 'profile' && (
            <div className="neon-card bg-[#0A0B0E] p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold text-white pb-3 border-b border-white/10">
                Personal Information
              </h2>

              <form onSubmit={handleProfileSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-3 text-xs text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-300 block mb-1">Account Role</label>
                  <input
                    type="text"
                    disabled
                    value={user.role.toUpperCase()}
                    className="w-full bg-[#12141A]/50 border border-white/10 rounded-xl p-3 text-xs text-gray-400 font-bold"
                  />
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button type="submit" className="btn-yellow text-xs py-2.5 px-6 font-black">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* TAB 3: SAVED ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="neon-card bg-[#0A0B0E] p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h2 className="text-xl font-bold text-white">Saved Addresses</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {user.addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-4 rounded-2xl bg-[#12141A] border border-white/10 hover:border-electric-blue/40 transition-all space-y-2 relative group"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black text-electric-blue uppercase">{addr.type}</span>
                      {user.addresses.length > 1 && (
                        <button
                          onClick={() => deleteAddress(addr.id)}
                          className="text-gray-500 hover:text-rose-400 transition-colors p-1"
                          title="Delete address"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <div className="text-xs font-bold text-white">{addr.flat}, {addr.street}</div>
                    <div className="text-[11px] text-gray-400">{addr.city}, {addr.state} - {addr.pincode}</div>
                    <div className="text-[10px] text-gray-500">Contact: {addr.phone}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: FAVORITES */}
          {activeTab === 'favorites' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white">Favorite Restaurants ({favoriteRestaurants.length})</h2>
              {favoriteRestaurants.length === 0 ? (
                <div className="text-center py-16 bg-[#0A0B0E] border border-dashed border-white/20 rounded-3xl p-6">
                  <Heart className="w-12 h-12 text-rose-500/40 mx-auto mb-2" />
                  <h3 className="text-base font-bold text-white">No favorites saved</h3>
                  <p className="text-xs text-gray-400 mt-1">Tap the heart icon on any restaurant to save it here.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {favoriteRestaurants.map(r => (
                    <RestaurantCard key={r.id} restaurant={r} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: PAYMENTS */}
          {activeTab === 'payments' && (
            <div className="neon-card bg-[#0A0B0E] p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold text-white pb-3 border-b border-white/10">
                Linked Payment Methods
              </h2>
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-[#12141A] border border-electric-blue/40 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-electric-blue/15 text-electric-blue flex items-center justify-center font-bold">
                      UPI
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">avinash@oksbi (Primary)</div>
                      <div className="text-[10px] text-emerald-400 font-semibold">✓ Instant 1-Click Checkout</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold text-bright-yellow uppercase">Active</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="neon-card bg-[#0A0B0E] p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold text-white pb-3 border-b border-white/10">
                Security & Preferences
              </h2>
              <div className="space-y-3 text-xs">
                <div className="p-4 rounded-2xl bg-[#12141A] flex justify-between items-center">
                  <div>
                    <div className="font-bold text-white">SMS & WhatsApp Live Tracking Updates</div>
                    <div className="text-[10px] text-gray-400">Receive rider GPS progress notifications</div>
                  </div>
                  <input type="checkbox" defaultChecked className="accent-cyan-400 w-4 h-4" />
                </div>
                <div className="p-4 rounded-2xl bg-[#12141A] flex justify-between items-center">
                  <div>
                    <div className="font-bold text-white">Biometric Login / 2FA</div>
                    <div className="text-[10px] text-gray-400">High security verification for orders</div>
                  </div>
                  <input type="checkbox" defaultChecked className="accent-cyan-400 w-4 h-4" />
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
