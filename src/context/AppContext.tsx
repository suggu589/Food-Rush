import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { 
  Restaurant, 
  FoodItem, 
  CartItem, 
  Order, 
  Offer, 
  User, 
  Address, 
  OrderStatus, 
  FilterState, 
  FoodCategory, 
  CuisineType 
} from '../types';
import { 
  INITIAL_RESTAURANTS, 
  INITIAL_FOOD_ITEMS, 
  INITIAL_OFFERS, 
  DEFAULT_USER, 
  INITIAL_ORDERS,
  POPULAR_LOCATIONS 
} from '../data/mockData';

export type PageType = 
  | 'home' 
  | 'restaurants' 
  | 'restaurant-details' 
  | 'offers' 
  | 'cart' 
  | 'checkout' 
  | 'order-confirmation' 
  | 'order-tracking' 
  | 'profile' 
  | 'admin' 
  | 'about' 
  | 'contact';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error' | 'warning';
  title: string;
  message: string;
}

interface AppContextType {
  // Navigation & Page State
  currentPage: PageType;
  navigateTo: (page: PageType, params?: { restaurantId?: string; orderId?: string; category?: FoodCategory | 'All'; search?: string }) => void;
  selectedRestaurantId: string | null;
  activeOrderId: string | null;
  
  // Data
  restaurants: Restaurant[];
  foodItems: FoodItem[];
  offers: Offer[];
  
  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  deliveryFee: number;
  appliedOffer: Offer | null;
  discountAmount: number;
  taxes: number;
  cartTotal: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  addToCart: (food: FoodItem, quantity?: number) => void;
  updateCartQuantity: (foodId: string, delta: number) => void;
  removeFromCart: (foodId: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { success: boolean; message: string };
  removeCoupon: () => void;
  
  // Location
  currentLocation: string;
  setLocation: (loc: string) => void;
  isLocationModalOpen: boolean;
  setIsLocationModalOpen: (open: boolean) => void;
  useCurrentGeolocation: () => Promise<string>;

  // User & Auth
  user: User | null;
  isAuthModalOpen: boolean;
  authModalMode: 'login' | 'signup';
  openAuthModal: (mode?: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  login: (emailOrPhone: string, password?: string) => boolean;
  register: (name: string, email: string, phone: string, password?: string) => boolean;
  logout: () => void;
  updateUser: (updatedData: Partial<User>) => void;
  saveAddress: (address: Omit<Address, 'id'>) => void;
  deleteAddress: (id: string) => void;

  // Favorites
  favorites: string[]; // Restaurant IDs
  toggleFavorite: (restaurantId: string) => void;

  // Orders
  orders: Order[];
  currentActiveOrder: Order | null;
  placeOrder: (details: {
    address: Address;
    paymentMethod: 'UPI' | 'Card' | 'COD';
  }) => Order;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
  
  // Filters & Discovery
  filters: FilterState;
  setFilterQuery: (query: string) => void;
  setFilterCategory: (category: FoodCategory | 'All') => void;
  toggleCuisineFilter: (cuisine: CuisineType) => void;
  setRatingFilter: (rating: number) => void;
  setSortBy: (sort: FilterState['sortBy']) => void;
  toggleVegOnly: () => void;
  toggleOffersOnly: () => void;
  setDeliveryTimeMax: (time: number) => void;
  setMaxPrice: (price: number) => void;
  resetFilters: () => void;

  // Admin Actions
  addRestaurant: (rest: Omit<Restaurant, 'id'>) => void;
  editRestaurant: (id: string, data: Partial<Restaurant>) => void;
  deleteRestaurant: (id: string) => void;
  addFoodItem: (food: Omit<FoodItem, 'id'>) => void;
  editFoodItem: (id: string, data: Partial<FoodItem>) => void;
  deleteFoodItem: (id: string) => void;
  addOffer: (offer: Omit<Offer, 'id'>) => void;
  deleteOffer: (id: string) => void;

  // Toast System
  toasts: ToastMessage[];
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'error' | 'warning') => void;
  removeToast: (id: string) => void;
}

const defaultFilterState: FilterState = {
  searchQuery: '',
  category: 'All',
  cuisines: [],
  ratingMin: 0,
  deliveryTimeMax: 60,
  maxPrice: 600,
  vegOnly: false,
  offersOnly: false,
  sortBy: 'recommended',
  distanceMax: 10,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Navigation State
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string | null>('rest-1');
  const [activeOrderId, setActiveOrderId] = useState<string | null>('FR10245');

  // Persistence helpers
  const getStored = <T,>(key: string, fallback: T): T => {
    try {
      const item = localStorage.getItem(`foodrush_${key}`);
      return item ? JSON.parse(item) : fallback;
    } catch {
      return fallback;
    }
  };

  const setStored = (key: string, value: unknown) => {
    try {
      localStorage.setItem(`foodrush_${key}`, JSON.stringify(value));
    } catch (e) {
      console.error(e);
    }
  };

  // Data States
  const [restaurants, setRestaurants] = useState<Restaurant[]>(() => getStored('restaurants', INITIAL_RESTAURANTS));
  const [foodItems, setFoodItems] = useState<FoodItem[]>(() => getStored('foodItems', INITIAL_FOOD_ITEMS));
  const [offers, setOffers] = useState<Offer[]>(() => getStored('offers', INITIAL_OFFERS));
  const [orders, setOrders] = useState<Order[]>(() => getStored('orders', INITIAL_ORDERS));
  const [favorites, setFavorites] = useState<string[]>(() => getStored('favorites', ['rest-1', 'rest-3']));
  const [user, setUser] = useState<User | null>(() => getStored('user', DEFAULT_USER));
  
  // Cart States
  const [cart, setCart] = useState<CartItem[]>(() => getStored('cart', []));
  const [appliedOffer, setAppliedOffer] = useState<Offer | null>(() => getStored('appliedOffer', null));
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);

