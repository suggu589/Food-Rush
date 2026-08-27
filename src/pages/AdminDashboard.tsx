import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Restaurant, FoodItem, Offer, OrderStatus, CuisineType, FoodCategory } from '../types';
import { VegBadge } from '../components/common/VegBadge';
import { 
  ShieldCheck, 
  BarChart3, 
  Store, 
  UtensilsCrossed, 
  ShoppingBag, 
  Tag, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  Clock, 
  DollarSign, 
  Users, 
  Sparkles,
  ArrowRight,
  Eye
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    restaurants, 
    foodItems, 
    orders, 
    offers, 
    addRestaurant, 
    deleteRestaurant, 
    editRestaurant,
    addFoodItem, 
    deleteFoodItem,
    editFoodItem,
    addOffer,
    deleteOffer,
    updateOrderStatus,
    navigateTo,
    showToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'restaurants' | 'food' | 'orders' | 'offers'>('overview');

  // Modal / Form States
  const [showAddRestModal, setShowAddRestModal] = useState(false);
  const [newRestName, setNewRestName] = useState('');
  const [newRestTagline, setNewRestTagline] = useState('');
  const [newRestCuisines, setNewRestCuisines] = useState('Indian, Biryani');
  const [newRestImage, setNewRestImage] = useState('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80');
  const [newRestFee, setNewRestFee] = useState(30);

  const [showAddFoodModal, setShowAddFoodModal] = useState(false);
  const [newFoodName, setNewFoodName] = useState('');
  const [newFoodDesc, setNewFoodDesc] = useState('');
  const [newFoodPrice, setNewFoodPrice] = useState(199);
  const [newFoodRestId, setNewFoodRestId] = useState(restaurants[0]?.id || 'rest-1');
  const [newFoodCategory, setNewFoodCategory] = useState<FoodCategory>('Biryani');
  const [newFoodIsVeg, setNewFoodIsVeg] = useState(false);
  const [newFoodImage, setNewFoodImage] = useState('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop&q=80');

  const [showAddOfferModal, setShowAddOfferModal] = useState(false);
  const [newOfferTitle, setNewOfferTitle] = useState('30% EXTRA OFF');
  const [newOfferCode, setNewOfferCode] = useState('RUSH30');
  const [newOfferVal, setNewOfferVal] = useState(30);
  const [newOfferMin, setNewOfferMin] = useState(199);
  const [newOfferDesc, setNewOfferDesc] = useState('Special discount on all evening orders');

  // Calculations
  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 128400);
  const totalOrdersCount = orders.length + 380;
  const totalCustomers = 4250;
  const totalRestaurantsCount = restaurants.length;

  const handleCreateRestaurant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRestName) return;
    addRestaurant({
      name: newRestName,
      tagline: newRestTagline || 'Finest gourmet kitchen',
      image: newRestImage,
      coverImage: newRestImage,
      cuisines: newRestCuisines.split(',').map(c => c.trim()) as CuisineType[],
      rating: 4.8,
      ratingCount: 120,
      deliveryTime: '20–30 min',
      deliveryTimeMinutes: 25,
      deliveryFee: Number(newRestFee),
      minOrder: 150,
      distance: '2.0 km',
      distanceKm: 2.0,
      location: 'Central Plaza, Anakapalli',
      address: 'Plot 10, Central Hub, Anakapalli',
      isOpen: true,
      featuredFoodImages: [newRestImage]
    });
    setNewRestName('');
    setShowAddRestModal(false);
  };

  const handleCreateFood = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFoodName) return;
    const targetRest = restaurants.find(r => r.id === newFoodRestId) || restaurants[0];
    addFoodItem({
      restaurantId: targetRest.id,
      restaurantName: targetRest.name,
      name: newFoodName,
      description: newFoodDesc || 'Freshly prepared specialty dish with signature seasoning.',
      price: Number(newFoodPrice),
      image: newFoodImage,
      category: newFoodCategory,
      cuisine: 'Indian',
      isVeg: newFoodIsVeg,
      isBestseller: true,
      available: true,
    });
    setNewFoodName('');
    setShowAddFoodModal(false);
  };

  const handleCreateOffer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOfferCode) return;
    addOffer({
      title: newOfferTitle,
      code: newOfferCode.toUpperCase(),
      discountType: 'percentage',
      discountValue: Number(newOfferVal),
      minOrderValue: Number(newOfferMin),
      description: newOfferDesc,
      badge: 'PROMO',
      expiryDate: '31 Dec 2026',
    });
    setNewOfferCode('');
    setShowAddOfferModal(false);
  };

  return (
    <div className="min-h-screen bg-black text-white py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-bright-yellow text-xs font-black uppercase tracking-widest mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>FoodRush Command Center</span>
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">
            Admin <span className="text-electric-blue">Management Dashboard</span>
          </h1>
          <p className="text-xs text-gray-400">Manage real-time incoming orders, restaurants, menus & promo vouchers</p>
        </div>

        {/* Quick Nav Tabs */}
        <div className="flex flex-wrap items-center gap-2 bg-[#0A0B0E] p-1.5 rounded-2xl border border-electric-blue/40 shadow-neon-blue-sm">
          {[
            { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
            { id: 'orders', label: 'Orders', icon: <ShoppingBag className="w-4 h-4" />, count: orders.length },
            { id: 'restaurants', label: 'Restaurants', icon: <Store className="w-4 h-4" /> },
            { id: 'food', label: 'Food Items', icon: <UtensilsCrossed className="w-4 h-4" /> },
            { id: 'offers', label: 'Offers', icon: <Tag className="w-4 h-4" /> },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-bright-yellow text-black shadow-neon-yellow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className="px-1.5 py-0.2 rounded-full bg-black/40 text-[10px]">{tab.count}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* 1. OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          
          {/* KPI Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="neon-card bg-[#0A0B0E] p-6 space-y-2">
              <div className="flex justify-between items-center text-gray-400 text-xs font-bold uppercase">
                <span>Total Orders</span>
                <ShoppingBag className="w-5 h-5 text-bright-yellow" />
              </div>
              <div className="text-3xl font-black text-white">{totalOrdersCount.toLocaleString()}</div>
              <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                <span>↑ +18.4% this week</span>
              </div>
            </div>

            <div className="neon-card bg-[#0A0B0E] p-6 space-y-2">
              <div className="flex justify-between items-center text-gray-400 text-xs font-bold uppercase">
                <span>Total Revenue</span>
                <DollarSign className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="text-3xl font-black text-bright-yellow text-glow-yellow">
                ₹{totalRevenue.toLocaleString()}
              </div>
              <div className="text-[11px] text-emerald-400 font-semibold">
                <span>↑ +24.1% MoM</span>
              </div>
            </div>

            <div className="neon-card bg-[#0A0B0E] p-6 space-y-2">
              <div className="flex justify-between items-center text-gray-400 text-xs font-bold uppercase">
                <span>Active Customers</span>
                <Users className="w-5 h-5 text-electric-blue" />
              </div>
              <div className="text-3xl font-black text-white">{totalCustomers.toLocaleString()}</div>
              <div className="text-[11px] text-electric-blue font-semibold">
                <span>Anakapalli & Vizag</span>
              </div>
            </div>

            <div className="neon-card bg-[#0A0B0E] p-6 space-y-2">
              <div className="flex justify-between items-center text-gray-400 text-xs font-bold uppercase">
                <span>Partner Kitchens</span>
                <Store className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="text-3xl font-black text-white">{totalRestaurantsCount}</div>
              <div className="text-[11px] text-gray-400 font-semibold">
                <span>100% Certified Safe</span>
              </div>
            </div>
          </div>

          {/* Recent Live Orders Quick View */}
          <div className="neon-card bg-[#0A0B0E] p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-bright-yellow" />
                <span>Recent Orders Stream</span>
              </h3>
              <button
                onClick={() => setActiveTab('orders')}
                className="text-xs font-bold text-electric-blue hover:underline"
              >
                Manage All Orders →
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="text-gray-400 border-b border-white/10">
                    <th className="pb-3 font-bold uppercase">Order ID</th>
                    <th className="pb-3 font-bold uppercase">Customer</th>
                    <th className="pb-3 font-bold uppercase">Restaurant</th>
                    <th className="pb-3 font-bold uppercase">Amount</th>
                    <th className="pb-3 font-bold uppercase">Status</th>
                    <th className="pb-3 font-bold uppercase text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {orders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3.5 font-mono font-bold text-electric-blue">#{ord.id}</td>
                      <td className="py-3.5 font-semibold text-white">{ord.userName}</td>
                      <td className="py-3.5 text-gray-300">{ord.restaurantName}</td>
                      <td className="py-3.5 font-bold text-bright-yellow">₹{ord.total.toFixed(2)}</td>
                      <td className="py-3.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-bright-yellow/20 text-bright-yellow border border-bright-yellow/40">
                          {ord.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        <button
                          onClick={() => navigateTo('order-tracking', { orderId: ord.id })}
                          className="text-xs font-bold text-electric-blue hover:underline"
                        >
                          Track / View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* 2. ORDERS MANAGEMENT TAB */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Live Customer Orders ({orders.length})</h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="neon-card bg-[#0A0B0E] p-6 space-y-4 border border-electric-blue/40"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-white/10">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-white">Order #{ord.id}</span>
                      <span className="text-xs text-gray-400 font-semibold">• {ord.restaurantName}</span>
                    </div>
                    <p className="text-xs text-gray-400">
                      Customer: <span className="text-white font-bold">{ord.userName}</span> ({ord.userPhone})
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">Change Status:</span>
                    <select
                      value={ord.status}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                      className="bg-[#12141A] border border-bright-yellow text-bright-yellow font-bold text-xs rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
                    >
                      <option value="Confirmed">Confirmed</option>
                      <option value="Preparing">Preparing</option>
                      <option value="Picked Up">Picked Up</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                {/* Items in order */}
                <div className="space-y-1 text-xs text-gray-300">
                  {ord.items.map((i, idx) => (
                    <div key={idx} className="flex justify-between">
                      <span>{i.quantity}x {i.food.name}</span>
                      <span className="font-semibold text-white">₹{i.itemTotal.toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2 border-t border-white/10 flex justify-between items-center text-xs">
                  <div className="text-gray-400">
                    Destination: <span className="text-white">{ord.deliveryAddress.flat}, {ord.deliveryAddress.street}</span>
                  </div>
                  <div className="text-sm font-bold text-bright-yellow">
                    Total: ₹{ord.total.toFixed(2)} ({ord.paymentMethod})
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. RESTAURANTS TAB */}
      {activeTab === 'restaurants' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Restaurant Partners ({restaurants.length})</h2>
            <button
              onClick={() => setShowAddRestModal(true)}
              className="btn-yellow text-xs py-2 px-4 font-black flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Restaurant</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {restaurants.map((rest) => (
              <div
                key={rest.id}
                className="neon-card bg-[#0A0B0E] p-4 flex flex-col justify-between space-y-4"
              >
                <div>
                  <img
                    src={rest.image}
                    alt={rest.name}
                    className="w-full h-36 rounded-xl object-cover border border-white/15"
                  />
                  <div className="mt-3">
                    <h3 className="text-base font-bold text-white">{rest.name}</h3>
                    <p className="text-xs text-gray-400 line-clamp-1">{rest.tagline}</p>
                    <div className="mt-2 text-xs text-electric-blue font-semibold">
                      ⭐ {rest.rating} • {rest.deliveryTime} • ₹{rest.deliveryFee} fee
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                  <button
                    onClick={() => navigateTo('restaurant-details', { restaurantId: rest.id })}
                    className="text-xs font-bold text-bright-yellow hover:underline"
                  >
                    View Menu
                  </button>
                  <button
                    onClick={() => deleteRestaurant(rest.id)}
                    className="p-1.5 rounded-lg text-gray-500 hover:text-rose-400 hover:bg-rose-500/10"
                    title="Delete Restaurant"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. FOOD MENU ITEMS TAB */}
      {activeTab === 'food' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Food Menu Database ({foodItems.length} Dishes)</h2>
            <button
              onClick={() => setShowAddFoodModal(true)}
              className="btn-yellow text-xs py-2 px-4 font-black flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Add Food Item</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {foodItems.map((dish) => (
              <div
                key={dish.id}
                className="neon-card bg-[#0A0B0E] p-4 flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="h-32 rounded-xl overflow-hidden border border-white/15 mb-2">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <VegBadge isVeg={dish.isVeg} size="sm" />
                    <span className="text-[10px] text-gray-400 uppercase font-bold">{dish.category}</span>
                  </div>
                  <h4 className="text-sm font-bold text-white line-clamp-1">{dish.name}</h4>
                  <div className="text-xs font-black text-bright-yellow mt-1">₹{dish.price}</div>
                </div>

                <div className="pt-2 border-t border-white/10 flex justify-between items-center">
                  <span className="text-[10px] text-gray-400 truncate max-w-[120px]">{dish.restaurantName}</span>
                  <button
                    onClick={() => deleteFoodItem(dish.id)}
                    className="p-1 rounded text-gray-500 hover:text-rose-400"
                    title="Delete Dish"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. OFFERS TAB */}
      {activeTab === 'offers' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Active Promo Vouchers ({offers.length})</h2>
            <button
              onClick={() => setShowAddOfferModal(true)}
              className="btn-yellow text-xs py-2 px-4 font-black flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Create Offer</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {offers.map((off) => (
              <div
                key={off.id}
                className="neon-card bg-[#0A0B0E] p-5 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-bright-yellow">{off.badge}</span>
                    <span className="font-mono text-xs font-bold text-electric-blue bg-electric-blue/10 px-2 py-0.5 rounded border border-electric-blue/30">
                      {off.code}
                    </span>
                  </div>
                  <div className="text-2xl font-black text-white mt-2">{off.title}</div>
                  <p className="text-xs text-gray-400 mt-1">{off.description}</p>
                </div>

                <div className="pt-3 border-t border-white/10 flex justify-between items-center text-xs text-gray-400">
                  <span>Min Order: ₹{off.minOrderValue}</span>
                  <button
                    onClick={() => deleteOffer(off.id)}
                    className="p-1 rounded text-gray-500 hover:text-rose-400"
                    title="Delete Offer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ADD RESTAURANT MODAL */}
      {showAddRestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0A0B0E] border-2 border-electric-blue rounded-3xl max-w-md w-full p-6 space-y-4 shadow-neon-blue-lg">
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <h3 className="text-lg font-bold text-white">Add New Restaurant</h3>
              <button onClick={() => setShowAddRestModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateRestaurant} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Restaurant Name</label>
                <input
                  type="text"
                  required
                  value={newRestName}
                  onChange={(e) => setNewRestName(e.target.value)}
                  placeholder="e.g. Tandoor Express"
                  className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Tagline</label>
                <input
                  type="text"
                  value={newRestTagline}
                  onChange={(e) => setNewRestTagline(e.target.value)}
                  placeholder="Authentic Dum Kebabs"
                  className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Cuisines (comma-separated)</label>
                <input
                  type="text"
                  value={newRestCuisines}
                  onChange={(e) => setNewRestCuisines(e.target.value)}
                  className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Delivery Fee (₹)</label>
                <input
                  type="number"
                  value={newRestFee}
                  onChange={(e) => setNewRestFee(Number(e.target.value))}
                  className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <button type="submit" className="btn-yellow w-full py-2.5 text-xs font-black mt-2">
                Onboard Restaurant
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADD FOOD MODAL */}
      {showAddFoodModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0A0B0E] border-2 border-electric-blue rounded-3xl max-w-md w-full p-6 space-y-4 shadow-neon-blue-lg">
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <h3 className="text-lg font-bold text-white">Add New Food Dish</h3>
              <button onClick={() => setShowAddFoodModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateFood} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Dish Name</label>
                <input
                  type="text"
                  required
                  value={newFoodName}
                  onChange={(e) => setNewFoodName(e.target.value)}
                  placeholder="e.g. Sizzling Paneer Tikka"
                  className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Price (₹)</label>
                <input
                  type="number"
                  required
                  value={newFoodPrice}
                  onChange={(e) => setNewFoodPrice(Number(e.target.value))}
                  className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Restaurant</label>
                <select
                  value={newFoodRestId}
                  onChange={(e) => setNewFoodRestId(e.target.value)}
                  className="w-full bg-[#12141A] border border-white/15 focus:border-electric-blue rounded-xl p-2.5 text-xs text-white focus:outline-none"
                >
                  {restaurants.map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="vegCheck"
                  checked={newFoodIsVeg}
                  onChange={(e) => setNewFoodIsVeg(e.target.checked)}
                  className="accent-emerald-500 w-4 h-4"
                />
                <label htmlFor="vegCheck" className="text-xs font-bold text-emerald-400">Vegetarian Dish</label>
              </div>

              <button type="submit" className="btn-yellow w-full py-2.5 text-xs font-black mt-2">
                Add to Menu
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADD OFFER MODAL */}
      {showAddOfferModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="bg-[#0A0B0E] border-2 border-electric-blue rounded-3xl max-w-md w-full p-6 space-y-4 shadow-neon-blue-lg">
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <h3 className="text-lg font-bold text-white">Create Promo Coupon</h3>
              <button onClick={() => setShowAddOfferModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateOffer} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Offer Title</label>
                <input
                  type="text"
                  required
                  value={newOfferTitle}
                  onChange={(e) => setNewOfferTitle(e.target.value)}
                  placeholder="e.g. 40% OFF FESTIVE"
                  className="w-full bg-[#12141A] border border-white/15 focus:border-bright-yellow rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Coupon Code</label>
                <input
                  type="text"
                  required
                  value={newOfferCode}
                  onChange={(e) => setNewOfferCode(e.target.value.toUpperCase())}
                  placeholder="e.g. FESTIVE40"
                  className="w-full bg-[#12141A] border border-white/15 focus:border-bright-yellow rounded-xl p-2.5 text-xs text-white uppercase font-mono focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-gray-300 block mb-1">Discount %</label>
                <input
                  type="number"
                  required
                  value={newOfferVal}
                  onChange={(e) => setNewOfferVal(Number(e.target.value))}
                  className="w-full bg-[#12141A] border border-white/15 focus:border-bright-yellow rounded-xl p-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <button type="submit" className="btn-yellow w-full py-2.5 text-xs font-black mt-2">
                Launch Coupon
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