  // Location State
  const [currentLocation, setLocationState] = useState<string>(() => getStored('location', 'Anakapalli, Andhra Pradesh'));
  const [isLocationModalOpen, setIsLocationModalOpen] = useState<boolean>(false);

  // Auth Modal
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');

  // Filter State
  const [filters, setFilters] = useState<FilterState>(defaultFilterState);

  // Toast Notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to localStorage
  useEffect(() => { setStored('restaurants', restaurants); }, [restaurants]);
  useEffect(() => { setStored('foodItems', foodItems); }, [foodItems]);
  useEffect(() => { setStored('offers', offers); }, [offers]);
  useEffect(() => { setStored('orders', orders); }, [orders]);
  useEffect(() => { setStored('favorites', favorites); }, [favorites]);
  useEffect(() => { setStored('user', user); }, [user]);
  useEffect(() => { setStored('cart', cart); }, [cart]);
  useEffect(() => { setStored('appliedOffer', appliedOffer); }, [appliedOffer]);
  useEffect(() => { setStored('location', currentLocation); }, [currentLocation]);

  // Scroll to top on page transition
  const navigateTo = (page: PageType, params?: { restaurantId?: string; orderId?: string; category?: FoodCategory | 'All'; search?: string }) => {
    if (params?.restaurantId) setSelectedRestaurantId(params.restaurantId);
    if (params?.orderId) setActiveOrderId(params.orderId);
    if (params?.category) setFilters(prev => ({ ...prev, category: params.category }));
    if (params?.search !== undefined) setFilters(prev => ({ ...prev, searchQuery: params.search }));
    
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toast functions
  const showToast = (title: string, message: string, type: 'success' | 'info' | 'error' | 'warning' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 5);
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Cart Calculations
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + (item.food.price * item.quantity), 0);
  
  // Free delivery over ₹299 or if coupon applied
  const baseDeliveryFee = cart.length > 0 ? 40 : 0;
  const isFreeDelivery = (appliedOffer?.discountType === 'free_delivery') || (cartSubtotal >= 299 && cart.length > 0);
  const deliveryFee = isFreeDelivery ? 0 : baseDeliveryFee;

  let discountAmount = 0;
  if (appliedOffer && cartSubtotal >= appliedOffer.minOrderValue) {
    if (appliedOffer.discountType === 'percentage') {
      const calculated = (cartSubtotal * appliedOffer.discountValue) / 100;
      discountAmount = appliedOffer.maxDiscount ? Math.min(calculated, appliedOffer.maxDiscount) : calculated;
    } else if (appliedOffer.discountType === 'fixed') {
      discountAmount = appliedOffer.discountValue;
    }
  }

  const taxes = cartSubtotal > 0 ? Number(((cartSubtotal * 0.05)).toFixed(2)) : 0; // 5% GST
  const cartTotal = Math.max(0, Number((cartSubtotal + deliveryFee + taxes - discountAmount).toFixed(2)));

  // Cart Actions
  const addToCart = (food: FoodItem, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.food.id === food.id);
      if (existing) {
        return prev.map(item =>
          item.food.id === food.id
            ? { ...item, quantity: item.quantity + quantity, itemTotal: (item.quantity + quantity) * food.price }
            : item
        );
      }
      return [...prev, { food, quantity, itemTotal: food.price * quantity }];
    });
    showToast('Added to Cart 🛒', `${food.name} added to your feast!`, 'success');
  };

  const updateCartQuantity = (foodId: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.food.id === foodId) {
          const newQty = item.quantity + delta;
          if (newQty <= 0) return null;
          return { ...item, quantity: newQty, itemTotal: newQty * item.food.price };
        }
        return item;
      }).filter((item): item is CartItem => item !== null);
    });
  };

  const removeFromCart = (foodId: string) => {
    const item = cart.find(i => i.food.id === foodId);
    setCart(prev => prev.filter(i => i.food.id !== foodId));
    if (item) {
      showToast('Item Removed', `${item.food.name} removed from cart`, 'info');
    }
  };

  const clearCart = () => {
    setCart([]);
    setAppliedOffer(null);
  };

  const applyCoupon = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    const offer = offers.find(o => o.code.toUpperCase() === cleanCode);
    if (!offer) {
      showToast('Invalid Coupon', 'The coupon code entered does not exist or has expired.', 'error');
      return { success: false, message: 'Invalid coupon code.' };
    }
    if (cartSubtotal < offer.minOrderValue) {
      showToast('Minimum Order Not Met', `Add items worth ₹${offer.minOrderValue - cartSubtotal} more to use ${offer.code}!`, 'warning');
      return { success: false, message: `Minimum order value for ${offer.code} is ₹${offer.minOrderValue}.` };
    }
    setAppliedOffer(offer);
    showToast('Coupon Applied! 🎉', `${offer.title} applied successfully!`, 'success');
    return { success: true, message: `Coupon ${offer.code} applied!` };
  };

  const removeCoupon = () => {
    setAppliedOffer(null);
    showToast('Coupon Removed', 'Promo code removed from your order.', 'info');
  };

  // Location Selector
  const setLocation = (loc: string) => {
    setLocationState(loc);
    setIsLocationModalOpen(false);
    showToast('Location Updated 📍', `Delivering to ${loc}`, 'info');
  };

  const useCurrentGeolocation = async (): Promise<string> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        const fallback = 'Anakapalli Town, AP';
        setLocation(fallback);
        resolve(fallback);
        return;
      }
      navigator.geolocation.getCurrentPosition(
        () => {
          const detected = 'Anakapalli, Andhra Pradesh (Current GPS)';
          setLocation(detected);
          resolve(detected);
        },
        () => {
          const fallback = 'Anakapalli Central, Andhra Pradesh';
          setLocation(fallback);
          resolve(fallback);
        },
        { timeout: 5000 }
      );
    });
  };

  // Auth
  const openAuthModal = (mode: 'login' | 'signup' = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const login = (emailOrPhone: string): boolean => {
    const loggedUser: User = {
      ...DEFAULT_USER,
      email: emailOrPhone.includes('@') ? emailOrPhone : 'user@foodrush.app',
      name: emailOrPhone.split('@')[0] || 'Foodie Explorer',
      phone: emailOrPhone.includes('@') ? '+91 98765 43210' : emailOrPhone,
    };
    setUser(loggedUser);
    setIsAuthModalOpen(false);
    showToast('Welcome Back! 👋', `Logged in as ${loggedUser.name}`, 'success');
    return true;
  };

  const register = (name: string, email: string, phone: string): boolean => {
    const newUser: User = {
      id: 'usr-' + Date.now(),
      name,
      email,
      phone,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&auto=format&fit=crop&q=80',
      role: 'customer',
      joinedDate: 'Today',
      walletBalance: 100, // Welcome bonus!
      addresses: [
        {
          id: 'addr-' + Date.now(),
          type: 'Home',
          name,
          phone,
          flat: 'Flat 101, Residency',
          street: 'Main Road',
          city: 'Anakapalli',
          state: 'Andhra Pradesh',
          pincode: '531001',
          isDefault: true,
        }
      ]
    };
    setUser(newUser);
    setIsAuthModalOpen(false);
    showToast('Account Created! 🎉', 'Welcome to FoodRush with ₹100 Welcome Wallet Bonus!', 'success');
    return true;
  };

  const logout = () => {
    setUser(null);
    showToast('Logged Out', 'You have been securely logged out.', 'info');
  };

  const updateUser = (updatedData: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...updatedData } : null);
    showToast('Profile Updated', 'Your profile details have been saved.', 'success');
  };

  const saveAddress = (addr: Omit<Address, 'id'>) => {
    const newAddress: Address = {
      ...addr,
      id: 'addr-' + Date.now(),
    };
    setUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        addresses: [...prev.addresses, newAddress]
      };
    });
    showToast('Address Saved 📍', `${newAddress.flat}, ${newAddress.city} added.`, 'success');
  };

  const deleteAddress = (id: string) => {
    setUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        addresses: prev.addresses.filter(a => a.id !== id)
      };
    });
    showToast('Address Removed', 'Saved address deleted.', 'info');
  };

  // Favorites
  const toggleFavorite = (restId: string) => {
    setFavorites(prev => {
      const exists = prev.includes(restId);
      if (exists) {
        showToast('Removed from Favorites', 'Restaurant removed from your favorites list.', 'info');
        return prev.filter(id => id !== restId);
      } else {
        showToast('Added to Favorites ❤️', 'Saved to your favorite restaurants.', 'success');
        return [...prev, restId];
      }
    });
  };

  // Orders
  const placeOrder = (details: { address: Address; paymentMethod: 'UPI' | 'Card' | 'COD' }): Order => {
    const currentRest = restaurants.find(r => r.id === (cart[0]?.food.restaurantId || selectedRestaurantId)) || restaurants[0];
    const orderId = 'FR' + Math.floor(10000 + Math.random() * 90000);
    
    const newOrder: Order = {
      id: orderId,
      userId: user?.id || 'guest-' + Date.now(),
      userName: details.address.name || user?.name || 'Customer',
      userPhone: details.address.phone || user?.phone || '+91 98765 43210',
      restaurantId: currentRest.id,
      restaurantName: currentRest.name,
      restaurantImage: currentRest.image,
      restaurantAddress: currentRest.address,
      items: [...cart],
      subtotal: cartSubtotal,
      deliveryFee,
      discount: discountAmount,
      couponCode: appliedOffer?.code,
      taxes,
      total: cartTotal,
      deliveryAddress: details.address,
      paymentMethod: details.paymentMethod,
      paymentStatus: details.paymentMethod === 'COD' ? 'Pending' : 'Paid',
      status: 'Confirmed',
      estimatedDeliveryTime: '25–30 minutes',
      estimatedMinutesRemaining: 28,
      riderName: 'Vikram Reddy (⚡ Elite Rider)',
      riderPhone: '+91 98491 88776',
      riderPhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      createdAt: new Date().toISOString()
    };

    setOrders(prev => [newOrder, ...prev]);
    setActiveOrderId(newOrder.id);
    clearCart();
    showToast('Order Placed Successfully! 🎉', `Order #${newOrder.id} confirmed!`, 'success');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    showToast('Order Updated ⚡', `Order #${orderId} is now ${newStatus}`, 'info');
  };

  const currentActiveOrder = orders.find(o => o.id === activeOrderId) || orders[0] || null;

  // Filter Actions
  const setFilterQuery = (query: string) => setFilters(prev => ({ ...prev, searchQuery: query }));
  const setFilterCategory = (category: FoodCategory | 'All') => setFilters(prev => ({ ...prev, category }));
  const toggleCuisineFilter = (cuisine: CuisineType) => {
    setFilters(prev => ({
      ...prev,
      cuisines: prev.cuisines.includes(cuisine)
        ? prev.cuisines.filter(c => c !== cuisine)
        : [...prev.cuisines, cuisine]
    }));
  };
  const setRatingFilter = (rating: number) => setFilters(prev => ({ ...prev, ratingMin: rating }));
  const setSortBy = (sortBy: FilterState['sortBy']) => setFilters(prev => ({ ...prev, sortBy }));
  const toggleVegOnly = () => setFilters(prev => ({ ...prev, vegOnly: !prev.vegOnly }));
  const toggleOffersOnly = () => setFilters(prev => ({ ...prev, offersOnly: !prev.offersOnly }));
  const setDeliveryTimeMax = (deliveryTimeMax: number) => setFilters(prev => ({ ...prev, deliveryTimeMax }));
  const setMaxPrice = (maxPrice: number) => setFilters(prev => ({ ...prev, maxPrice }));
  const resetFilters = () => setFilters(defaultFilterState);

  // Admin Actions
  const addRestaurant = (rest: Omit<Restaurant, 'id'>) => {
    const newRest: Restaurant = { ...rest, id: 'rest-' + Date.now() };
    setRestaurants(prev => [newRest, ...prev]);
    showToast('Restaurant Added', `${newRest.name} has been onboarded.`, 'success');
  };

  const editRestaurant = (id: string, data: Partial<Restaurant>) => {
    setRestaurants(prev => prev.map(r => r.id === id ? { ...r, ...data } : r));
    showToast('Restaurant Updated', 'Changes saved successfully.', 'success');
  };

  const deleteRestaurant = (id: string) => {
    setRestaurants(prev => prev.filter(r => r.id !== id));
    showToast('Restaurant Deleted', 'Restaurant removed from platform.', 'warning');
  };

  const addFoodItem = (food: Omit<FoodItem, 'id'>) => {
    const newFood: FoodItem = { ...food, id: 'food-' + Date.now() };
    setFoodItems(prev => [newFood, ...prev]);
    showToast('Dish Added', `${newFood.name} added to menu.`, 'success');
  };

  const editFoodItem = (id: string, data: Partial<FoodItem>) => {
    setFoodItems(prev => prev.map(f => f.id === id ? { ...f, ...data } : f));
    showToast('Dish Updated', 'Food details updated.', 'success');
  };

  const deleteFoodItem = (id: string) => {
    setFoodItems(prev => prev.filter(f => f.id !== id));
    showToast('Dish Removed', 'Food item removed.', 'warning');
  };

  const addOffer = (off: Omit<Offer, 'id'>) => {
    const newOffer: Offer = { ...off, id: 'off-' + Date.now() };
    setOffers(prev => [newOffer, ...prev]);
    showToast('Offer Created', `Promo ${newOffer.code} is now live.`, 'success');
  };

  const deleteOffer = (id: string) => {
    setOffers(prev => prev.filter(o => o.id !== id));
    showToast('Offer Deleted', 'Coupon promo removed.', 'info');
  };

  return (
    <AppContext.Provider value={{
      currentPage,
      navigateTo,
      selectedRestaurantId,
      activeOrderId,
      restaurants,
      foodItems,
      offers,
      cart,
      cartCount,
      cartSubtotal,
      deliveryFee,
      appliedOffer,
      discountAmount,
      taxes,
      cartTotal,
      isCartDrawerOpen,
      setIsCartDrawerOpen,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      applyCoupon,
      removeCoupon,
      currentLocation,
      setLocation,
      isLocationModalOpen,
      setIsLocationModalOpen,
      useCurrentGeolocation,
      user,
      isAuthModalOpen,
      authModalMode,
      openAuthModal,
      closeAuthModal,
      login,
      register,
      logout,
      updateUser,
      saveAddress,
      deleteAddress,
      favorites,
      toggleFavorite,
      orders,
      currentActiveOrder,
      placeOrder,
      updateOrderStatus,
      filters,
      setFilterQuery,
      setFilterCategory,
      toggleCuisineFilter,
      setRatingFilter,
      setSortBy,
      toggleVegOnly,
      toggleOffersOnly,
      setDeliveryTimeMax,
      setMaxPrice,
      resetFilters,
      addRestaurant,
      editRestaurant,
      deleteRestaurant,
      addFoodItem,
      editFoodItem,
      deleteFoodItem,
      addOffer,
      deleteOffer,
      toasts,
      showToast,
      removeToast,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
